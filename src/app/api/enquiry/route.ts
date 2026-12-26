import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/enquiry";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MAX_BODY_BYTES = 20_000;

// Per-instance limiter. On multi-instance or serverless hosting, back this with a shared store.
const hits = new Map<string, number[]>();

function isRateLimited(key: string) {
  const now = Date.now();
  if (hits.size > 5000) {
    for (const [k, times] of hits) if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  const limited = recent.length >= MAX_PER_WINDOW;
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
  if (isRateLimited(ip)) {
    return fail(429, "You have sent several messages already. Please try again in 10 minutes.");
  }

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhook) {
    return fail(503, "Your message was not sent: this form is not connected yet. Please try again later.");
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...enquiry, submittedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (error) {
    console.error("Enquiry delivery failed:", error instanceof Error ? error.message : error);
    return fail(502, "Your message was not sent because of a problem on our side. Please try again shortly.");
  }
  return NextResponse.json({ ok: true });
}
