import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { company, fieldLabels, legalIsDraft, showLegal, type CompanyField } from "@/data/company";
import type { LegalDoc } from "@/data/legal";
import { Page } from "./page";

const Fact = ({ field }: { field: CompanyField }) =>
  company[field] ? company[field] : <mark className="rounded bg-electric/10 px-1.5 font-semibold text-royal">[Add {fieldLabels[field]}]</mark>;

const fill = (text: string): ReactNode[] =>
  text.split(/\{\{(\w+)\}\}/).map((part, i) => (i % 2 ? <Fact key={i} field={part as CompanyField} /> : part));

const idOf = (heading: string) => heading.toLowerCase().replace(/[^a-z]+/g, "-");

export function LegalPage({ doc }: { doc: LegalDoc }) {
  if (!showLegal) notFound();
  return (
    <Page info={doc.info}>
      <div className="shell pt-6 pb-20 lg:pb-28">
        <nav aria-label="Breadcrumb">
          <ol className="flex gap-2 text-sm text-slate">
            <li><Link href="/" className="inline-block py-2 hover:text-electric">Home</Link></li>
            <li aria-hidden className="py-2">/</li>
            <li aria-current="page" className="py-2">{doc.info.crumb}</li>
          </ol>
        </nav>
        <header className="mt-6 max-w-3xl">
          <h1 className="text-[2.625rem] leading-[1.04] font-extrabold tracking-[-0.045em] sm:text-6xl">{doc.title}</h1>
          <p className="lead mt-6">{doc.intro}</p>
          <p className="mt-4 text-slate">Last updated: <Fact field="legalUpdated" /></p>
        </header>
        {legalIsDraft && (
          <p className="mt-8 max-w-3xl rounded-lg border border-electric bg-surface p-5 leading-relaxed">
            <b>Draft, hidden from the live site.</b> Fill in the highlighted details in <code>src/data/company.ts</code>, have a legal professional review it, then set <code>legalApproved</code> to true.
          </p>
        )}
        <div className="mt-12 grid gap-12 border-t border-line pt-12 lg:grid-cols-[17rem_1fr] lg:gap-16">
          <nav aria-label="On this page" className="lg:sticky lg:top-32 lg:self-start">
            <ul>
              {doc.sections.map((s) => (
                <li key={s.heading}><a href={`#${idOf(s.heading)}`} className="inline-block py-1.5 text-slate hover:text-electric">{s.heading}</a></li>
              ))}
            </ul>
          </nav>
          <div className="max-w-[42rem] space-y-12">
            {doc.sections.map((s) => (
              <section key={s.heading} id={idOf(s.heading)} className="scroll-mt-32">
                <h2 className="text-2xl font-bold tracking-[-0.025em] sm:text-3xl">{s.heading}</h2>
                <div className="mt-4 space-y-4 text-lg leading-relaxed text-slate">
                  {s.body.map((b, i) => Array.isArray(b)
                    ? <ul key={i} className="list-disc space-y-2 pl-6">{b.map((x) => <li key={x}>{fill(x)}</li>)}</ul>
                    : <p key={i}>{fill(b)}</p>)}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </Page>
  );
}
