import { Check, Minus } from "lucide-react";
import { Heading } from "@/components/ui/white-label";
import Link from "next/link";
import { Page, PageHero, pageMetadata } from "@/components/layout/page";
import { EnquirySection } from "@/components/sections/enquiry";
import { ButtonLink } from "@/components/ui/button";
import { getPage, infoOf } from "@/cms/content";

export const generateMetadata = async () => pageMetadata(infoOf("page-partner", await getPage("page-partner")));

/** Sample agreement card: the points settled before the first project. */
function AgreementCard({ points }: { points: string[] }) {
  return (
    <div aria-hidden data-live="" className="relative mx-auto max-w-lg pr-3 pb-3 sm:pr-6 sm:pb-6">
      <div className="absolute inset-0 top-6 left-6 rounded-xl border border-white/30 bg-royal" />
      <div className="relative rounded-xl bg-white p-6 text-navy shadow-lift sm:p-8">
        <div className="flex items-center gap-3 border-b border-line pb-5">
          <span className="grid size-10 place-items-center rounded-md bg-electric text-lg font-extrabold text-white">Y</span>
          <p className="text-lg leading-tight font-bold">Your Agency<span className="block text-base font-medium text-slate">Partnership checklist</span></p>
        </div>
        <ul className="mt-2">
          {points.map((point, i) => (
            <li key={point} className="flex items-center justify-between border-b border-line py-3.5 text-lg font-semibold last:border-0">
              {point}
              <svg viewBox="0 0 28 28" className="size-7">
                <circle cx="14" cy="14" r="14" fill="#DCE8FF" />
                <path d="m8 14.5 4 4 8-9" pathLength="1" className="tick" style={{ "--i": i + 1 } as React.CSSProperties} stroke="#075BFF" strokeWidth="3" fill="none" />
              </svg>
            </li>
          ))}
        </ul>
        <p className="mt-3 rounded-md bg-electric py-3 text-center font-bold text-white">Ready for the first project</p>
      </div>
    </div>
  );
}

export default async function PartnerPage() {
  const c = await getPage("page-partner");
  const info = infoOf("page-partner", c);
  return (
    <Page info={info}>
      <PageHero
        info={info}
        title={<><Heading>{c.hero.title}</Heading> <span className="font-light"><Heading>{c.hero.titleLight}</Heading></span></>}
        intro={c.hero.intro}
        aside={<AgreementCard points={c.agreements.items.map((a) => a.short)} />}
      >
        <div className="rise mt-8 flex flex-col gap-3 [--i:2] sm:flex-row">
          <ButtonLink href="#enquiry">Start the Conversation</ButtonLink>
          <ButtonLink href="#start" variant="secondary">See How It Starts</ButtonLink>
        </div>
      </PageHero>

      <section className="section">
        <div className="shell">
          <h2 data-reveal="" className="title max-w-3xl">{c.reasons.title}</h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {c.reasons.items.map((r, i) => (
              <div key={r.title} data-reveal="" style={{ "--i": i } as React.CSSProperties} className="border-t-2 border-electric pt-6">
                <h3 className="text-2xl leading-snug font-bold tracking-[-0.025em]">{r.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-slate">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="start" className="on-dark section bg-navy text-white">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div data-reveal="" className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="title">{c.start.title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-mist">{c.start.intro}</p>
          </div>
          <ol>
            {c.start.steps.map((s, i) => (
              <li key={s.title} data-reveal="" className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-white/25 py-8 sm:grid-cols-[6rem_1fr]">
                <span aria-hidden className="text-5xl leading-none font-light tracking-[-0.05em] text-sky sm:text-6xl">{i + 1}</span>
                <div>
                  <h3 className="text-2xl font-bold tracking-[-0.025em]">{s.title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-mist">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="agree" className="section bg-surface">
        <div className="shell">
          <div data-reveal="" className="max-w-3xl">
            <h2 className="title">{c.agreements.title}</h2>
            <p className="lead mt-5">{c.agreements.intro}</p>
          </div>
          <dl className="mt-12 border-t border-navy/15">
            {c.agreements.items.map((a) => (
              <div key={a.title} className="grid gap-2 border-b border-navy/15 py-6 lg:grid-cols-[1fr_1.6fr] lg:gap-10">
                <dt className="text-2xl font-bold tracking-[-0.025em]">{a.title}</dt>
                <dd className="text-lg leading-relaxed text-slate">{a.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <h2 data-reveal="" className="title max-w-3xl">{c.fit.title}</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {[{ title: c.fit.goodTitle, items: c.fit.good, Icon: Check, box: "bg-surface", mark: "text-electric" },
              { title: c.fit.poorTitle, items: c.fit.poor, Icon: Minus, box: "border border-line", mark: "text-slate" }].map(({ title, items, Icon, box, mark }) => (
              <div key={title} data-reveal="" className={`rounded-lg p-7 sm:p-9 ${box}`}>
                <h3 className="text-2xl font-bold tracking-[-0.025em]">{title}</h3>
                <ul className="mt-5 space-y-3.5 text-lg">
                  {items.map((x) => <li key={x} className="flex gap-3"><Icon aria-hidden className={`mt-1 size-5 shrink-0 ${mark}`} />{x}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-8 text-lg text-slate">
            Still choosing between a partner, a freelancer and a hire?{" "}
            <Link href="/blog/white-label-partner-freelancer-or-in-house/" className="font-semibold text-electric underline underline-offset-4 hover:text-royal">Compare the three options</Link>. Want to know who does the work?{" "}
            <Link href="/about/#team" className="font-semibold text-electric underline underline-offset-4 hover:text-royal">Meet our teams</Link>.
          </p>
        </div>
      </section>

      <EnquirySection
        purpose="partnership"
        title={c.form.title}
        intro={c.form.intro}
        hints={c.form.hints}
      />
    </Page>
  );
}
