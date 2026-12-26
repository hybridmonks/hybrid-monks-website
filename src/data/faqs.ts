import { faqs as homeFaqs } from "./home";

type Group = { id: string; category: string; questions: { q: string; a: string; link?: { label: string; href: string } }[] };

/** Extra answers for the full FAQ page, added to the ones on the homepage. */
const extra: Record<string, Group["questions"]> = {
  "Working together": [
    { q: "What should I send you first?", a: "The client's goal, the deadline and anything already agreed. A rough brief is fine, and we will ask about the gaps.", link: { label: "How to write a brief", href: "/blog/how-to-write-a-brief-for-a-delivery-partner/" } },
    { q: "What do you need from my team during a project?", a: "One person who can answer questions and approve work. Delays usually come from waiting for content, access or feedback, so it helps to know early who provides each one." },
    { q: "Do you work directly with businesses?", a: "Our services are set up for agencies that manage their own clients. If you are a business looking for help, tell us what you need and we will say whether we are the right choice." },
  ],
  Services: [
    { q: "Can one project include several services?", a: "Yes. A new website might need design, development and SEO together. You still brief one partner, and the work is planned as one project.", link: { label: "See all services", href: "/services/" } },
    { q: "Can you take over a website or campaign someone else started?", a: "Usually, once we have looked at it. We review the current state first and tell you what can be kept, what needs fixing and what we would rebuild." },
    { q: "Which platforms do you build on?", a: "WordPress, Shopify, Webflow, Wix, Laravel, React and Next.js are the core ones. If your client uses something else, ask us before you quote." },
  ],
  "Pricing and timing": [
    { q: "What is the difference between a project, ongoing support and dedicated capacity?", a: "A project has a fixed scope and an end date. Ongoing support covers work that repeats every month. Dedicated capacity reserves time that you direct.", link: { label: "Compare the three", href: "/solutions/" } },
    { q: "What do you need to give me a quote?", a: "The service, what should be delivered, the deadline and any links or files that show what the client has today. If details are missing, we will reply with questions before a price.", link: { label: "Get a quote", href: "/get-a-quote/" } },
  ],
  Confidentiality: [
    { q: "Will you show our work in your portfolio?", a: "Only with your permission. If the project has to stay private, tell us at the start and we will include that in the terms." },
    { q: "Will you contact my client directly?", a: "Not unless you ask us to. We work through the person you choose, and agree how we are introduced before any joint call." },
  ],
};

export const faqGroups: Group[] = homeFaqs.map((g) => ({
  id: g.category.toLowerCase().replace(/\s+/g, "-"),
  category: g.category,
  questions: [...g.questions, ...(extra[g.category] ?? [])],
}));
