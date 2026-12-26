import { showLegal } from "@/data/company";
import { companyMenu } from "@/data/company-menu";

export const site = {
  name: "Hybrid Monks",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://hybridmonks.com").replace(/\/$/, ""),
  title: "White-Label Digital Agency Partner | Hybrid Monks",
  description:
    "White-label web development, design, SEO, paid advertising, social media and AI solutions for agencies. Deliver more under your own brand with Hybrid Monks.",
};

/** Where "Discuss Your Project" leads from the header, footer and pages without their own form. */
export const ENQUIRY = "/get-a-quote/";

/** Shown in the header beside the dropdown menus. Keep this short: most pages belong in a dropdown. */
export const headerLinks = [
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/contact/" },
];

/** The "Company" column in the footer. */
export const navLinks = [
  ...companyMenu.flat().map(({ title, href }) => ({ label: title, href })),
  { label: "Blog", href: "/blog/" },
  { label: "Get a quote", href: "/get-a-quote/" },
  { label: "Contact", href: "/contact/" },
];

/** The bottom bar of the footer. */
export const legalLinks = showLegal
  ? [
      { label: "Privacy", href: "/privacy-policy/" },
      { label: "Terms", href: "/terms/" },
    ]
  : [];
