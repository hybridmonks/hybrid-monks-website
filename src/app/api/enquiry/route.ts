import config from "@payload-config";
import { NextResponse, after } from "next/server";
import { getPayload, type Payload } from "payload";
import { enquirySchema, type Enquiry } from "@/lib/enquiry";
import { site } from "@/lib/site";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
// A visitor can fake the address header, so there is also a limit for everyone together.
const MAX_TOTAL = 60;
const MAX_BODY_BYTES = 20_000;

// Per-instance limiter. On multi-instance or serverless hosting, back this with a shared store.
const hits = new Map<string, number[]>();

function isRateLimited(key: string, max: number) {
  const now = Date.now();
  if (hits.size > 5000) {
    for (const [k, times] of hits) if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  const limited = recent.length >= max;
  if (!limited) recent.push(now);
  hits.set(key, recent);
  return limited;
}

const fail = (status: number, message: string) =>
  NextResponse.json({ ok: false, message }, { status });

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return fail(413, "That message is too long to send.");

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail(400, "We could not read that message. Please try again.");
  }

  const parsed = enquirySchema((body as { purpose?: unknown } | null)?.purpose).safeParse(body);
  if (!parsed.success) return fail(422, "Some details need checking. Please review the form.");

  const { fax, ...enquiry } = parsed.data;
  if (fax) return NextResponse.json({ ok: true });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(`ip:${ip}`, MAX_PER_WINDOW) || isRateLimited("everyone", MAX_TOTAL)) {
    return fail(429, "You have sent several messages already. Please try again in 10 minutes.");
  }

  let id: number;
  const payload = await getPayload({ config });
  try {
    ({ id } = await payload.create({ collection: "enquiries", data: { ...enquiry, status: "new" } }));
  } catch (error) {
    console.error("Enquiry was not saved:", error instanceof Error ? error.message : error);
    return fail(502, "Your message was not sent because of a problem on our side. Please try again shortly.");
  }

  // The enquiry is safe in the admin. Alerts go out afterwards, so a mail problem never loses a message.
  after(async () => {
    const results = await Promise.allSettled([emailTeam(payload, id, enquiry), callWebhook(enquiry)]);
    for (const r of results) if (r.status === "rejected") console.error(`Alert for enquiry ${id} failed:`, r.reason instanceof Error ? r.reason.message : r.reason);
  });
  return NextResponse.json({ ok: true });
}

type Details = Omit<Enquiry, "fax">;

async function emailTeam(payload: Payload, id: number, e: Details) {
  const { enquiries } = await payload.findGlobal({ slug: "settings", depth: 0 });
  if (!enquiries?.notify || !process.env.SMTP_HOST || !process.env.SMTP_FROM) return;
  const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");
  const rows = Object.entries({ Name: e.name, Email: e.email, Company: e.company, Website: e.website, Country: e.country, Services: e.services.join(", "), Topic: e.topic, Support: e.support, Timing: e.timing });
  await payload.sendEmail({
    to: enquiries.notify.split(",").map((x) => x.trim()),
    replyTo: e.email,
    subject: oneLine(`New website enquiry: ${e.name}${e.company ? `, ${e.company}` : ""}`),
    text: [...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`), "", e.details, "", `Open it: ${site.url}/admin/collections/enquiries/${id}`].join("\n"),
  });
}

/** Optional copy to a CRM, Zapier or Make. */
async function callWebhook(e: Details) {
  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhook) return;
  const res = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...e, submittedAt: new Date().toISOString() }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
}
