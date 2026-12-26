import { pricing } from "@/cms/seed/pricing";
import type { PriceSet } from "@/cms/seed/pricing/types";
import { ai } from "@/cms/seed/services/ai";
import { design } from "@/cms/seed/services/design";
import { ppc } from "@/cms/seed/services/ppc";
import { seo } from "@/cms/seed/services/seo";
import { social } from "@/cms/seed/services/social";
import type { ServicePageData } from "@/cms/seed/services/types";
import { builds, checks, faqs, handover, page, platforms, reasons, situations, steps, support } from "@/cms/seed/web-development";

export const pricingContent = ({ per, plans, factors, note }: PriceSet) => ({
  showPrices: false,
  per: per as string,
  plans: plans.map((p) => ({ name: p.name, fit: p.fit, price: p.price ?? 0, amount: p.amount ?? "", includes: p.includes })),
  factors,
  note: note ?? "",
});

const servicePage = ({ title, description, h1, intro, name, crumb, option, specialisms, scope, situations, tools, process, handover, checks, related, faqs }: ServicePageData) => ({
  seo: { title, description },
  hero: { title: h1[0], titleLight: h1[1], intro },
  names: { name, crumb },
  scope, situations, tools, process, handover, checks, related, faqs,
  specialisms: specialisms ?? { title: "", lead: "" },
  pricing: pricingContent(pricing[option]),
});
export type ServiceContent = ReturnType<typeof servicePage>;

export const serviceDesign = servicePage(design);
export const serviceSeo = servicePage(seo);
export const servicePpc = servicePage(ppc);
export const serviceSocial = servicePage(social);
export const serviceAi = servicePage(ai);

export const serviceWeb = {
  seo: { title: page.title, description: page.description },
  hero: {
    title: "White-label web development",
    titleLight: "for agencies",
    intro: "You win the project and lead the client. We build the website, test it and hand it back ready to deliver under your name.",
  },
  builds: {
    title: "The websites your clients ask for, built by one team",
    lead: "Pick one type of work or send a mix. If a request is not listed, ask us before you turn it down.",
    items: builds,
  },
  situations: { title: "When agencies bring us in", lead: "Recognise one of these? Tell us what is on your list.", items: situations },
  platforms: { title: "Platforms we build on", items: platforms.map((p) => ({ ...p })) },
  specialisms: { title: "Find the exact service you need", lead: "Every platform and type of work has its own page, with an example request and answers to common questions." },
  support: { title: "How we support your agency", items: support.map((s) => ({ ...s, icon: s.icon as string })) },
  handover: { title: "The Hybrid Monks standard", lead: "Your name goes on the website, so nothing leaves us half finished. Every handover includes:", items: handover },
  checks: { title: "Checked before you see it", items: checks },
  process: { title: "Who does what, from brief to launch", lead: "Your part stays small and your client stays yours.", steps },
  reasons: { title: "Why agencies partner with us", items: reasons },
  faqs: { title: "Web development questions", intro: "What agencies usually want to know before sending us a website project.", groups: faqs },
  pricing: pricingContent(pricing["Web development"]),
};
