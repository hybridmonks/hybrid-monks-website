import "server-only";
import config from "@payload-config";
import { draftMode } from "next/headers";
import { getPayload, type Where } from "payload";
import { cache } from "react";
import type { ServiceOption } from "@/lib/enquiry";
import { SERVICES_PATH, servicePaths } from "@/lib/service-paths";
import { faqs as faqPage } from "./pages/company";
import { pages, type PageKey } from "./pages";
import { servicePageSample } from "./pages/service-page";
import type { pricingContent } from "./pages/services";
import { legalFactNames, type LegalFact } from "./legal-facts";
import type { Media } from "./payload-types";
import { fromStored } from "./shape";
import type { Billing, CaseStudy, CompanyGroup, FaqGroup, Link, Menu, MenuGroup, Partner, Picture, Post, PriceSet, TeamMember, Testimonial } from "./types";

/*
 * Reads everything the website shows. Each result is kept for the length of one request.
 * Visitors get published content; a signed-in editor using Preview also gets drafts.
 */
const cms = cache(() => getPayload({ config }));
const drafts = cache(async () => (await draftMode()).isEnabled);

async function scope(extra?: Where): Promise<{ draft: boolean; where: Where; limit: 0; pagination: false }> {
  const draft = await drafts();
  return { draft, where: { and: [...(draft ? [] : [{ _status: { equals: "published" } }]), ...(extra ? [extra] : [])] }, limit: 0, pagination: false };
}

/** Addresses to build ahead of time. This runs without a visitor, so it never looks at drafts. */
export async function publishedSlugs(collection: "posts" | "pages" | "service-pages" | "case-studies") {
  const { docs } = await (await cms()).find({ collection, where: { _status: { equals: "published" } }, limit: 0, pagination: false, depth: 0, select: { slug: true } });
  return docs.map((d) => ({ slug: d.slug as string }));
}

const picture = (m: unknown): Picture | undefined => {
  const f = m as Media | null | undefined;
  return f && typeof f === "object" && f.url && f.width && f.height ? { src: f.url, alt: f.alt, width: f.width, height: f.height } : undefined;
};
const filled = (v: string | null | undefined) => v || undefined;

/** The content of one built-in page. */
export const getPage = cache(async <K extends PageKey>(key: K): Promise<(typeof pages)[K]["content"]> => {
  const doc = await (await cms()).findGlobal({ slug: key, draft: await drafts(), depth: 0 });
  return fromStored(pages[key].content as unknown, doc) as (typeof pages)[K]["content"];
});
/** Pages with the shared form, such as { path, crumb, title, description }. */
export const infoOf = (key: PageKey, content: { seo: { title: string; description: string } }) => ({ path: pages[key].path, crumb: pages[key].label, ...content.seo });

/* Service pages and menus */
type ServiceContent = typeof servicePageSample;
export type SubPage = ServiceContent & { id: number; label: string; slug: string; path: string; option: ServiceOption; title?: string; description: string; group: MenuGroup };

const getNavigation = cache(async () => (await cms()).findGlobal({ slug: "navigation", depth: 0 }));
const getServiceDocs = cache(async () => (await (await cms()).find({ collection: "service-pages", ...(await scope()), depth: 0 })).docs);

const getServiceMenus = cache(async () => {
  const [nav, docs] = await Promise.all([getNavigation(), getServiceDocs()]);
  const byId = new Map(docs.map((d) => [d.id, d]));
  const groups = new Map<number, MenuGroup>();
  const order: number[] = [];
  const menus: Menu[] = (nav.services ?? []).map((m, i) => {
    const columns: MenuGroup[][] = [[], [], []];
    for (const g of m.groups ?? []) {
      const own = byId.get(g.page as number);
      // Pages that are drafts or in the trash drop out of the menu.
      const items = ((g.items ?? []) as number[]).flatMap((id) => byId.get(id) ?? []);
      const group: MenuGroup = {
        title: g.title, blurb: g.blurb, icon: g.icon, option: g.service, href: own ? `${SERVICES_PATH}${own.slug}/` : servicePaths[g.service],
        items: items.map((d) => ({ label: d.label, href: `${SERVICES_PATH}${d.slug}/` })),
      };
      for (const d of [...(own ? [own] : []), ...items]) {
        if (groups.has(d.id)) continue;
        groups.set(d.id, group);
        order.push(d.id);
      }
      columns[Number(g.column) - 1].push(group);
    }
    return { id: `services-${i}`, label: m.label, href: filled(m.href), columns: columns.filter((c) => c.length > 0) };
  });
  return { menus: menus.filter((m) => m.columns.length > 0), groups, order };
});

