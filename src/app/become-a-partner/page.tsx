import { Check, Minus } from "lucide-react";
import { WhiteLabel } from "@/components/ui/white-label";
import Link from "next/link";
import { Page, PageHero, pageMetadata } from "@/components/layout/page";
import { EnquirySection } from "@/components/sections/enquiry";
import { ButtonLink } from "@/components/ui/button";
import { agreements, goodFit, partnerSteps, poorFit, reasonsToPartner } from "@/data/partner";

const info = {
  path: "/become-a-partner/",
  crumb: "Become a partner",
  title: "Become a White-Label Agency Partner",
  description: "Add a delivery team behind your agency. See how a white-label partnership with Hybrid Monks starts, what we agree first and who it suits.",
};
export const metadata = pageMetadata(info);

/** Sample agreement card: the points settled before the first project. */
function AgreementCard() {
  return (
    <div aria-hidden data-live="" className="relative mx-auto max-w-lg pr-3 pb-3 sm:pr-6 sm:pb-6">
      <div className="absolute inset-0 top-6 left-6 rounded-xl border border-white/30 bg-royal" />
      <div className="relative rounded-xl bg-white p-6 text-navy shadow-lift sm:p-8">
        <div className="flex items-center gap-3 border-b border-line pb-5">
          <span className="grid size-10 place-items-center rounded-md bg-electric text-lg font-extrabold text-white">Y</span>
          <p className="text-lg leading-tight font-bold">Your Agency<span className="block text-base font-medium text-slate">Partnership checklist</span></p>
        </div>
        <ul className="mt-2">
          {agreements.map((a, i) => (
            <li key={a.short} className="flex items-center justify-between border-b border-line py-3.5 text-lg font-semibold last:border-0">
              {a.short}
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

export default function PartnerPage() {
  return (
    <Page info={info}>
      <PageHero
        info={info}
        title={<>Put a <WhiteLabel /> team <span className="font-light">behind your agency</span></>}
        intro="Partner with Hybrid Monks and offer more services under your own name. You win and manage the clients. We do the production work."
        aside={<AgreementCard />}
      >
        <div className="rise mt-8 flex flex-col gap-3 [--i:2] sm:flex-row">
          <ButtonLink href="#enquiry">Start the Conversation</ButtonLink>
          <ButtonLink href="#start" variant="secondary">See How It Starts</ButtonLink>
        </div>
      </PageHero>

      <section className="section">
        <div className="shell">
          <h2 data-reveal="" className="title max-w-3xl">What a white-label partnership gives you</h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {reasonsToPartner.map((r, i) => (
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
            <h2 className="title">Start small, then decide</h2>
            <p className="mt-5 text-lg leading-relaxed text-mist">You don&apos;t have to commit to a volume of work to find out whether we suit each other.</p>
          </div>
          <ol>
            {partnerSteps.map((s, i) => (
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
            <h2 className="title">What we settle before the first project</h2>
            <p className="lead mt-5">Most white-label problems come from things nobody discussed. We go through these with you first.</p>
          </div>
          <dl className="mt-12 border-t border-navy/15">
            {agreements.map((a) => (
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
          <h2 data-reveal="" className="title max-w-3xl">Will we work well together?</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {[{ title: "Probably, if", items: goodFit, Icon: Check, box: "bg-surface", mark: "text-electric" },
              { title: "Probably not, if", items: poorFit, Icon: Minus, box: "border border-line", mark: "text-slate" }].map(({ title, items, Icon, box, mark }) => (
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
        title="Tell us about your agency"
        intro="A few lines are enough to start. We will reply with questions or suggest a first project."
        hints={["The services you sell today", "The work you would like to hand over", "How many client projects you usually run"]}
      />
    </Page>
  );
}
