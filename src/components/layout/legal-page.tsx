import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { getLegal } from "@/cms/content";
import { legalFactLabels, type LegalFact } from "@/cms/legal-facts";
import { Page, pageMetadata } from "./page";

type Facts = Record<LegalFact, string>;
const Fact = ({ facts, field }: { facts: Facts; field: LegalFact }) =>
  facts[field] || <mark className="rounded bg-electric/10 px-1.5 font-semibold text-royal">[Add {legalFactLabels[field] ?? field}]</mark>;

const fill = (text: string, facts: Facts): ReactNode[] =>
  text.split(/\{\{(\w+)\}\}/).map((part, i) => (i % 2 ? <Fact key={i} facts={facts} field={part as LegalFact} /> : part));

/** Paragraphs are separated by a blank line. Lines starting with "- " are bullets. */
const blocksIn = (body: string) => body.replace(/\r/g, "").split(/\n\s*\n/).flatMap((block) => {
  const out: (string | string[])[] = [];
  for (const line of block.split("\n").filter((l) => l.trim())) {
    const last = out[out.length - 1];
    if (!line.startsWith("- ")) out.push(line);
    else if (Array.isArray(last)) last.push(line.slice(2));
    else out.push([line.slice(2)]);
  }
  return out;
});

type Which = "privacy" | "terms";
const places = { privacy: { path: "/privacy-policy/", crumb: "Privacy policy" }, terms: { path: "/terms/", crumb: "Terms" } };
const infoOf = (which: Which, seo: { title?: string | null; description?: string | null } | undefined) => ({ ...places[which], title: seo?.title ?? places[which].crumb, description: seo?.description ?? "" });
export const legalMetadata = (which: Which) => async () => pageMetadata(infoOf(which, (await getLegal()).doc[which]?.seo));

const idOf = (heading: string) => heading.toLowerCase().replace(/[^a-z]+/g, "-");

export async function LegalPage({ which }: { which: Which }) {
  const { doc: all, facts, isDraft, show } = await getLegal();
  const doc = all[which];
  if (!show || !doc) notFound();
  const info = infoOf(which, doc.seo);
  const sections = doc.sections ?? [];
  return (
    <Page info={info}>
      <div className="shell pt-6 pb-20 lg:pb-28">
        <nav aria-label="Breadcrumb">
          <ol className="flex gap-2 text-sm text-slate">
            <li><Link href="/" className="inline-block py-2 hover:text-electric">Home</Link></li>
            <li aria-hidden className="py-2">/</li>
            <li aria-current="page" className="py-2">{info.crumb}</li>
          </ol>
        </nav>
        <header className="mt-6 max-w-3xl">
          <h1 className="text-[2.625rem] leading-[1.04] font-extrabold tracking-[-0.045em] sm:text-6xl">{doc.title}</h1>
          <p className="lead mt-6">{doc.intro}</p>
          <p className="mt-4 text-slate">Last updated: <Fact facts={facts} field="legalUpdated" /></p>
        </header>
        {isDraft && (
          <p className="mt-8 max-w-3xl rounded-lg border border-electric bg-surface p-5 leading-relaxed">
            <b>Draft, hidden from the live site.</b> Fill in the highlighted details under Privacy and Terms in the admin, have a legal professional review both pages, then tick the approval box.
          </p>
        )}
        <div className="mt-12 grid gap-12 border-t border-line pt-12 lg:grid-cols-[17rem_1fr] lg:gap-16">
          <nav aria-label="On this page" className="lg:sticky lg:top-32 lg:self-start">
            <ul>
              {sections.map((s) => (
                <li key={s.heading}><a href={`#${idOf(s.heading)}`} className="inline-block py-1.5 text-slate hover:text-electric">{s.heading}</a></li>
              ))}
            </ul>
          </nav>
          <div className="max-w-[42rem] space-y-12">
            {sections.map((s) => (
              <section key={s.heading} id={idOf(s.heading)} className="scroll-mt-32">
                <h2 className="text-2xl font-bold tracking-[-0.025em] sm:text-3xl">{s.heading}</h2>
                <div className="mt-4 space-y-4 text-lg leading-relaxed text-slate">
                  {blocksIn(s.body).map((b, i) => Array.isArray(b)
                    ? <ul key={i} className="list-disc space-y-2 pl-6">{b.map((x) => <li key={x}>{fill(x, facts)}</li>)}</ul>
                    : <p key={i}>{fill(b, facts)}</p>)}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </Page>
  );
}