/** Every service page, in menu order. Pages that are not in a menu come last. */
export const getSubPages = cache(async (): Promise<SubPage[]> => {
  const [{ groups, order }, docs] = await Promise.all([getServiceMenus(), getServiceDocs()]);
  const rank = new Map(order.map((id, i) => [id, i]));
  return [...docs].sort((a, b) => (rank.get(a.id) ?? Infinity) - (rank.get(b.id) ?? Infinity) || a.label.localeCompare(b.label)).map((d) => {
    const path = `${SERVICES_PATH}${d.slug}/`;
    return {
      ...fromStored(servicePageSample, d), id: d.id, label: d.label, slug: d.slug, path, option: d.service, title: filled(d.seo?.title), description: d.seo?.description ?? "",
      group: groups.get(d.id) ?? { title: d.label, href: path, blurb: "", icon: "Layers", option: d.service, items: [] },
    };
  });
});

const getCompanyLinks = cache(async () => {
  const [nav, cases, legal] = await Promise.all([getNavigation(), getCaseStudies(), getLegal()]);
  // Links to pages that are still hidden stay hidden too.
  const open = (l: { href: string }) => (cases.length > 0 || !l.href.startsWith("/case-studies/")) && (legal.show || !/^\/(privacy-policy|terms)\//.test(l.href));
  const links = (list: { label: string; href: string }[] | null | undefined): Link[] => (list ?? []).filter(open).map(({ label, href }) => ({ label, href }));
  const columns: CompanyGroup[][] = [[], [], []];
  for (const g of (nav.company ?? []).filter(open)) columns[Number(g.column) - 1].push({ title: g.title, href: g.href, blurb: g.blurb, icon: g.icon, scene: g.scene, items: links(g.items) });
  return { company: columns.filter((c) => c.length > 0), header: links(nav.header), footer: links(nav.footer) };
});
export const getMenus = cache(async () => ({ services: (await getServiceMenus()).menus, ...(await getCompanyLinks()) }));

/* Articles */
type RichNode = { type: string; text?: string; tag?: string; children?: RichNode[] };
export const plainText = (n: RichNode): string => n.text ?? (n.children ?? []).map(plainText).join(n.type === "root" || n.type === "list" ? " " : "");
export type Rich = NonNullable<Awaited<ReturnType<typeof getPostDocs>>[number]["body"]>;

const getPostDocs = cache(async () => (await (await cms()).find({ collection: "posts", ...(await scope()), depth: 1, sort: ["-date", "-createdAt"] })).docs);
export const getPosts = cache(async (): Promise<Post[]> => {
  const docs = await getPostDocs();
  return [...docs].sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false)).map((d) => ({
    slug: d.slug, title: d.title, description: d.seo?.description ?? "", seoTitle: filled(d.seo?.title), category: d.category, date: d.date.slice(0, 10), cover: d.cover,
    image: picture(d.image), intro: d.intro, related: (d.related ?? []).map(({ label, href }) => ({ label, href })),
    readingTime: `${Math.ceil(`${d.intro} ${plainText(d.body.root as RichNode)}`.split(/\s+/).length / 200)} min read`,
  }));
});
export const getPostBody = async (slug: string): Promise<Rich | undefined> => (await getPostDocs()).find((d) => d.slug === slug)?.body;

/* Pages added in the admin */
export const getExtraPages = cache(async () => (await (await cms()).find({ collection: "pages", ...(await scope()), depth: 1 })).docs);

/* People and proof. Nothing appears without recorded permission. */
const allowed: Where = { and: [{ visible: { equals: true } }, { permission: { equals: true } }] };
const all = { where: allowed, limit: 0, pagination: false, sort: "_order", depth: 1 } as const;
export const getTeam = cache(async (): Promise<TeamMember[]> =>
  (await (await cms()).find({ collection: "team", ...all })).docs.map((d) => ({ name: d.name, role: d.role, bio: filled(d.bio), photo: picture(d.photo), linkedin: filled(d.linkedin) })));
