import type { MetadataRoute } from "next";
import { getCaseStudies, getExtraPages, getLegal, getPosts, getSubPages } from "@/cms/content";
import { pages } from "@/cms/pages";
import { site } from "@/lib/site";

/** Lists every page visitors can open. New content appears here when it is published. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [cases, extra, legal, posts, services] = await Promise.all([getCaseStudies(), getExtraPages(), getLegal(), getPosts(), getSubPages()]);
  const builtIn = Object.values(pages).map((p) => p.path as string).filter((p) => cases.length > 0 || p !== "/case-studies/");
  const paths = [
    ...builtIn, "/faqs/", ...(legal.show ? ["/privacy-policy/", "/terms/"] : []),
    ...services.map((p) => p.path), ...cases.map((c) => `/case-studies/${c.slug}/`), ...extra.map((p) => `/${p.slug}/`),
  ];
  return [...paths.map((path) => ({ url: `${site.url}${path}` })), ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}/`, lastModified: p.date }))];
}
