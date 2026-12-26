import Link from "next/link";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Heading } from "@/components/ui/white-label";
import { Page, PageHero, pageMetadata } from "@/components/layout/page";
import { QuestionList } from "@/components/sections/question-list";
import { getFaqs, getPage, infoOf } from "@/cms/content";

export const generateMetadata = async () => pageMetadata(infoOf("page-quote", await getPage("page-quote")));

export default async function QuotePage() {
  const c = await getPage("page-quote");
  const info = infoOf("page-quote", c);
  const pricing = (await getFaqs()).groups.find((g) => g.category.toLowerCase().includes("pricing"));
  return (
    <Page info={info}>
      <PageHero
        info={info}
        top
        title={<><Heading>{c.hero.title}</Heading> <span className="font-light"><Heading>{c.hero.titleLight}</Heading></span></>}
        intro={c.hero.intro}
        aside={<div id="enquiry"><EnquiryForm purpose="quote" /></div>}
      >
        <h2 className="mt-10 text-xl font-bold">{c.next.title}</h2>
        <ol className="mt-5 max-w-lg">
          {c.next.steps.map((s, i) => (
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
            <h2 className="title">{c.factors.title}</h2>
            <p className="lead mt-5">
              Covering these four points in your message usually means fewer questions back. Our{" "}
              <Link href="/blog/how-to-write-a-brief-for-a-delivery-partner/" className="font-semibold text-electric underline underline-offset-4 hover:text-royal">briefing guide</Link>{" "}
              goes further.
            </p>
          </div>
          <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {c.factors.items.map((f, i) => (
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
            <h2 data-reveal="" className="title">{c.faqs.title}</h2>
            <div data-reveal=""><QuestionList questions={pricing.questions.filter((q) => q.link?.href !== info.path)} /></div>
          </div>
        </section>
      )}
    </Page>
  );
}
