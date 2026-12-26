import type { Metadata } from "next";
import Link from "next/link";
import { PostCard } from "@/components/sections/post-card";
import { PostCover } from "@/components/sections/post-cover";
import { ButtonLink } from "@/components/ui/button";
import { ArticleBody, headingsIn } from "@/components/sections/article-body";
import { getPostBody, getPosts, publishedSlugs } from "@/cms/content";
import { missing } from "@/lib/missing";
import { ENQUIRY, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => publishedSlugs("posts");
const getPost = async (slug: string) => (await getPosts()).find((p) => p.slug === slug);
const formatDate = (date: string) => new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
const imageOf = (post: { image?: { src: string } }) => post.image?.src ?? "/og/hybrid-monks.png";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  const { description, date } = post;
  const title = post.seoTitle ?? post.title;
  const url = `/blog/${post.slug}/`;
  return {
    // Long headlines go without the site name so that search results can show them in full.
    title: title.length > 46 ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", siteName: site.name, title, description, url, publishedTime: date, images: [imageOf(post)] },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const [post, posts, body] = await Promise.all([getPost(slug), getPosts(), getPostBody(slug)]);
  if (!post || !body) return missing(`/blog/${slug}/`);
  const headings = headingsIn(body);

  const url = `${site.url}/blog/${post.slug}/`;
  const organization = { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: `${site.url}/` };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        image: `${site.url}${imageOf(post)}`,
        mainEntityOfPage: url,
        author: organization,
        publisher: organization,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog/` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article>
        <header className="on-dark bg-abyss pt-10 pb-40 text-white lg:pb-56">
          <div className="shell max-w-4xl">
            <nav aria-label="Breadcrumb">
              <ol className="flex gap-2 text-sm text-mist">
                <li><Link href="/" className="inline-block py-2 hover:text-white">Home</Link></li>
                <li aria-hidden className="py-2">/</li>
                <li><Link href="/blog/" className="inline-block py-2 hover:text-white">Blog</Link></li>
              </ol>
            </nav>
            <h1 className="mt-6 text-4xl leading-[1.08] font-bold tracking-[-0.035em] sm:text-[3.25rem]">{post.title}</h1>
            <p className="mt-6 text-mist">
              <b className="text-white">{post.category}</b> · <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime}
            </p>
          </div>
        </header>
        <div className="shell max-w-4xl">
          <PostCover post={post} className="-mt-28 aspect-[16/10] rounded-lg shadow-lift sm:aspect-[16/8] lg:-mt-44" />
        </div>
        <div className="shell grid max-w-6xl gap-12 py-14 lg:grid-cols-[15rem_minmax(0,42rem)] lg:gap-20 lg:py-20">
          <nav aria-label="In this article" className="max-lg:hidden" hidden={headings.length === 0}>
            <div className="sticky top-32">
              <p className="font-bold">In this article</p>
              <ul className="mt-3 border-l border-line">
                {headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="-ml-px block border-l-2 border-transparent py-2 pl-4 text-[0.9375rem] leading-snug text-slate hover:border-electric hover:text-electric">{h.text}</a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
          <div className="text-lg leading-[1.75] text-slate">
            <p className="text-xl leading-relaxed font-medium text-navy">{post.intro}</p>
            <ArticleBody body={body} />
            {post.related.length > 0 && <h2 className="mt-12 text-2xl leading-tight font-bold tracking-[-0.02em] text-navy sm:text-3xl">Related white-label services</h2>}
            <ul className="mt-4 space-y-2">
              {post.related.map((r) => (
                <li key={r.href}><Link href={r.href} className="font-semibold text-electric underline underline-offset-4 hover:text-royal">{r.label}</Link></li>
              ))}
            </ul>
            <div className="mt-14 rounded-lg bg-surface p-7 sm:p-9">
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-navy">Have client work you need delivered?</h2>
              <p className="mt-3 mb-6">Tell us what is on your list and we will reply with questions or a quote.</p>
              <ButtonLink href={ENQUIRY}>Discuss Your Project</ButtonLink>
            </div>
          </div>
        </div>
      </article>
      <section aria-labelledby="more" className="bg-surface py-16 lg:py-20">
        <div className="shell">
          <h2 id="more" className="text-3xl font-bold tracking-[-0.03em]">More articles</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {posts.filter((p) => p.slug !== post.slug).slice(0, 3).map((p) => <PostCard key={p.slug} post={p} />)}
          </div>
        </div>
      </section>
    </>
  );
}
