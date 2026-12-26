import { DartField } from "@/components/motion/dart-field";
import { PostCard } from "@/components/sections/post-card";
import { getPage, getPosts, infoOf } from "@/cms/content";
import { pageMetadata } from "@/components/layout/page";
import { Heading } from "@/components/ui/white-label";
import type { Post } from "@/cms/types";
import { site } from "@/lib/site";

export const generateMetadata = async () => pageMetadata(infoOf("page-blog", await getPage("page-blog")));

const jsonLdOf = ({ title, description }: ReturnType<typeof infoOf>, posts: Post[]) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Blog",
      name: title,
      description,
      url: `${site.url}/blog/`,
      publisher: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: `${site.url}/` },
      blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, datePublished: p.date, url: `${site.url}/blog/${p.slug}/` })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog/` },
      ],
    },
  ],
});

export default async function BlogPage() {
  const [c, posts] = await Promise.all([getPage("page-blog"), getPosts()]);
  const jsonLd = jsonLdOf(infoOf("page-blog", c), posts);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="relative isolate overflow-hidden bg-abyss py-16 text-white lg:py-24">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(50rem_24rem_at_50%_110%,#075bff,#0636a8_40%,transparent_75%)] opacity-70" />
        <DartField className="-z-10" />
        <div className="shell text-center">
          <h1 className="text-[2.625rem] leading-[1.05] font-bold tracking-[-0.04em] sm:text-6xl"><Heading>{c.hero.title}</Heading></h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-balance text-white/85">{c.hero.intro}</p>
        </div>
      </section>
      <section aria-label="Articles" className="bg-surface py-16 lg:py-24">
        <div className="shell grid gap-6 md:grid-cols-2">
          {posts.map((p) => <PostCard key={p.slug} post={p} heading="h2" />)}
        </div>
      </section>
    </>
  );
}
