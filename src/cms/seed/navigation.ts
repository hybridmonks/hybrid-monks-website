import { menus } from "./menu";
import { servicePaths } from "@/lib/service-paths";

const c = (column: string, icon: string, scene: "about" | "partner" | "solutions" | "process" | "faqs" | "work", title: string, href: string, blurb: string, items: [string, string][] = []) => ({
  column: column as "1", icon: icon as "Users", scene, title, href, blurb, items: items.map(([label, to]) => ({ label, href: to })),
});

export const navigation = (idOf: (label: string) => number | undefined) => ({
  services: menus.map((m) => ({
    label: m.label,
    href: m.id === "web" ? servicePaths["Web development"] : m.id === "ai" ? servicePaths["AI solutions"] : undefined,
    groups: m.columns.flatMap((groups, i) => groups.map((g) => ({
      title: g.title, column: String(i + 1) as "1", icon: g.icon as "Layers", blurb: g.blurb, service: g.option, page: idOf(g.title),
      items: (g.items ?? []).map((x) => idOf(x)!),
    }))),
  })),
  company: [
    c("1", "Users", "about", "About us", "/about/", "Your clients see your agency. Meet the specialist teams working behind it.", [["Meet the team", "/about/#team"], ["Why agencies choose us", "/#why"]]),
    c("1", "Handshake", "partner", "Become a partner", "/become-a-partner/", "Put a delivery team behind your agency, starting with one contained project.", [["How it starts", "/become-a-partner/#start"], ["What we agree first", "/become-a-partner/#agree"]]),
    c("2", "Layers", "solutions", "Ways to work", "/solutions/", "Hand over one project, cover your monthly retainers or reserve a team's time.", [["Project", "/solutions/#project"], ["Ongoing support", "/solutions/#ongoing"], ["Dedicated capacity", "/solutions/#dedicated"]]),
    c("2", "Route", "process", "How it works", "/#process", "Four steps, from sharing the brief to presenting finished work to your client."),
    c("3", "MessageCircleQuestion", "faqs", "FAQs", "/faqs/", "Straight answers to the questions agencies ask before handing over client work.", [["Working together", "/faqs/#working-together"], ["Services", "/faqs/#services"], ["Pricing and timing", "/faqs/#pricing-and-timing"], ["Confidentiality", "/faqs/#confidentiality"]]),
    c("3", "FolderCheck", "work", "Case studies", "/case-studies/", "Selected projects, shared with the agency's permission."),
  ],
  header: [{ label: "Blog", href: "/blog/" }, { label: "Contact", href: "/contact/" }],
  footer: [
    ["About us", "/about/"], ["Become a partner", "/become-a-partner/"], ["Ways to work", "/solutions/"], ["How it works", "/#process"], ["FAQs", "/faqs/"],
    ["Case studies", "/case-studies/"], ["Blog", "/blog/"], ["Get a quote", "/get-a-quote/"], ["Contact", "/contact/"],
  ].map(([label, href]) => ({ label, href })),
});

export const settings = {
  contact: {},
  enquiries: {
    title: "Tell us what your agency needs delivered",
    intro: "Share a live brief, a client request you are unsure about, or the service you would like to start offering.",
    hints: ["What the client is trying to achieve", "The platform or tools involved", "Any deadline you are working to"].map((text) => ({ text })),
  },
  footer: { intro: "White-label web, design, marketing and AI delivery for agencies.", closingLight: "Your delivery team. Your brand.", closingBold: "Our expertise." },
  billing: { quarterly: 0, yearly: 0 },
};
export const numberIcons = ["Users", "FolderCheck", "Globe", "Repeat"] as const;
