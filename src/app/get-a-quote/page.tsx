import Link from "next/link";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Page, PageHero, pageMetadata } from "@/components/layout/page";
import { QuestionList } from "@/components/sections/question-list";
import { faqGroups } from "@/data/faqs";

const info = {
  path: "/get-a-quote/",
  crumb: "Get a quote",
  title: "Get a White-Label Project Quote",
  description: "Request a quote for white-label web development, design, SEO, paid advertising, social media or AI work. Share the brief and price it for your client.",
};
export const metadata = pageMetadata(info);

const next = [
  { title: "We read the brief", body: "If something important is missing, we reply with questions before giving a price." },
  { title: "You get a scope and a quote", body: "It sets out the deliverables, timeline and revisions, so you can check it against what your client expects." },
  { title: "You decide", body: "Add your margin and present it to your client. Work starts only once you approve the scope." },
];

const factors = [
  { title: "What is being made", body: "A single landing page and a store with hundreds of products need very different amounts of work." },
  { title: "What already exists", body: "Finished designs, written copy and clean files shorten a project. Starting from nothing adds steps." },
  { title: "What it connects to", body: "Booking systems, payment tools and CRMs each need setting up and testing." },
  { title: "When it is needed", body: "A tight deadline can change how the work is planned. Tell us the real date, not a cautious one." },
];

export default function QuotePage() {
  const pricing = faqGroups.find((g) => g.category === "Pricing and timing");
  return (
    <Page info={info}>
      <PageHero
        info={info}
        top
        title={<>Get a white-label quote <span className="font-light">you can take to your client</span></>}
        intro="Tell us what needs delivering. We quote your agency, and you decide what to charge."
        aside={<div id="enquiry"><EnquiryForm purpose="quote" /></div>}
      >
        <h2 className="mt-10 text-xl font-bold">What happens next</h2>
        <ol className="mt-5 max-w-lg">
          {next.map((s, i) => (
            <li key={s.title} className="relative grid grid-cols-[2.5rem_1fr] gap-4 pb-7 not-last:before:absolute not-last:before:top-10 not-last:before:bottom-0 not-last:before:left-5 not-last:before:w-px not-last:before:bg-white/30">
              <span aria-hidden className="grid size-10 place-items-center rounded-full bg-electric font-bold">{i + 1}</span>
              <div>
                <h3 className="pt-1.5 text-lg font-bold">{s.title}</h3>
                <p className="mt-1 leading-relaxed text-mist">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </PageHero>

      <section className="section">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <div data-reveal="">
            <h2 className="title">What affects a white-label quote</h2>
            <p className="lead mt-5">
              Covering these four points in your message usually means fewer questions back. Our{" "}
              <Link href="/blog/how-to-write-a-brief-for-a-delivery-partner/" className="font-semibold text-electric underline underline-offset-4 hover:text-royal">briefing guide</Link>{" "}
              goes further.
            </p>
          </div>
          <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {factors.map((f, i) => (
              <div key={f.title} data-reveal="" style={{ "--i": i % 2 } as React.CSSProperties} className="border-t-2 border-electric pt-5">
                <dt className="text-2xl leading-snug font-bold tracking-[-0.025em]">{f.title}</dt>
                <dd className="mt-2 leading-relaxed text-slate">{f.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {pricing && (
        <section className="section bg-surface">
          <div className="shell grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
            <h2 data-reveal="" className="title">Pricing and timing questions</h2>
            <div data-reveal=""><QuestionList questions={pricing.questions.filter((q) => q.link?.href !== info.path)} /></div>
          </div>
        </section>
      )}
    </Page>
  );
}
