import { FolderCheck, Handshake, Layers, MessageCircleQuestion, Route, Users, type LucideIcon } from "lucide-react";
import { caseStudies } from "./case-studies";

export type CompanyScene = "about" | "partner" | "solutions" | "process" | "faqs" | "work";
export type CompanyGroup = {
  title: string;
  href: string;
  /** Shown in the preview when the group is hovered or focused. */
  blurb: string;
  icon: LucideIcon;
  scene: CompanyScene;
  items?: { label: string; href: string }[];
};

/** The "Company" mega menu, by column. The footer's Company list uses the same pages. */
export const companyMenu: CompanyGroup[][] = [
  [
    {
      title: "About us", href: "/about/", icon: Users, scene: "about",
      blurb: "Your clients see your agency. Meet the specialist teams working behind it.",
      items: [{ label: "Meet the team", href: "/about/#team" }, { label: "Why agencies choose us", href: "/#why" }],
    },
    {
      title: "Become a partner", href: "/become-a-partner/", icon: Handshake, scene: "partner",
      blurb: "Put a delivery team behind your agency, starting with one contained project.",
      items: [{ label: "How it starts", href: "/become-a-partner/#start" }, { label: "What we agree first", href: "/become-a-partner/#agree" }],
    },
  ],
  [
    {
      title: "Ways to work", href: "/solutions/", icon: Layers, scene: "solutions",
      blurb: "Hand over one project, cover your monthly retainers or reserve a team's time.",
      items: [
        { label: "Project", href: "/solutions/#project" },
        { label: "Ongoing support", href: "/solutions/#ongoing" },
        { label: "Dedicated capacity", href: "/solutions/#dedicated" },
      ],
    },
    {
      title: "How it works", href: "/#process", icon: Route, scene: "process",
      blurb: "Four steps, from sharing the brief to presenting finished work to your client.",
    },
  ],
  [
    {
      title: "FAQs", href: "/faqs/", icon: MessageCircleQuestion, scene: "faqs",
      blurb: "Straight answers to the questions agencies ask before handing over client work.",
      items: [
        { label: "Working together", href: "/faqs/#working-together" },
        { label: "Services", href: "/faqs/#services" },
        { label: "Pricing and timing", href: "/faqs/#pricing-and-timing" },
        { label: "Confidentiality", href: "/faqs/#confidentiality" },
      ],
    },
    ...(caseStudies.length > 0
      ? [{ title: "Case studies", href: "/case-studies/", icon: FolderCheck, scene: "work" as const, blurb: "Selected projects, shared with the agency's permission." }]
      : []),
  ],
];
