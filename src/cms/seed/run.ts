/** Puts the website's original content in the database, once. Later runs change nothing, so edits and deletions are safe. */
import config from "@payload-config";
import { getPayload } from "payload";
import { faqs as faqPage } from "@/cms/pages/company";
import { pages, type PageKey } from "@/cms/pages";
import { servicePageContent, servicePageSample } from "@/cms/pages/service-page";
import { toStored } from "@/cms/shape";
import { subServiceSlugs } from "@/cms/seed/slugs";
import { faqGroups } from "./faqs";
import { faqs as homeFaqs, trackRecord } from "./home";
import { privacy, terms, type LegalDoc } from "./legal";
import { menus } from "./menu";
import { navigation, numberIcons, settings } from "./navigation";
import { posts } from "./posts";
import { toRichText } from "./rich-text";
import { ai } from "./sub-services/ai";
import { marketing } from "./sub-services/marketing";
import { web } from "./sub-services/web";

const payload = await getPayload({ config });
const MARK = "content-imported";
if (await payload.kv.get(MARK)) {
  console.log("Content is already in the database. Nothing changed.");
  process.exit(0);
}

// All or nothing: a failed import leaves the database empty.
const transactionID = (await payload.db.beginTransaction()) ?? undefined;
const shared = { req: { transactionID }, context: { setup: true } };
try {
  const published = { _status: "published" as const };
  const content = { ...web, ...marketing, ...ai };
  const ids = new Map<string, number>();
  for (const group of menus.flatMap((m) => m.columns.flat())) {
    for (const label of [group.title, ...(group.items ?? [])]) {
      if (!subServiceSlugs[label]) continue;
      const p = content[label];
      const { id } = await payload.create({
        collection: "service-pages", ...shared,
        data: { ...(toStored(servicePageSample, servicePageContent(label, p)) as object), label, slug: subServiceSlugs[label], service: group.option, seo: { title: p.title, description: p.description }, ...published } as never,
      });
      ids.set(label, id as number);
    }
  }
  for (const key of Object.keys(pages) as PageKey[]) {
    await payload.updateGlobal({ slug: key, ...shared, data: { ...(toStored(pages[key].content, pages[key].content) as object), ...published } as never });
  }
  const onHome = new Set(homeFaqs.flatMap((g) => g.questions.map((q) => q.q)));
  await payload.updateGlobal({
    slug: "page-faqs", ...shared,
    data: {
      ...(toStored(faqPage, faqPage) as object), ...published,
      groups: faqGroups.map((g) => ({ category: g.category, questions: g.questions.map((q) => ({ q: q.q, a: q.a, linkLabel: q.link?.label, linkHref: q.link?.href, onHome: onHome.has(q.q) })) })),
    } as never,
  });
  await payload.updateGlobal({ slug: "navigation", ...shared, data: navigation((label) => ids.get(label)) as never });
  await payload.updateGlobal({ slug: "settings", ...shared, data: { ...settings, stats: trackRecord.map((t, i) => ({ ...t, icon: numberIcons[i] })) } as never });
  const legal = (d: LegalDoc) => ({
    title: d.title, intro: d.intro, seo: { title: d.info.title, description: d.info.description },
    sections: d.sections.map((s) => ({ heading: s.heading, body: s.body.map((b) => (Array.isArray(b) ? b.map((x) => `- ${x}`).join("\n") : b)).join("\n\n") })),
  });
  await payload.updateGlobal({ slug: "legal", ...shared, data: { approved: false, facts: {}, privacy: legal(privacy), terms: legal(terms) } as never });
  // Added last to first, so the newest entry is the first article.
  for (const { sections, description, ...p } of [...posts].reverse()) {
    await payload.create({ collection: "posts", ...shared, data: { ...p, body: toRichText(sections), seo: { description }, featured: p.slug === posts[0].slug, ...published } as never });
  }
  if (transactionID) await payload.db.commitTransaction(transactionID);
  await payload.kv.set(MARK, { at: new Date().toISOString() });
  console.log(`Imported ${ids.size} service pages, ${Object.keys(pages).length + 1} main pages and ${posts.length} articles.`);
} catch (error) {
  if (transactionID) await payload.db.rollbackTransaction(transactionID);
  throw error;
}
process.exit(0);
