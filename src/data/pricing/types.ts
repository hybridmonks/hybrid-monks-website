export type Plan = {
  name: string;
  fit: string;
  /** US dollars. Left out when the figures are not confirmed. */
  price?: number;
  /** The quantity the price covers. Left out together with the price. */
  amount?: string;
  includes: string[];
};
export type PriceSet = {
  per: "month" | "project";
  plans: Plan[];
  /** What makes a quote higher or lower. */
  factors: string[];
  /** A cost that is billed separately, such as ad spend. */
  note?: string;
  /** Set to true once this page's real prices and quantities are in place. */
  confirmed?: boolean;
};

type Row = [name: string, fit: string, price: number, amount: string, ...includes: string[]];
const make = (per: PriceSet["per"]) => (factors: string[], rows: Row[], note?: string): PriceSet => ({
  per,
  factors,
  note,
  plans: rows.map(([name, fit, price, amount, ...includes]) => ({ name, fit, price, amount, includes })),
});
export const monthly = make("month");
export const project = make("project");
