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
