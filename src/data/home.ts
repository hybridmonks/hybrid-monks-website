import type { ServiceOption } from "@/lib/enquiry";
import { servicePaths } from "@/lib/service-paths";

export type Service = {
  option: ServiceOption;
  title: string;
  summary: string;
  items: string[];
  href: string;
};

export const services: Service[] = [
  {
    option: "Web development",
    title: "White-label web development",
    summary: "New builds, redesigns, landing pages and online stores, plus the fixes and updates that follow launch.",
    items: ["Custom websites", "Ecommerce", "Landing pages", "Redesigns", "Maintenance"],
    href: servicePaths["Web development"],
  },
  {
    option: "Design",
    title: "White-label design",
    summary: "Interfaces, page designs and brand assets prepared in your client's style, ready for you to present.",
    items: ["UI/UX", "Wireframes", "Prototypes", "Social creatives", "Brand identity"],
    href: servicePaths["Design"],
  },
  {
    option: "SEO",
    title: "White-label SEO",
    summary: "Audits, technical fixes, on-page work, local SEO and content planning.",
    items: ["Technical SEO", "Local SEO", "Content"],
    href: servicePaths["SEO"],
  },
  {
    option: "Paid advertising",
    title: "White-label paid advertising",
    summary: "Google and Meta campaigns, from conversion tracking to landing-page improvements.",
    items: ["Google Ads", "Meta Ads", "Tracking"],
    href: servicePaths["Paid advertising"],
  },
  {
    option: "Social media",
    title: "White-label social media",
    summary: "Content calendars, creative, copy, channel management and reporting.",
    items: ["Calendars", "Creative", "Reporting"],
    href: servicePaths["Social media"],
  },
  {
    option: "AI solutions",
    title: "White-label AI solutions",
    summary: "Chatbots, lead qualification and workflow automation connected to everyday tools.",
    items: ["Chatbots", "Automation", "Integrations"],
    href: servicePaths["AI solutions"],
  },
];

export const split = {
  you: [
    "The client relationship",
    "Your pricing and margin",
    "Strategy and direction",
    "Final approval on everything",
  ],
  us: [
    "Design, build and campaign work",
    "Specialists across six disciplines",
    "Checks before each hand-off",
    "Revisions within the agreed scope",
  ],
};

/* Company figures supplied by the owner on 24 December 2026. Keep them current. */
export const trackRecord = [
  { value: 50, suffix: "+", label: "Team members" },
  { value: 100, suffix: "+", label: "Projects completed" },
  { value: 10, suffix: "+", label: "Agencies worldwide" },
  { value: 99, suffix: "%", label: "Retention" },
] as const;

export const facts = [
  { value: 6, label: "Disciplines you can add" },
  { value: 7, label: "Core platforms we build on" },
  { value: 3, label: "Ways to work together" },
  { value: 1, label: "Partner to brief" },
];

export const reasons = [
  {
    icon: "briefs",
    title: "Say yes to more briefs",
    body: "Take on work outside your core skill set without turning a client away.",
  },
  {
    icon: "costs",
    title: "Keep costs tied to work",
    body: "Bring in support when the projects are there, not a full payroll all year.",
  },
  {
    icon: "partner",
    title: "Brief one partner",
    body: "Development, design and marketing together, with fewer freelancers to coordinate.",
  },
  {
    icon: "brand",
    title: "Your brand at the front",
    body: "Work is prepared for delivery under your name, and you stay the point of contact.",
  },
  {
    icon: "scope",
    title: "Scope agreed first",
    body: "Deliverables, timeline and revisions are settled before any work begins.",
  },
  {
    icon: "privacy",
    title: "Confidentiality discussed early",
    body: "We agree confidentiality terms with you at the start, including any NDA you need.",
  },
] as const;

export const platforms = [
  { name: "WordPress", use: "Content-led sites your client's team can edit" },
  { name: "Shopify", use: "Online stores, themes and storefront changes" },
  { name: "Webflow", use: "Design-led marketing sites with visual editing" },
  { name: "Wix", use: "Straightforward sites for smaller businesses" },
  { name: "Laravel", use: "Custom web applications, portals and back ends" },
  { name: "React", use: "Interactive interfaces and product front ends" },
  { name: "Next.js", use: "Fast, search-friendly sites and web apps" },
];

