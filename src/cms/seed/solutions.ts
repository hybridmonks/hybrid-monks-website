export type Solution = {
  anchor: string;
  name: string;
  /** Fuller name used as the section heading. */
  heading: string;
  fit: string;
  body: string;
  examples: string[];
  scope: string;
  price: string;
  change: string;
  start: string;
  /** Shape of the work over eight weeks, from 0 (none) to 3 (full). Illustration only. */
  rhythm: number[];
};

export const solutions: Solution[] = [
  {
    anchor: "project",
    name: "Project",
    heading: "White-label projects",
    fit: "You have one defined piece of work",
    body: "We agree what will be delivered, when, and how many revisions are included. When the work is handed over, the arrangement ends unless you want to plan the next one.",
    examples: ["A new website or redesign", "An SEO audit", "A campaign launch", "A brand or landing page design"],
    scope: "Fixed before work starts",
    price: "Quoted for the agreed scope",
    change: "Extra requests are quoted first",
    start: "Send a brief",
    rhythm: [1, 3, 3, 3, 2, 0, 0, 0],
  },
  {
    anchor: "ongoing",
    name: "Ongoing support",
    heading: "Ongoing support and white-label retainers",
    fit: "Your clients need work every month",
    body: "A recurring arrangement for services that never really finish. We agree the monthly work, a reporting schedule and how small requests are handled, so you can sell a retainer with a team ready to deliver it.",
    examples: ["Website maintenance", "Monthly SEO", "Paid campaign management", "Social content and community replies"],
    scope: "Agreed monthly, reviewed as needs change",
    price: "A recurring fee for the agreed work",
    change: "Priorities can move from month to month",
    start: "List the clients and tasks to cover",
    rhythm: [2, 2, 2, 2, 2, 2, 2, 2],
  },
  {
    anchor: "dedicated",
    name: "Dedicated capacity",
    heading: "Dedicated white-label capacity",
    fit: "Your pipeline is consistently full",
    body: "Reserved delivery time that your agency directs. You set the priorities, and the people working on your projects get to know your standards. Tell us the skills and hours you need, and we will confirm what is available.",
    examples: ["A steady flow of website builds", "Design support for an account team", "Development for a long product roadmap"],
    scope: "You set priorities within the reserved time",
    price: "Based on the skills and hours reserved",
    change: "You reorder the work as clients need it",
    start: "Tell us the skills and hours you need",
    rhythm: [3, 3, 3, 3, 3, 3, 3, 3],
  },
];

export const compare: { label: string; key: "scope" | "price" | "change" | "start" }[] = [
  { label: "Scope", key: "scope" },
  { label: "How it is priced", key: "price" },
  { label: "When plans change", key: "change" },
  { label: "First step", key: "start" },
];

export const signs: { says: string; anchor: string; why: string }[] = [
  { says: "A client wants a new site and our developers are booked", anchor: "project", why: "One outcome, one deadline. Agree the scope and hand it over." },
  { says: "We keep turning down monthly SEO work", anchor: "ongoing", why: "The work repeats, so it needs a plan and a reporting rhythm, not a new quote each month." },
  { says: "Every week we are looking for another freelancer", anchor: "dedicated", why: "The demand is constant. Reserved time saves briefing someone new each time." },
  { says: "We are not sure how much help we need", anchor: "project", why: "Start small. One project shows you how we work before you commit to more." },
];
