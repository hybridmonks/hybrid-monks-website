import Link from "next/link";
import { notFound } from "next/navigation";
import { Heading } from "@/components/ui/white-label";
import { Page, PageHero, pageMetadata } from "@/components/layout/page";
import { CaseStudyImage } from "@/components/sections/case-study-image";
import { EnquirySection } from "@/components/sections/enquiry";
import { getCaseStudies, getPage, infoOf } from "@/cms/content";

export const generateMetadata = async () => pageMetadata(infoOf("page-case-studies", await getPage("page-case-studies")));

export default async function CaseStudiesPage() {
  const c = await getPage("page-case-studies");
  const info = infoOf("page-case-studies", c);
  const caseStudies = await getCaseStudies();
  if (caseStudies.length === 0) notFound();
  return (
    <Page info={info} type="CollectionPage">
      <PageHero
        info={info}
        title={<><Heading>{c.hero.title}</Heading> <span className="font-light"><Heading>{c.hero.titleLight}</Heading></span></>}
        intro={c.hero.intro}
      />
      <section className="section">
        <ul className="shell space-y-16 lg:space-y-24">
          {caseStudies.map((c, i) => (
            <li key={c.slug} data-reveal="" className="group relative grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <CaseStudyImage study={c} sizes="(min-width: 64rem) 36rem, 100vw" className={`aspect-[4/3] ${i % 2 ? "lg:order-2" : ""}`} />
              <div>
                <p className="font-semibold text-slate">{c.services.join(", ")}</p>
                <h2 className="mt-3 text-3xl leading-tight font-bold tracking-[-0.03em] sm:text-4xl">
                  <Link href={`/case-studies/${c.slug}/`} className="transition-colors after:absolute after:inset-0 group-hover:text-electric">{c.title}</Link>
                </h2>
                <p className="lead mt-4">{c.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <EnquirySection />
    </Page>
  );
}
