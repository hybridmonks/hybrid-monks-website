import { Page, PageHero, pageMetadata } from "@/components/layout/page";
import { EnquirySection } from "@/components/sections/enquiry";
import { QuestionList } from "@/components/sections/question-list";
import { faqGroups } from "@/data/faqs";

const info = {
  path: "/faqs/",
  crumb: "FAQs",
  title: "White-Label Agency FAQs",
  description: "How white-label delivery with Hybrid Monks works: client contact, services, pricing, timelines, revisions, confidentiality and ownership.",
};
export const metadata = pageMetadata(info);

export default function FaqsPage() {
  return (
    <Page info={info}>
      <PageHero
        info={info}
        title={<>White-label questions to ask <span className="font-light">before you hand over client work</span></>}
        intro="How we work with your agency, what it costs, how long it takes and what stays private."
      />
      <section className="section bg-surface">
        <div className="shell grid gap-10 lg:grid-cols-[17rem_1fr] lg:gap-16">
          <nav aria-label="Question topics" className="lg:sticky lg:top-32 lg:self-start">
            <ul className="flex flex-wrap gap-2 lg:block lg:border-l-2 lg:border-electric/25">
              {faqGroups.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`} className="flex min-h-11 items-center rounded-md bg-white px-4 font-semibold hover:text-electric lg:-ml-0.5 lg:rounded-none lg:border-l-2 lg:border-transparent lg:bg-transparent lg:text-lg lg:hover:border-electric">
                    {g.category}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-16">
            {faqGroups.map((g) => (
              <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-32">
                <h2 id={`${g.id}-title`} className="mb-6 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">{g.category}</h2>
                <QuestionList questions={g.questions} closed />
              </section>
            ))}
          </div>
        </div>
      </section>
      <EnquirySection
        purpose="contact"
        title="Ask us something else"
        intro="If your question isn't answered here, send it to us."
        hints={["What you are trying to decide", "Whether it relates to a live client project", "Anything you have already ruled out"]}
      />
    </Page>
  );
}
