type Pair = readonly [title: string, body: string];

/** Content for one menu entry's page. The key it is stored under must match the menu wording exactly. */
export type SubService = {
  h1: string;
  /** Page title. Defaults to the h1 followed by "for Agencies". */
  title?: string;
  description: string;
  /** One line for cards on other pages. */
  short: string;
  intro: string;
  /** An example request, and how we would break it down. */
  brief: { ask: string; plan: string[] };
  work: Pair[];
  point: Pair;
  yes: string[];
  no: string[];
  need: string[];
  checks: string[];
  faqs: Pair[];
};
