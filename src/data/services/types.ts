import type { ServiceOption } from "@/lib/enquiry";

type Item = { title: string; body: string };

export type ServicePageData = {
  option: ServiceOption;
  path: string;
  /** Used in breadcrumbs and structured data. */
  name: string;
  crumb: string;
  title: string;
  description: string;
  /** The second part is set in a lighter weight. */
  h1: [string, string];
  intro: string;
  scope: { title: string; lead: string; items: (Item & { tags: string[] })[] };
  situations: { title: string; items: Item[] };
  /** Heading for the links to more specific pages. Leave out when there are none. */
  specialisms?: { title: string; lead: string };
  tools: { title: string; lead: string; items: { name: string; body: string }[] };
  process: { title: string; lead: string; steps: { title: string; you: string; us: string }[] };
  handover: { title: string; lead: string; items: Item[] };
  checks: { title: string; items: string[] };
  related: { option: ServiceOption; body: string }[];
  faqs: { title: string; intro: string; groups: { category: string; questions: { q: string; a: string }[] }[] };
};
