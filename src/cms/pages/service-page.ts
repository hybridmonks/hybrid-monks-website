import { pricingContent } from "./services";
import { pricing } from "@/cms/seed/pricing";
import { web } from "@/cms/seed/sub-services/web";
import type { SubService } from "@/cms/seed/sub-services/types";

const cards = (pairs: readonly (readonly [string, string])[]) => pairs.map(([title, body]) => ({ title, body }));

/** The editable parts of a sub-service page, apart from its name, address and place in the site. */
export const servicePageContent = (key: string, p: SubService) => ({
  hero: { h1: p.h1, intro: p.intro, short: p.short },
  brief: p.brief,
  work: cards(p.work),
  point: { title: p.point[0], body: p.point[1] },
  yes: p.yes,
  no: p.no,
  need: p.need,
  checks: p.checks,
  faqs: p.faqs.map(([q, a]) => ({ q, a })),
  pricing: pricingContent(pricing[key]),
});
/** The page whose content defines the editing form. */
export const servicePageSample = servicePageContent("WordPress Development", web["WordPress Development"]);
