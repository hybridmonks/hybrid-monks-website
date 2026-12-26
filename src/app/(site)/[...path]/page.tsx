import type { Metadata } from "next";
import { Page, PageHero, pageMetadata } from "@/components/layout/page";
import { ArticleBody } from "@/components/sections/article-body";
import { EnquirySection } from "@/components/sections/enquiry";
import { getExtraPages, publishedSlugs } from "@/cms/content";
import { missing } from "@/lib/missing";

type Props = { params: Promise<{ path: string[] }> };

export const generateStaticParams = async () => (await publishedSlugs("pages")).map(({ slug }) => ({ path: [slug] }));
const getExtraPage = async (path: string[]) => (path.length === 1 ? (await getExtraPages()).find((p) => p.slug === path[0]) : undefined);
type ExtraPage = NonNullable<Awaited<ReturnType<typeof getExtraPage>>>;
const infoOf = (p: ExtraPage) => ({ path: `/${p.slug}/`, crumb: p.title, title: p.seo?.title || p.title, description: p.seo?.description ?? "" });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getExtraPage((await params).path);
  return p ? pageMetadata(infoOf(p)) : {};
}

/** Pages added under "Extra pages". Any other address is checked for a redirect. */
export default async function ExtraPageRoute({ params }: Props) {
  const { path } = await params;
  const p = await getExtraPage(path);
  if (!p) return missing(`/${path.map(decodeURIComponent).join("/")}/`);
  return (
    <Page info={infoOf(p)}>
      <PageHero info={infoOf(p)} title={p.title} intro={p.intro} />
      <div className="shell max-w-[46rem] pt-4 pb-20 text-lg leading-[1.75] text-slate lg:pb-28"><ArticleBody body={p.body} /></div>
      {p.showForm && <EnquirySection />}
    </Page>
  );
}
