import type { ServiceOption } from "@/lib/enquiry";

/** Shapes the website's components work with, after content has been read from the admin. */
export type Link = { label: string; href: string };
export type Picture = { src: string; alt: string; width: number; height: number };

export type MenuGroup = { title: string; href: string; blurb: string; icon: string; option: ServiceOption; items: Link[] };
export type Menu = { id: string; label: string; href?: string; columns: MenuGroup[][] };
export type CompanyScene = "about" | "partner" | "solutions" | "process" | "faqs" | "work";
export type CompanyGroup = { title: string; href: string; blurb: string; icon: string; scene: CompanyScene; items: Link[] };

export type Plan = { name: string; fit: string; price?: number; amount?: string; includes: string[] };
export type PriceSet = { per: string; plans: Plan[]; factors: string[]; note?: string };
export type Billing = { label: string; discount: number };

export type Question = { q: string; a: string; link?: Link };
export type FaqGroup = { id: string; category: string; questions: Question[] };

export type Post = {
  slug: string; title: string; description: string; seoTitle?: string; category: string; date: string;
  cover: "choose" | "brief" | "launch" | "platform"; image?: Picture; intro: string; related: Link[]; readingTime: string;
};
export type CaseStudy = {
  slug: string; title: string; summary: string; seoTitle?: string; description: string; services: string[]; client?: string;
  problem: string[]; work: string[]; outcome: string[]; image?: Picture;
};
export type TeamMember = { name: string; role: string; bio?: string; photo?: Picture; linkedin?: string };
export type Testimonial = { quote: string; name: string; role: string };
export type Partner = { name: string; logo: Picture };
