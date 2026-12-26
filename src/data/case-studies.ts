export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  /** Services used, for the label above the title. */
  services: string[];
  /** Only name a client or agency that has agreed in writing. */
  client?: string;
  problem: string[];
  work: string[];
  /** Results need evidence you can show if asked. */
  outcome: string[];
  /** Image in public/images/projects/. */
  image?: string;
  imageAlt?: string;
  /** Placeholder only. Demo entries are left out of production builds. */
  demo?: boolean;
};

/* Replace with real projects you have permission to publish. */
const all: CaseStudy[] = [
  {
    slug: "sample-website-project",
    title: "Sample: a website project",
    summary: "Placeholder. One sentence on what the client needed and what was delivered.",
    services: ["Design", "Web development"],
    problem: ["Placeholder. Describe the situation: who the end client was, what was not working and why the agency asked for help."],
    work: ["Placeholder. First main piece of work", "Placeholder. Second main piece of work", "Placeholder. How it was checked and handed over"],
    outcome: ["Placeholder. State what changed, with the source of any figure and the dates it covers."],
    demo: true,
  },
  {
    slug: "sample-seo-project",
    title: "Sample: an SEO project",
    summary: "Placeholder. One sentence on the starting point and the agreed goal.",
    services: ["SEO"],
    problem: ["Placeholder. Describe the starting point and what the audit found."],
    work: ["Placeholder. First main piece of work", "Placeholder. Second main piece of work", "Placeholder. How progress was reported"],
    outcome: ["Placeholder. State what changed, with the source of any figure and the dates it covers."],
    demo: true,
  },
];

export const caseStudies = all.filter((c) => !c.demo || process.env.NODE_ENV !== "production");
export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
