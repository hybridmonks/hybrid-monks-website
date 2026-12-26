import { ai } from "./ai";
import { marketing } from "./marketing";
import type { PriceSet } from "./types";
import { web } from "./web";

/**
 * Every price and quantity in this folder is a SAMPLE, for design review only.
 *
 * To publish a page's real figures, correct its entry and add `confirmed: true`, for example
 *   Shopify: { ...project([...], [...]), confirmed: true },
 * or set `allConfirmed` once every page is right. Until then, prices and quantities show in
 * `npm run dev` only, and the live site shows the same plans with "Price on request".
 */
const allConfirmed = false;

/** Shown on monthly plans once prices are visible. Discounts are samples too. */
export const billing = [
  { label: "Monthly", discount: 0 },
  { label: "Quarterly", discount: 5 },
  { label: "Yearly", discount: 10 },
];

const sets: Record<string, PriceSet> = { ...web, ...marketing, ...ai };

/** Pricing for a service or menu entry. Unconfirmed figures are removed here, so they never reach the browser. */
export function getPricing(key: string): { set: PriceSet; sample: boolean } {
  const set = sets[key];
  if (!set) throw new Error(`No pricing in src/data/pricing for "${key}"`);
  const confirmed = allConfirmed || !!set.confirmed;
  if (confirmed || process.env.NODE_ENV !== "production") return { set, sample: !confirmed };
  return { set: { ...set, plans: set.plans.map(({ name, fit, includes }) => ({ name, fit, includes })) }, sample: false };
}
