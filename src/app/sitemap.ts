import type { MetadataRoute } from "next";
import { about } from "@/data/about";
import { caseStudies } from "@/data/case-studies";
import { showLegal } from "@/data/company";
import { posts } from "@/data/posts";
import { subPages } from "@/data/sub-services";
import { SERVICES_PATH, servicePaths } from "@/lib/service-paths";
import { site } from "@/lib/site";

// Add routes here only once the page is published.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/` },
    { url: `${site.url}${about.path}` },
    { url: `${site.url}${SERVICES_PATH}` },
    ...["/solutions/", "/become-a-partner/", "/get-a-quote/", "/contact/", "/faqs/"].map((path) => ({ url: `${site.url}${path}` })),
    ...(showLegal ? ["/privacy-policy/", "/terms/"].map((path) => ({ url: `${site.url}${path}` })) : []),
    ...(caseStudies.length > 0 ? [{ url: `${site.url}/case-studies/` }, ...caseStudies.map((c) => ({ url: `${site.url}/case-studies/${c.slug}/` }))] : []),
    ...Object.values(servicePaths).map((path) => ({ url: `${site.url}${path}` })),
    ...subPages.map((p) => ({ url: `${site.url}${p.path}` })),
    { url: `${site.url}/blog/` },
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}/`, lastModified: p.date })),
  ];
}
