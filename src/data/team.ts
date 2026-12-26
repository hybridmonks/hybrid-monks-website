import type { ServiceOption } from "@/lib/enquiry";

export type TeamMember = {
  name: string;
  role: string;
  /** Optional. One short sentence on what they look after. */
  bio?: string;
  /** File in public/team/. A 4:5 portrait at least 800px wide works best. Initials show without one. */
  photo?: string;
  /** Optional. Full LinkedIn profile address. */
  linkedin?: string;
  /** Placeholder only. Demo entries are left out of production builds. */
  demo?: boolean;
};

/* Replace with real people who have agreed to appear. The first entries show first. */
const all: TeamMember[] = [
  { name: "Full name", role: "Job title, Leadership", bio: "Sample profile. One sentence on what this person looks after.", demo: true },
  { name: "Full name", role: "Job title, Client delivery", bio: "Sample profile. One sentence on what this person looks after.", demo: true },
  { name: "Full name", role: "Job title, Web development", bio: "Sample profile. One sentence on what this person looks after.", demo: true },
  { name: "Full name", role: "Job title, Design", bio: "Sample profile. One sentence on what this person looks after.", demo: true },
  { name: "Full name", role: "Job title, SEO", bio: "Sample profile. One sentence on what this person looks after.", demo: true },
  { name: "Full name", role: "Job title, Paid advertising", bio: "Sample profile. One sentence on what this person looks after.", demo: true },
  { name: "Full name", role: "Job title, Social media", bio: "Sample profile. One sentence on what this person looks after.", demo: true },
  { name: "Full name", role: "Job title, AI solutions", bio: "Sample profile. One sentence on what this person looks after.", demo: true },
];

export const team = all.filter((m) => !m.demo || process.env.NODE_ENV !== "production");

/** What each specialist team takes on. Always shown, with or without named profiles. */
export const disciplines: { service: ServiceOption; body: string }[] = [
  { service: "Web development", body: "Builds, redesigns and maintains websites, online stores and web applications." },
  { service: "Design", body: "Prepares interfaces, page designs, graphics and brand assets in your client's style." },
  { service: "SEO", body: "Handles audits, technical fixes, on-page work, local SEO and content planning." },
  { service: "Paid advertising", body: "Sets up tracking, then builds and manages campaigns on Google, Meta and other platforms." },
  { service: "Social media", body: "Plans calendars, produces creative and copy, and manages channels." },
  { service: "AI solutions", body: "Sets up chatbots, lead qualification and automations that connect to everyday tools." },
];