export const getTestimonials = cache(async (): Promise<Testimonial[]> =>
  (await (await cms()).find({ collection: "testimonials", ...all })).docs.map(({ quote, name, role }) => ({ quote, name, role })));
export const getPartners = cache(async (): Promise<Partner[]> =>
  (await (await cms()).find({ collection: "partners", ...all })).docs.flatMap((d) => { const logo = picture(d.logo); return logo ? [{ name: d.name, logo }] : []; }));

export const getCaseStudies = cache(async (): Promise<CaseStudy[]> => {
  const preview = await drafts();
  const { docs } = await (await cms()).find({ collection: "case-studies", ...(await scope(preview ? undefined : { permission: { equals: true } })), sort: "_order", depth: 1 });
  const lines = (rows: { text: string }[] | null | undefined) => (rows ?? []).map((r) => r.text);
  return docs.map((d) => ({
    slug: d.slug, title: d.title, summary: d.summary, seoTitle: filled(d.seo?.title), description: d.seo?.description ?? d.summary, services: d.services ?? [], client: filled(d.client),
    problem: lines(d.problem), work: lines(d.work), outcome: lines(d.outcome), image: picture(d.image),
  }));
});

/* Questions */
const anchor = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const getFaqs = cache(async () => {
  const doc = await (await cms()).findGlobal({ slug: "page-faqs", draft: await drafts(), depth: 0 });
  const groups: (FaqGroup & { home: FaqGroup["questions"] })[] = (doc.groups ?? []).map((g) => {
    const rows = (g.questions ?? []).map((q) => ({ onHome: q.onHome, question: { q: q.q, a: q.a, ...(q.linkLabel && q.linkHref ? { link: { label: q.linkLabel, href: q.linkHref } } : {}) } }));
    return { id: anchor(g.category), category: g.category, questions: rows.map((r) => r.question), home: rows.filter((r) => r.onHome).map((r) => r.question) };
  });
  return { page: fromStored(faqPage, doc), groups, home: groups.filter((g) => g.home.length > 0).map(({ id, category, home }) => ({ id, category, questions: home })) };
});

/* Settings */
export const getSettings = cache(async () => (await cms()).findGlobal({ slug: "settings", depth: 0 }));

export const getLegal = cache(async () => {
  const doc = await (await cms()).findGlobal({ slug: "legal", depth: 0 });
  const facts = Object.fromEntries(legalFactNames.map((k) => [k, doc.facts?.[k] ?? ""])) as Record<LegalFact, string>;
  const ready = Boolean(doc.approved) && legalFactNames.every((k) => facts[k]);
  // Drafts can be read while developing and in Preview. Visitors get "not found" until both pages are complete and approved.
  return { doc, facts, isDraft: !ready, show: ready || process.env.NODE_ENV !== "production" || (await drafts()) };
});

/** Prices that nobody has confirmed are removed here, so they never reach the browser. */
export async function getPricing(p: ReturnType<typeof pricingContent>): Promise<{ set: PriceSet; billing: Billing[] }> {
  const { quarterly, yearly } = (await getSettings()).billing ?? {};
  return {
    set: { per: p.per, factors: p.factors, note: filled(p.note), plans: p.plans.map(({ name, fit, price, amount, includes }) => (p.showPrices ? { name, fit, price, amount: filled(amount), includes } : { name, fit, includes })) },
    billing: [{ label: "Monthly", discount: 0 }, { label: "Quarterly", discount: quarterly ?? 0 }, { label: "Yearly", discount: yearly ?? 0 }].filter((b, i) => i === 0 || b.discount > 0),
  };
}

/** Home > Services > service > group > page, leaving out a group that has no page of its own. */
export function trail(p: SubPage, all: SubPage[]) {
  const group = all.find((s) => s.path === p.group.href);
  return [
    { name: "Home", path: "/" }, { name: "Services", path: SERVICES_PATH }, { name: p.option as string, path: servicePaths[p.option] },
    ...(group && group.id !== p.id ? [{ name: group.label, path: group.path }] : []),
    { name: p.label, path: p.path },
  ];
}
/** Pages in the same group first. A group without other pages falls back to its service's other groups. */
export function relatedPages(p: SubPage, all: SubPage[]) {
  const same = all.filter((s) => s.id !== p.id && s.group === p.group);
  if (same.length > 1) return same;
  return all.filter((s) => s.id !== p.id && s.option === p.option && (s.group === p.group || s.path === s.group.href));
}
