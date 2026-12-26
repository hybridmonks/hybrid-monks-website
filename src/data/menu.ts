import {
  Blocks, Bot, CodeXml, FileText, LayoutDashboard, Megaphone, PanelsTopLeft, PenTool, Search, Server,
  Share2, ShoppingBag, Sparkles, Workflow, Wrench, type LucideIcon,
} from "lucide-react";
import type { ServiceOption } from "@/lib/enquiry";

export type MenuGroup = {
  title: string;
  /** Shown in the preview when the group is hovered or focused. */
  blurb: string;
  icon: LucideIcon;
  option: ServiceOption;
  items?: string[];
};
export type Menu = {
  id: string;
  label: string;
  columns: MenuGroup[][];
};

/* Services confirmed by the owner on 26 December 2026. */
export const menus: Menu[] = [
  {
    id: "web",
    label: "Website Services",
    columns: [
      [
        {
          title: "WordPress Development",
          blurb: "Custom themes and builder-based sites your client can edit without calling a developer.",
          icon: PanelsTopLeft,
          option: "Web development",
          items: ["Elementor", "Oxygen Builder", "Beaver Builder", "Gutenberg"],
        },
        {
          title: "AI-Powered Development",
          blurb: "Turn AI-generated prototypes and Figma files into WordPress sites that are ready to manage.",
          icon: Sparkles,
          option: "Web development",
          items: ["Vibe-coded to WordPress", "Figma to WordPress AI"],
        },
      ],
      [
        { title: "Website Builders",
          blurb: "Visual builders set up properly, for clients who want to make their own updates.",
          icon: Blocks, option: "Web development", items: ["Webflow", "Wix", "Duda", "Framer"] },
        { title: "Ecommerce Solutions",
          blurb: "Store builds, theme changes and product setup for clients who sell online.",
          icon: ShoppingBag, option: "Web development", items: ["Shopify", "BigCommerce", "WooCommerce"] },
      ],
      [
        { title: "Custom Development",
          blurb: "Web apps, portals and front ends for briefs a template cannot cover.",
          icon: CodeXml, option: "Web development", items: ["Laravel", "React", "Next.js"] },
        { title: "Website Design",
          blurb: "Wireframes, page designs and prototypes in your client's brand style.",
          icon: PenTool, option: "Design" },
        { title: "HighLevel",
          blurb: "Funnels, pages and automations set up inside your HighLevel account.",
          icon: LayoutDashboard, option: "Web development" },
        { title: "IT Server & Hosting",
          blurb: "Server setup, migrations and hosting support for the sites you look after.",
          icon: Server, option: "Web development" },
        { title: "Website Maintenance",
          blurb: "Updates, fixes and small changes after launch, so your team can move on.",
          icon: Wrench, option: "Web development" },
      ],
    ],
  },
  {
    id: "marketing",
    label: "Digital Marketing",
    columns: [
      [
        {
          title: "SEO Services",
          blurb: "Audits, technical fixes and on-page work, for search engines and AI answers.",
          icon: Search,
          option: "SEO",
          items: ["AI SEO / GEO", "AI SEO Reseller Program", "Local SEO", "Ecommerce SEO"],
        },
      ],
      [
        {
          title: "PPC Services",
          blurb: "Campaign setup, tracking and optimisation across search, social and video.",
          icon: Megaphone,
          option: "Paid advertising",
          items: ["Google Ads", "Meta Ads", "LinkedIn Ads", "YouTube Ads", "ChatGPT Ads"],
        },
      ],
      [
        { title: "Content Services",
          blurb: "Articles, web copy and edited video, matched to your client's tone of voice.",
          icon: FileText, option: "SEO", items: ["Content Writing", "Copywriting", "Video Editing"] },
        {
          title: "Social Media",
          blurb: "Planned calendars, ready-made creatives and day-to-day community replies.",
          icon: Share2,
          option: "Social media",
          items: ["Content Calendars", "Social Creatives", "Community Management"],
        },
      ],
    ],
  },
  {
    id: "ai",
    label: "AI Services",
    columns: [
      [{ title: "AI Assistants",
          blurb: "Chatbots that answer common questions and pass on enquiries worth following up.",
          icon: Bot, option: "AI solutions", items: ["Website Chatbots", "Lead Qualification"] }],
      [
        {
          title: "AI Automation",
          blurb: "Connected workflows that take repeat admin off your client's team.",
          icon: Workflow,
          option: "AI solutions",
          items: ["Workflow Automation", "CRM & Tool Integrations", "Custom AI Workflows"],
        },
      ],
    ],
  },
];
