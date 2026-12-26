export const site = {
  name: "Hybrid Monks",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://hybridmonks.com").replace(/\/$/, ""),
  title: "White-Label Digital Agency Partner | Hybrid Monks",
  description:
    "White-label web development, design, SEO, paid advertising, social media and AI solutions for agencies. Deliver more under your own brand with Hybrid Monks.",
};

/** Where "Discuss Your Project" leads from the header, footer and pages without their own form. */
export const ENQUIRY = "/get-a-quote/";
