import { about as aboutInfo, principles, story } from "@/cms/seed/about";
import { agreements, goodFit, partnerSteps, poorFit, reasonsToPartner } from "@/cms/seed/partner";
import { signs, solutions as ways } from "@/cms/seed/solutions";
import { disciplines } from "@/cms/seed/team";
import { overview as servicesInfo, requests } from "@/cms/seed/services/overview";

export const about = {
  seo: { title: aboutInfo.title, description: aboutInfo.description },
  hero: {
    title: "Your clients see your agency.",
    titleLight: "We're the white-label team behind it.",
    intro: "Hybrid Monks is a white-label delivery partner for agencies. We design, build and market under your brand, so you can take on more work without hiring for every skill.",
  },
  story: { title: "Why Hybrid Monks exists", paragraphs: story },
  team: {
    title: "Meet the team behind your team",
    intro: "More than 50 people across six disciplines. You brief one partner, and the right specialists pick up the work.",
    disciplines,
  },
  principles: { title: "What you can hold us to", items: principles },
};

export const services = {
  seo: { title: servicesInfo.title, description: servicesInfo.description },
  hero: {
    title: "White-label digital marketing and web services",
    titleLight: "for agencies",
    intro: "Six services, one partner to brief. Use us for the one skill you are missing, or for a full project that needs several at once.",
  },
  list: { title: "Choose a white-label service to see what is included" },
  requests: {
    title: "Start with what your client said",
    intro: "Clients describe a problem, not a service. Here is where we would usually begin.",
    items: requests,
  },
};

export const solutions = {
  seo: {
    title: "White-Label Retainers & Dedicated Teams",
    description: "Compare three ways to work with a white-label partner: one-off projects, ongoing monthly support and dedicated capacity. See which fits your agency.",
  },
  hero: {
    title: "Three ways to work with",
    titleLight: "a white-label partner",
    intro: "Hand over one project, cover your monthly retainers or reserve a team's time. Start with whichever matches the work you have today.",
  },
  ways: ways.map(({ anchor, name, heading, fit, body, examples, scope, price, change, start }) => ({ anchor, name, heading, fit, body, examples, scope, price, change, start })),
  compare: { title: "Compare white-label pricing and scope", scope: "Scope", price: "How it is priced", change: "When plans change", start: "First step" },
  signs: { title: "Which one sounds like your agency?", items: signs },
};

export const partner = {
  seo: { title: "Become a White-Label Agency Partner", description: "Add a delivery team behind your agency. See how a white-label partnership with Hybrid Monks starts, what we agree first and who it suits." },
  hero: {
    title: "Put a white-label team",
    titleLight: "behind your agency",
    intro: "Partner with Hybrid Monks and offer more services under your own name. You win and manage the clients. We do the production work.",
  },
  reasons: { title: "What a white-label partnership gives you", items: reasonsToPartner },
  start: { title: "Start small, then decide", intro: "You don't have to commit to a volume of work to find out whether we suit each other.", steps: partnerSteps },
  agreements: { title: "What we settle before the first project", intro: "Most white-label problems come from things nobody discussed. We go through these with you first.", items: agreements },
  fit: { title: "Will we work well together?", goodTitle: "Probably, if", good: goodFit, poorTitle: "Probably not, if", poor: poorFit },
  form: {
    title: "Tell us about your agency",
    intro: "A few lines are enough to start. We will reply with questions or suggest a first project.",
    hints: ["The services you sell today", "The work you would like to hand over", "How many client projects you usually run"],
  },
};

export const quote = {
  seo: { title: "Get a White-Label Project Quote", description: "Request a quote for white-label web development, design, SEO, paid advertising, social media or AI work. Share the brief and price it for your client." },
  hero: { title: "Get a white-label quote", titleLight: "you can take to your client", intro: "Tell us what needs delivering. We quote your agency, and you decide what to charge." },
  next: {
    title: "What happens next",
    steps: [
      { title: "We read the brief", body: "If something important is missing, we reply with questions before giving a price." },
      { title: "You get a scope and a quote", body: "It sets out the deliverables, timeline and revisions, so you can check it against what your client expects." },
      { title: "You decide", body: "Add your margin and present it to your client. Work starts only once you approve the scope." },
    ],
  },
  factors: {
    title: "What affects a white-label quote",
    items: [
      { title: "What is being made", body: "A single landing page and a store with hundreds of products need very different amounts of work." },
      { title: "What already exists", body: "Finished designs, written copy and clean files shorten a project. Starting from nothing adds steps." },
      { title: "What it connects to", body: "Booking systems, payment tools and CRMs each need setting up and testing." },
      { title: "When it is needed", body: "A tight deadline can change how the work is planned. Tell us the real date, not a cautious one." },
    ],
  },
  faqs: { title: "Pricing and timing questions" },
};

export const contact = {
  seo: { title: "Contact Our White-Label Agency Team", description: "Get in touch with Hybrid Monks about a client project, a partnership or a general question about white-label delivery for agencies." },
  hero: { title: "Talk to us about", titleLight: "white-label support for your agency", intro: "Ask a question, check whether something is possible or tell us what is getting in the way. You don't need a finished brief." },
  routes: {
    title: "Know what you need already?",
    items: [
      { title: "Get a quote", body: "You have a project and need a price for your client.", href: "/get-a-quote/" },
      { title: "Become a partner", body: "You want a delivery team to go back to.", href: "/become-a-partner/" },
      { title: "Read the FAQs", body: "You want a quick answer on pricing, timing or privacy.", href: "/faqs/" },
    ],
  },
};

export const faqs = {
  seo: { title: "White-Label Agency FAQs", description: "How white-label delivery with Hybrid Monks works: client contact, services, pricing, timelines, revisions, confidentiality and ownership." },
  hero: { title: "White-label questions to ask", titleLight: "before you hand over client work", intro: "How we work with your agency, what it costs, how long it takes and what stays private." },
  form: {
    title: "Ask us something else",
    intro: "If your question isn't answered here, send it to us.",
    hints: ["What you are trying to decide", "Whether it relates to a live client project", "Anything you have already ruled out"],
  },
};

export const blog = {
  seo: { title: "White-Label Agency Blog and Guides", description: "Guides for agency owners and delivery leads on briefs, website launches, platform choice and working with white-label partners." },
  hero: { title: "White-label and delivery guides for agencies", intro: "Guides for agency owners and delivery leads on briefs, website launches, platform choice and working with white-label partners." },
};

export const caseStudies = {
  seo: { title: "White-Label Case Studies", description: "Selected white-label projects delivered by Hybrid Monks for agencies, published with permission." },
  hero: { title: "White-label work we can", titleLight: "talk about", intro: "Most white-label projects stay private. These are shared with the agency's permission." },
};
