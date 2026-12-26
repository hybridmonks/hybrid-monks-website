import { Check } from "lucide-react";
import type { Metadata } from "next";
import { Page, PageHero, pageMetadata, type PageInfo } from "@/components/layout/page";
import { CaseStudyImage } from "@/components/sections/case-study-image";
import { EnquirySection } from "@/components/sections/enquiry";
import { getCaseStudies, publishedSlugs } from "@/cms/content";
import type { CaseStudy } from "@/cms/types";
import { missing } from "@/lib/missing";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => publishedSlugs("case-studies");
const getCaseStudy = async (slug: string) => (await getCaseStudies()).find((c) => c.slug === slug);

const infoOf = (c: CaseStudy): PageInfo => ({
  path: `/case-studies/${c.slug}/`,
  crumb: c.title,
  title: c.seoTitle ?? c.title,
  description: c.description,
  parent: { name: "Case studies", path: "/case-studies/" },
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await getCaseStudy((await params).slug);
  return c ? pageMetadata(infoOf(c)) : {};
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const c = await getCaseStudy(slug);
  if (!c) return missing(`/case-studies/${slug}/`);
  return (
    <Page info={infoOf(c)}>
      <PageHero
        info={infoOf(c)}
        title={c.title}
        intro={c.summary}
        aside={<CaseStudyImage study={c} sizes="(min-width: 64rem) 36rem, 100vw" className="aspect-[4/3]" />}
      >
        <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-4">
          <div><dt className="text-mist">Services</dt><dd className="mt-1 font-semibold">{c.services.join(", ")}</dd></div>
          {c.client && <div><dt className="text-mist">Client</dt><dd className="mt-1 font-semibold">{c.client}</dd></div>}
        </dl>
      </PageHero>
      <article className="shell section space-y-16">
        <section className="grid gap-5 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <h2 className="text-3xl font-bold tracking-[-0.03em] sm:text-4xl">The situation</h2>
          <div className="space-y-5 text-lg leading-relaxed text-slate">{c.problem.map((p) => <p key={p}>{p}</p>)}</div>
        </section>
        <section className="grid gap-5 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <h2 className="text-3xl font-bold tracking-[-0.03em] sm:text-4xl">What we did</h2>
          <ul className="space-y-4 text-lg">
            {c.work.map((w) => <li key={w} className="flex gap-3"><Check aria-hidden className="mt-1 size-5 shrink-0 text-electric" />{w}</li>)}
          </ul>
        </section>
        <section className="grid gap-5 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <h2 className="text-3xl font-bold tracking-[-0.03em] sm:text-4xl">What changed</h2>
          <div className="space-y-5 text-xl leading-relaxed font-semibold">{c.outcome.map((o) => <p key={o}>{o}</p>)}</div>
        </section>
      </article>
      <EnquirySection />
    </Page>
  );
}
