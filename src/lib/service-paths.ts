import type { ServiceOption } from "./enquiry";

export const SERVICES_PATH = "/services/";

/** The published page for each service. */
export const servicePaths: Record<ServiceOption, string> = {
  "Web development": "/services/white-label-web-development/",
  Design: "/services/white-label-web-design/",
  SEO: "/services/white-label-seo/",
  "Paid advertising": "/services/white-label-ppc/",
  "Social media": "/services/white-label-social-media-marketing/",
  "AI solutions": "/services/white-label-ai-solutions/",
};

/**
 * Page address for each menu entry, keyed by the exact wording in src/data/menu.ts.
 * Entries that are not listed open their main service page instead.
 */
export const subServiceSlugs: Record<string, string> = {
  "WordPress Development": "white-label-wordpress-development",
  Elementor: "white-label-elementor-development",
  "Oxygen Builder": "white-label-oxygen-builder-development",
  "Beaver Builder": "white-label-beaver-builder-development",
  Gutenberg: "white-label-gutenberg-development",
  "AI-Powered Development": "white-label-ai-powered-development",
  "Vibe-coded to WordPress": "vibe-coded-to-wordpress",
  "Figma to WordPress AI": "figma-to-wordpress-ai",
  "Website Builders": "white-label-website-builders",
  Webflow: "white-label-webflow-development",
  Wix: "white-label-wix-development",
  Duda: "white-label-duda-development",
  Framer: "white-label-framer-development",
  "Ecommerce Solutions": "white-label-ecommerce-development",
  Shopify: "white-label-shopify-development",
  BigCommerce: "white-label-bigcommerce-development",
  WooCommerce: "white-label-woocommerce-development",
  "Custom Development": "white-label-custom-development",
  Laravel: "white-label-laravel-development",
  React: "white-label-react-development",
  "Next.js": "white-label-nextjs-development",
  HighLevel: "white-label-highlevel-services",
  "IT Server & Hosting": "white-label-server-and-hosting",
  "Website Maintenance": "white-label-website-maintenance",
  "AI SEO / GEO": "white-label-ai-seo",
  "AI SEO Reseller Program": "ai-seo-reseller-program",
  "Local SEO": "white-label-local-seo",
  "Ecommerce SEO": "white-label-ecommerce-seo",
  "Google Ads": "white-label-google-ads",
  "Meta Ads": "white-label-meta-ads",
  "LinkedIn Ads": "white-label-linkedin-ads",
  "YouTube Ads": "white-label-youtube-ads",
  "ChatGPT Ads": "white-label-chatgpt-ads",
  "Content Services": "white-label-content-services",
  "Content Writing": "white-label-content-writing",
  Copywriting: "white-label-copywriting",
  "Video Editing": "white-label-video-editing",
  "Content Calendars": "white-label-content-calendars",
  "Social Creatives": "white-label-social-creatives",
  "Community Management": "white-label-community-management",
  "AI Assistants": "white-label-ai-assistants",
  "Website Chatbots": "white-label-website-chatbots",
  "Lead Qualification": "white-label-lead-qualification",
  "AI Automation": "white-label-ai-automation",
  "Workflow Automation": "white-label-workflow-automation",
  "CRM & Tool Integrations": "white-label-crm-integrations",
  "Custom AI Workflows": "white-label-custom-ai-workflows",
};

/** The page a menu entry opens. */
export const menuPath = (service: ServiceOption, label?: string) => {
  const slug = label && subServiceSlugs[label];
  return slug ? `${SERVICES_PATH}${slug}/` : servicePaths[service];
};
