import type { Rules } from "@/cms/shape";
import { iconNames } from "@/cms/icons";
import { serviceOptions } from "@/lib/enquiry";
import * as company from "./company";
import { home } from "./home";
import * as services from "./services";

const platformIcons = ["wordpress", "shopify", "webflow", "wix", "framer", "bigcommerce", "laravel", "react", "nextdotjs"];
export const rules: Rules = {
  choices: {
    option: serviceOptions,
    service: serviceOptions,
    anchor: ["project", "ongoing", "dedicated"],
    per: ["month", "project"],
    "why.items.icon": ["briefs", "costs", "partner", "brand", "scope", "privacy"],
    "support.items.icon": ["start", "tools", "updates", "dates", "privacy", "more"],
    "platforms.items.icon": platformIcons,
    "groups.icon": iconNames,
  },
  labels: {
    "hero.short": "One-line summary for cards", yes: "A good choice when", no: "Think again when", need: "What we need from you", work: "What is included",
    point: "Our view", brief: "Example request", "brief.ask": "What the client asks for", "brief.plan": "How we would start", checks: "Checked before handover",
    showPrices: "Show prices on the website", price: "Price in US dollars", amount: "Quantity the price covers", factors: "What changes the price",
    signs: "Which one fits", says: "What someone says", why: "Why choose us", "signs.items.why": "Reason", split: "Who does what", facts: "Quick facts", partners: "Agency logos", engagement: "Ways to work", situations: "When agencies need this", handover: "What they receive", tools: "Tools", titleSecondLine: "Heading, second line", titleHighlight: "Heading, highlighted part", intro: "Introduction", title: "Heading", "seo.title": "Title in search results", "seo.description": "Description in search results", ways: "Ways to work", "why.items": "Reasons", names: "Page name", crumb: "Short name", name: "Name",
    specialisms: "Links to detailed pages", topic: "Text sent with the enquiry", short: "Short name", use: "Used for", start: "First step", scope: "Scope",
    "scope.title": "Heading", "scope.lead": "Introduction", "start.title": "Heading",
  },
  help: {
    showPrices: "Off: every plan says “Price on request”. The prices and quantities here started as samples, so check each one before you turn this on.",
    per: "“month” adds the billing period choices from Settings.",
    names: "Used in links and search results.",
    anchor: "Which arrangement this belongs to.",
  },
  optional: ["note", "amount", "titleLight", "titleSecondLine", "titleHighlight", "specialisms.title", "specialisms.lead"],
};

/** Every built-in page that is edited as one screen: its starting content, address and place in the admin. */
export const pages = {
  "page-home": { label: "Home", path: "/", group: "Pages", content: home },
  "page-about": { label: "About us", path: "/about/", group: "Pages", content: company.about },
  "page-services": { label: "Services overview", path: "/services/", group: "Pages", content: company.services },
  "page-solutions": { label: "Ways to work", path: "/solutions/", group: "Pages", content: company.solutions },
  "page-partner": { label: "Become a partner", path: "/become-a-partner/", group: "Pages", content: company.partner },
  "page-quote": { label: "Get a quote", path: "/get-a-quote/", group: "Pages", content: company.quote },
  "page-contact": { label: "Contact", path: "/contact/", group: "Pages", content: company.contact },
  "page-blog": { label: "Blog listing", path: "/blog/", group: "Pages", content: company.blog },
  "page-case-studies": { label: "Case studies listing", path: "/case-studies/", group: "Pages", content: company.caseStudies },
  "service-web": { label: "Web development", path: "/services/white-label-web-development/", group: "Main services", content: services.serviceWeb },
  "service-design": { label: "Design", path: "/services/white-label-web-design/", group: "Main services", content: services.serviceDesign },
  "service-seo": { label: "SEO", path: "/services/white-label-seo/", group: "Main services", content: services.serviceSeo },
  "service-ppc": { label: "Paid advertising", path: "/services/white-label-ppc/", group: "Main services", content: services.servicePpc },
  "service-social": { label: "Social media", path: "/services/white-label-social-media-marketing/", group: "Main services", content: services.serviceSocial },
  "service-ai": { label: "AI solutions", path: "/services/white-label-ai-solutions/", group: "Main services", content: services.serviceAi },
} as const;
export type PageKey = keyof typeof pages;
