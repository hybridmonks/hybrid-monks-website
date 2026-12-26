import type { ServiceOption } from "@/lib/enquiry";

/** What each specialist team takes on. Always shown, with or without named profiles. */
export const disciplines: { service: ServiceOption; body: string }[] = [
  { service: "Web development", body: "Builds, redesigns and maintains websites, online stores and web applications." },
  { service: "Design", body: "Prepares interfaces, page designs, graphics and brand assets in your client's style." },
  { service: "SEO", body: "Handles audits, technical fixes, on-page work, local SEO and content planning." },
  { service: "Paid advertising", body: "Sets up tracking, then builds and manages campaigns on Google, Meta and other platforms." },
  { service: "Social media", body: "Plans calendars, produces creative and copy, and manages channels." },
  { service: "AI solutions", body: "Sets up chatbots, lead qualification and automations that connect to everyday tools." },
];
