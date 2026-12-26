import { servicePaths } from "@/lib/service-paths";
import type { ServicePageData } from "./types";

/* Services confirmed by the owner on 26 December 2026. */
export const ai: ServicePageData = {
  option: "AI solutions",
  path: servicePaths["AI solutions"],
  name: "White-label AI solutions",
  crumb: "AI solutions",
  title: "White-Label AI Solutions for Agencies",
  description:
    "White-label AI solutions for agencies: website chatbots, lead qualification, workflow automation and CRM integrations, built and tested for you to resell.",
  h1: ["White-label AI solutions", "for agencies"],
  intro:
    "Your clients are asking what AI can do for them. We help you answer with chatbots and automations that do a specific job, built and tested for you to deliver.",
  scope: {
    title: "AI projects your agency can sell",
    lead: "We start with a repeated task and a clear outcome. If a simple automation would do the job without AI, we will say so.",
    items: [
      {
        title: "Workflow automation",
        body: "Connect the tools your client already uses, so that information moves without copying and pasting. AI is added only where something needs to be read, sorted or drafted.",
        tags: ["Enquiry handling", "Document sorting", "Draft replies", "Internal alerts"],
      },
      {
        title: "Website chatbots",
        body: "Assistants that answer from approved content and pass a visitor to a person when needed.",
        tags: ["Common questions", "Handover"],
      },
      {
        title: "Lead qualification",
        body: "Ask the right questions, sort the enquiry and send it to the right person.",
        tags: ["Lead forms", "Routing"],
      },
      {
        title: "CRM and tool integrations",
        body: "Keep forms, calendars, inboxes and customer records in step with each other.",
        tags: ["CRM updates", "API connections"],
      },
      {
        title: "Custom AI workflows",
        body: "For a process no ready-made tool fits, scoped with a small trial first.",
        tags: ["Internal tools", "Trials"],
      },
    ],
  },
  situations: {
    title: "When agencies bring us an AI request",
    items: [
      {
        title: "A client says \"we need AI\" and little else",
        body: "We help you turn that into a useful brief: which task, how often it happens, who does it now and what a mistake would cost.",
      },
      {
        title: "Good leads wait too long for a reply",
        body: "Your campaigns bring in enquiries, then the client answers two days later. Sorting and routing them sooner protects the work you have already done.",
      },
      {
        title: "Your team can suggest it, but not build it",
        body: "Integrations, prompts, testing and error handling take specialist time. Keep the advice and the account, and pass the build to us.",
      },
    ],
  },
  specialisms: { title: "Assistants and automations in detail", lead: "See an example request for each one, and how we would approach it." },
  tools: {
    title: "Built around tools your client has",
    lead: "We choose the simplest set that does the job. Running costs and account ownership are agreed before the build.",
    items: [
      { name: "AI models", body: "Models from providers such as OpenAI, Anthropic and Google, chosen for the task, cost and data needs." },
      { name: "Automation platforms", body: "Zapier, Make and n8n for workflows your client can see, pause and understand." },
      { name: "CRMs", body: "HighLevel, HubSpot and similar systems, where their plan and API allow the connection." },
      { name: "Websites", body: "Chat and forms added to WordPress, Shopify, Webflow or a custom site." },
      { name: "Everyday apps", body: "Email, calendars, spreadsheets, Slack and Microsoft Teams." },
      { name: "Custom code", body: "Used when an off-the-shelf connection is missing or does not fit." },
    ],
  },
  process: {
    title: "Who does what, from idea to launch",
    lead: "Small first version, real examples, then a wider launch.",
    steps: [
      { title: "Find the task", you: "Describe the job, who does it and where it slows down.", us: "Check whether AI, a simple automation or neither is the right answer." },
      { title: "Scope", you: "Approve the rules, limits and running costs with your client.", us: "Map each step, the data it uses and where a person takes over." },
      { title: "Build", you: "Supply approved content and real examples, with private details removed.", us: "Build a first version in a test environment." },
      { title: "Test", you: "Try it as a customer would, and tell us what feels wrong.", us: "Test normal, unusual and failed cases, then adjust." },
      { title: "Launch", you: "Introduce it to your client as your own service.", us: "Put it live, hand over the guide and review early conversations if agreed." },
    ],
  },
  handover: {
    title: "What you hand to your client",
    lead: "An automation nobody understands becomes a problem later. Each one comes with what is needed to run it.",
    items: [
      { title: "The working system", body: "Set up in accounts your client or agency controls, as agreed in the scope." },
      { title: "A map of the workflow", body: "What starts it, what each step does and where the data goes." },
      { title: "A plain guide", body: "How to update answers, pause the system and spot a problem." },
      { title: "A list of running costs", body: "The subscriptions and usage charges your client should expect to pay." },
    ],
  },
  checks: {
    title: "Checked before customers use it",
    items: [
      "Answers match the approved content",
      "It says so when it does not know",
      "A person can take over",
      "Failed steps raise an alert",
      "Only the necessary data is collected",
      "Usage limits are in place to control cost",
    ],
  },
  related: [
    { option: "Web development", body: "Add a chatbot or a smarter form while the website is being built." },
    { option: "Paid advertising", body: "Sort campaign leads as they arrive, so the client can call the best ones first." },
    { option: "Social media", body: "Send enquiries from social channels to the same place as website leads." },
  ],
  faqs: {
    title: "AI questions",
    intro: "What agencies usually ask before offering AI to a client.",
    groups: [
      {
        category: "What it can do",
        questions: [
          { q: "What are white-label AI solutions?", a: "Your agency sells a chatbot, automation or integration, and we build it behind the scenes. You lead the client and deliver the finished system under your own brand." },
          { q: "Can an AI chatbot give a wrong answer?", a: "Yes. The risk can be reduced but not removed. We limit the bot to approved content, test difficult questions, tell it when to stop and give visitors a way to reach a person." },
          { q: "What makes a good first project?", a: "A task that happens often, follows clear rules and is easy to check. Sorting website enquiries or drafting replies for approval are sensible examples. Avoid starting with decisions where an error could cause harm." },
          { q: "Will it replace our client's staff?", a: "That is not how we plan it. The aim is to remove repeated admin, and to keep people responsible for decisions, exceptions and customer relationships." },
        ],
      },
      {
        category: "Data and ownership",
        questions: [
          { q: "How is client data handled?", a: "We agree what data is needed, where it is processed and how long it is kept before building. Your client should also check the terms of each provider and any privacy rules that apply to them." },
          { q: "Who owns the accounts?", a: "We recommend that AI, automation and CRM accounts belong to your client or your agency. Access can then be removed easily, and usage charges go to the right place." },
          { q: "Can the chatbot carry our client's branding?", a: "Yes, including its name, colours and tone. We also suggest making it clear to visitors that they are talking to an automated assistant." },
        ],
      },
      {
        category: "Cost and support",
        questions: [
          { q: "What does an AI project cost?", a: "The build depends on the number of steps, tools and exceptions. AI usage and software subscriptions are extra and usually billed by the provider, so we estimate them separately in the scope." },
          { q: "What happens after launch?", a: "Tools change and new questions appear, so these systems need looking after. You can add ongoing support for monitoring, updates and small improvements, or take it over using the guide." },
        ],
      },
    ],
  },
};