export const steps = [
  {
    title: "Share the brief",
    body: "Tell us what your client needs, the deadline you are working to and the tools your team already uses.",
  },
  {
    title: "Agree the scope",
    body: "We confirm deliverables, timeline, revisions and how we will communicate before any work begins.",
  },
  {
    title: "We build and check",
    body: "The work is produced to your brief, then reviewed against the agreed scope before it reaches you.",
  },
  {
    title: "You present it",
    body: "You receive the finished work to review, approve and deliver to your client under your own brand.",
  },
];

export const engagements = [
  {
    title: "Project",
    fit: "You have a defined piece of work",
    body: "A fixed scope with agreed deliverables and dates. Suited to a website, a redesign, an audit or a campaign launch.",
  },
  {
    title: "Ongoing support",
    fit: "Your clients need regular work",
    body: "A recurring arrangement for maintenance, SEO, paid campaigns, social content and the smaller requests between projects.",
  },
  {
    title: "Dedicated capacity",
    fit: "Your pipeline is consistently full",
    body: "Reserved delivery time for your agency. Tell us the skills and hours you need, and we will confirm what is available.",
  },
];

export const quality = [
  {
    title: "Websites",
    checks: ["Layouts across phone, tablet and desktop", "Links, forms and navigation", "Page speed and image sizes", "Page titles, headings and alt text"],
  },
  {
    title: "Design",
    checks: ["Consistency with the client's brand", "Spacing, type and colour contrast", "Mobile and desktop versions", "Organised files for hand-off"],
  },
  {
    title: "Marketing",
    checks: ["Conversion tracking before launch", "Copy, spelling and destination links", "Targeting and budget settings", "Reports ready for your branding"],
  },
];

export const faqs = [
  {
    category: "Working together",
    questions: [
      {
        q: "What does a white-label digital partner do?",
        a: "A white-label partner completes work that your agency sells under its own name. You manage the client and present the results. Hybrid Monks handles the production, such as building the website, running the SEO work or managing the campaign.",
      },
      {
        q: "Who speaks to my client?",
        a: "You do. Your team manages the relationship, and we work through the contact you choose. If you would like us to join a call, we agree beforehand how we will be introduced.",
      },
      {
        q: "Can you work in our project management tools?",
        a: "Tell us which tools your team uses when you get in touch. We will agree the channels, access and update schedule as part of the scope.",
      },
    ],
  },
  {
    category: "Services",
    questions: [
      {
        q: "Which services can I resell?",
        a: "Web development, design, SEO, paid advertising, social media and AI solutions. You can start with one service and add others as your clients need them.",
      },
      {
        q: "Can we start with one small project?",
        a: "Yes. A contained piece of work, such as a landing page or an audit, is a sensible way to see how we work together before planning anything larger.",
      },
      {
        q: "Do you guarantee SEO rankings or ad results?",
        a: "No. Search engines and ad auctions are outside any agency's control. We agree the work to be done, how it will be measured and what will be reported.",
      },
    ],
  },
  {
    category: "Pricing and timing",
    questions: [
      {
        q: "How is pricing worked out?",
        a: "Pricing depends on the scope, the skills involved and whether the work is a one-off project or ongoing. Send us a brief and we will reply with questions or a quote. What you charge your client is up to you.",
      },
      {
        q: "How long does a project take?",
        a: "It depends on the size of the work and how quickly content and feedback arrive. We agree a timeline with you before starting so that you can set the right expectations with your client.",
      },
      {
        q: "How are revisions handled?",
        a: "The number of revision rounds is agreed in the scope. Sending feedback as one combined list keeps things quick. If a request goes beyond the scope, we will tell you before doing the extra work.",
      },
    ],
  },
  {
    category: "Confidentiality",
    questions: [
      {
        q: "Will my clients know you are involved?",
        a: "The work is prepared for delivery under your brand, and you stay the client's point of contact. Confidentiality terms, including whether an NDA is needed, are agreed with you before a project starts.",
      },
      {
        q: "Who owns the finished work?",
        a: "Ownership, source files and account access are covered in the agreement before work starts, so you know exactly what will be handed over and when.",
      },
      {
        q: "How should we share client logins?",
        a: "Create a separate user account for us with only the access the work needs, and avoid sending passwords by email. You can remove the account when the project ends.",
      },
    ],
  },
];
