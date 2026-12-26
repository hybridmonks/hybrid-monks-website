import Link from "next/link";
import type { ServerProps } from "payload";
import { legalFactNames } from "@/cms/legal-facts";

/** What needs attention, above the standard list of sections. */
export async function Dashboard({ payload, user }: ServerProps) {
  const count = async (collection: "team" | "testimonials" | "partners" | "case-studies" | "enquiries", where = {}) => (await payload.count({ collection, where })).totalDocs;
  const shown = { visible: { equals: true }, permission: { equals: true } };
  const [fresh, latest, team, quotes, logos, cases, settings, legal] = await Promise.all([
    count("enquiries", { status: { equals: "new" } }),
    payload.find({ collection: "enquiries", limit: 5, sort: "-createdAt", depth: 0 }),
    count("team", shown), count("testimonials", shown), count("partners", shown),
    count("case-studies", { _status: { equals: "published" }, permission: { equals: true } }),
    payload.findGlobal({ slug: "settings", depth: 0 }),
    payload.findGlobal({ slug: "legal", depth: 0 }),
  ]);
  const emailReady = Boolean(process.env.SMTP_HOST && process.env.SMTP_FROM);
  const legalReady = legal.approved && legalFactNames.every((k) => legal.facts?.[k]);
  const todo = [
    !settings.contact?.email && { text: "Add a public contact email", href: "/admin/globals/settings" },
    !(settings.enquiries?.notify && emailReady) && { text: emailReady ? "Choose who is emailed about new enquiries" : "Set up email so new enquiries are sent to you", href: "/admin/globals/settings" },
    !legalReady && { text: "Complete and approve Privacy and Terms", href: "/admin/globals/legal" },
    !team && { text: "Add your team members", href: "/admin/collections/team" },
    !quotes && { text: "Add a testimonial", href: "/admin/collections/testimonials" },
    !logos && { text: "Add agency logos", href: "/admin/collections/partners" },
    !cases && { text: "Publish a case study", href: "/admin/collections/case-studies" },
  ].filter((x) => !!x);
  const name = (user as { name?: string } | undefined)?.name;
  return (
    <div className="hm-dash">
      <h1>{name ? `Hello, ${name}` : "Hello"}</h1>
      <div className="hm-dash__cols">
        <section>
          <h2>{fresh === 0 ? "No new enquiries" : fresh === 1 ? "1 new enquiry" : `${fresh} new enquiries`}</h2>
          {latest.docs.length === 0 ? <p>Messages from your website forms will appear here.</p> : (
            <ul>
              {latest.docs.map((e) => (
                <li key={e.id}>
                  <Link href={`/admin/collections/enquiries/${e.id}`}>{e.name}</Link>
                  <span>{e.company || e.email}</span>
                  <span>{new Date(e.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span>
                </li>
              ))}
            </ul>
          )}
          <Link href="/admin/collections/enquiries">See all enquiries</Link>
        </section>
        <section>
          <h2>{todo.length === 0 ? "Your site is set up" : "Finish setting up"}</h2>
          {todo.length === 0 ? <p>Contact details, legal pages and proof are all in place.</p> : (
            <ul>{todo.map((t) => <li key={t.text}><Link href={t.href}>{t.text}</Link></li>)}</ul>
          )}
        </section>
      </div>
    </div>
  );
}
