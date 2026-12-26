import { Heading } from "@/components/ui/white-label";
import { Page, PageHero, pageMetadata } from "@/components/layout/page";
import { EnquirySection } from "@/components/sections/enquiry";
import { QuestionList } from "@/components/sections/question-list";
import { getFaqs } from "@/cms/content";

const infoFrom = (seo: { title: string; description: string }) => ({ path: "/faqs/", crumb: "FAQs", ...seo });
export const generateMetadata = async () => pageMetadata(infoFrom((await getFaqs()).page.seo));

export default async function FaqsPage() {
  const { page: c, groups } = await getFaqs();
  const info = infoFrom(c.seo);
  return (
    <Page info={info}>
      <PageHero
        info={info}
        title={<><Heading>{c.hero.title}</Heading> <span className="font-light"><Heading>{c.hero.titleLight}</Heading></span></>}
        intro={c.hero.intro}
      />
      <section className="section bg-surface">
        <div className="shell grid gap-10 lg:grid-cols-[17rem_1fr] lg:gap-16">
          <nav aria-label="Question topics" className="lg:sticky lg:top-32 lg:self-start">
            <ul className="flex flex-wrap gap-2 lg:block lg:border-l-2 lg:border-electric/25">
              {groups.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`} className="flex min-h-11 items-center rounded-md bg-white px-4 font-semibold hover:text-electric lg:-ml-0.5 lg:rounded-none lg:border-l-2 lg:border-transparent lg:bg-transparent lg:text-lg lg:hover:border-electric">
                    {g.category}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-16">
            {groups.map((g) => (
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
        title={c.form.title}
        intro={c.form.intro}
        hints={c.form.hints}
      />
    </Page>
  );
}
