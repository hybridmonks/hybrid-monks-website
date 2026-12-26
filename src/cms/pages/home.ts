import { engagements, facts, platforms, quality, reasons, services, split, steps } from "@/cms/seed/home";

export const home = {
  seo: {
    title: "White-Label Digital Agency Partner | Hybrid Monks",
    description: "White-label web development, design, SEO, paid advertising, social media and AI solutions for agencies. Deliver more under your own brand with Hybrid Monks.",
  },
  hero: {
    titleLight: "Your White-Label Digital Team,",
    title: "Ready to Scale.",
    intro: "From websites and design to SEO, paid advertising and AI solutions, Hybrid Monks helps agencies deliver more under their own brand, without the overhead of building every capability in-house.",
    primaryButton: "Discuss Your Project",
    secondaryButton: "Explore Our Services",
  },
  partners: { title: "Agencies we have worked with" },
  facts: {
    title: "Your delivery team. Your brand.",
    titleHighlight: "Our expertise.",
    intro: "Scale your agency's delivery capacity without building every capability in-house.",
    items: facts,
  },
  services: {
    title: "White-label services to sell.",
    titleSecondLine: "No new departments to build.",
    intro: "Add one discipline or all six. Each is delivered to your agency, for you to present as your own.",
    items: services.map(({ option, title, summary, items }) => ({ option, title, summary, items })),
  },
  split: {
    title: "You keep the client.",
    titleSecondLine: "We take on the workload.",
    intro: "White-label work only helps if everyone knows who does what. This is how we divide it.",
    youTitle: "Stays with your agency",
    you: split.you,
    usTitle: "Handled by Hybrid Monks",
    us: split.us,
  },
  why: {
    title: "Room to grow, without the growing pains",
    intro: "Extra hands when you need them, set up so your agency stays in charge.",
    items: reasons,
  },
  quality: {
    title: "Checked before it reaches you",
    intro: "Your name goes on the work, so it needs to be right. We review each delivery against the agreed scope, and tell you early if something could affect the timeline.",
    items: quality,
  },
  process: {
    title: "Hand over the brief.",
    titleSecondLine: "Hand back finished work.",
    intro: "Four steps from your first message to your client's approval.",
    items: steps,
  },
  engagement: {
    title: "Start with one project,",
    titleSecondLine: "or plan for the long term",
    items: engagements,
  },
  platforms: {
    title: "White-label development on the platforms your clients use",
    intro: "Already have a platform in mind? Include it in your brief. If not, we can help you compare options against the client's budget, content and team.",
    items: platforms,
  },
  blog: { title: "White-label and delivery guides for agencies", intro: "Practical guides on delivery, briefs, launches and choosing the right platform." },
  faqs: {
    title: "White-label partnership questions",
    intro: "Straight answers on how the work, the pricing and the confidentiality are handled.",
  },
};
