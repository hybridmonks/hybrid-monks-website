import type { ServiceOption } from "@/lib/enquiry";
import { SERVICES_PATH } from "@/lib/service-paths";

export const overview = {
  path: SERVICES_PATH,
  title: "White-Label Digital Marketing & Web Services",
  description:
    "White-label digital marketing and web services for agencies: development, design, SEO, PPC, social media and AI, delivered for you to sell under your brand.",
};

/** What a client tends to say, and where the agency should start. */
export const requests: { says: string; start: string; service: ServiceOption }[] = [
  { says: "Our website looks dated", start: "Agree a new design first, then plan the build around it.", service: "Design" },
  { says: "We need to sell online", start: "Compare platforms, then set up the store and move the products.", service: "Web development" },
  { says: "Nobody finds us on Google", start: "Begin with an audit, so the monthly work has clear priorities.", service: "SEO" },
  { says: "We need enquiries for a launch", start: "Run paid campaigns with tracking and a dedicated landing page.", service: "Paid advertising" },
  { says: "Our social pages have gone quiet", start: "Plan one month of content and get it approved in advance.", service: "Social media" },
  { says: "We keep typing the same replies", start: "Pick one repeated task and test a small automation.", service: "AI solutions" },
];
