import { servicePaths } from "@/lib/service-paths";
import type { ServicePageData } from "./types";

/* Services confirmed by the owner on 26 December 2026. */
export const ppc: ServicePageData = {
  option: "Paid advertising",
  path: servicePaths["Paid advertising"],
  name: "White-label PPC management",
  crumb: "PPC",
  title: "White-Label PPC Management for Agencies",
  description:
    "White-label PPC management for agencies. Google, Meta, LinkedIn and YouTube campaigns set up, tracked and optimised for you to deliver under your own brand.",
  h1: ["White-label PPC management", "for agencies"],
  intro:
    "Offer paid advertising without a full media team. We set up, track and improve the campaigns, while you keep the client, the strategy and the budget decisions.",
  scope: {
    title: "Paid advertising your agency can offer",
    lead: "Hand over one platform, one account or the whole service. We can start fresh or take on campaigns that are already running.",
    items: [
      {
        title: "Campaign setup and management",
        body: "Account structure, keywords, audiences, bids and budgets, followed by regular work on what the data shows. Each change has a reason you can explain to your client.",
        tags: ["Search", "Performance Max", "Paid social", "Remarketing"],
      },
      {
        title: "Account audits",
        body: "A review of tracking, wasted spend and structure before you quote for the work.",
        tags: ["New accounts", "Second opinions"],
      },
      {
        title: "Conversion tracking",
        body: "Forms, calls and purchases recorded properly, so budgets follow real enquiries.",
        tags: ["GA4", "Tag Manager"],
      },
      {
        title: "Ad copy and creative",
        body: "Headlines, images and short videos made for each platform, with versions to test.",
        tags: ["Search ads", "Social ads"],
      },
      {
        title: "Landing page improvements",
        body: "Pages that repeat the ad's promise and make the next step easy to take.",
        tags: ["Page reviews", "New pages"],
      },
    ],
  },
  situations: {
    title: "When agencies hand over PPC",
    items: [
      {
        title: "A client wants ads and you do not run them",
        body: "Sending them elsewhere introduces another agency to your account. Offer the service yourself, with our team doing the daily work.",
      },
      {
        title: "Accounts are set up, then left alone",
        body: "Search terms drift, ads tire and budgets run out early. Regular attention is hard to give when your team is busy winning the next client.",
      },
      {
        title: "Nobody trusts the conversion numbers",
        body: "If forms are counted twice or calls are missed, every later decision is a guess. We check the tracking before we touch the bids.",
      },
    ],
  },
  specialisms: { title: "Choose an ad platform", lead: "See how we work on each one, and which clients it suits." },
  tools: {
    title: "Ad platforms we work with",
    lead: "The right one depends on the offer, the audience and the budget. We will tell you when a platform looks like a poor fit.",
    items: [
      { name: "Google Ads", body: "Search, Shopping, Display and Performance Max, for people already looking or comparing." },
      { name: "Meta Ads", body: "Facebook and Instagram campaigns for lead forms, online stores and local offers." },
      { name: "LinkedIn Ads", body: "Targeting by job, company and industry, for clients who sell to other businesses." },
      { name: "YouTube Ads", body: "Video campaigns to introduce a brand or bring previous visitors back." },
      { name: "ChatGPT Ads", body: "A newer format. We check availability and suitability for your client's market first." },
      { name: "GA4 and Tag Manager", body: "The measurement behind each campaign, set up and tested before launch." },
    ],
  },
  process: {
    title: "Who does what, from brief to monthly report",
    lead: "You decide the goal and the budget. We look after the account.",
    steps: [
      { title: "Goals", you: "Tell us the offer, the target area, the budget and what a good lead looks like.", us: "Point out gaps and say whether the budget suits the goal." },
      { title: "Tracking", you: "Arrange access to the ad account and website.", us: "Set up conversions and test each one." },
      { title: "Build", you: "Approve the ads, the targeting and the daily spend.", us: "Create the campaigns and keep them paused until you approve." },
      { title: "Optimise", you: "Pass on what the client says about lead quality.", us: "Review search terms, bids, ads and budgets on the agreed schedule." },
      { title: "Report", you: "Present the results and agree the next step with your client.", us: "Explain spend, leads and changes in a report ready for your brand." },
    ],
  },
  handover: {
    title: "What you get each month",
    lead: "Enough detail to answer your client's questions, without a spreadsheet they will never open.",
    items: [
      { title: "A clear report", body: "Spend, clicks, conversions and cost per conversion, with a short explanation." },
      { title: "A record of changes", body: "What was changed in the account, when and why." },
      { title: "Search term findings", body: "What people actually typed, and which searches we have blocked." },
      { title: "The next tests", body: "Ads, audiences or pages we suggest trying, for you to approve." },
    ],
  },
  checks: {
    title: "Checked before any money is spent",
    items: [
      "Conversions tested with real submissions",
      "Daily budgets and end dates",
      "Locations, languages and schedules",
      "Negative keywords and excluded placements",
      "Spelling, prices and claims in every ad",
      "Destination pages on phone and desktop",
    ],
  },
  related: [
    { option: "Design", body: "Get landing pages and ad graphics designed around the same message." },
    { option: "Web development", body: "Have campaign pages built, connected to forms and ready to track." },
    { option: "SEO", body: "Use the searches that bring enquiries to decide which pages to improve next." },
  ],
  faqs: {
    title: "PPC questions",
    intro: "What agencies usually ask before handing over an ad account.",
    groups: [
      {
        category: "Campaigns",
        questions: [
          { q: "What is white-label PPC?", a: "Your agency sells paid advertising and we run the campaigns behind the scenes. You agree the goals and budget with your client, and share the results under your own brand." },
          { q: "Can you take over existing campaigns?", a: "Yes. We review the account first, including tracking, structure and recent spend. Then we suggest what to keep, fix or pause, so a working campaign is not rebuilt for the sake of it." },
          { q: "Do you guarantee leads or a return on ad spend?", a: "No. Results depend on the offer, the competition, the website and the budget. We agree targets to work towards and report openly on how the account compares with them." },
          { q: "Is there a minimum ad budget?", a: "There is no single figure that suits every market. Click costs vary widely, so we look at the industry, area and goal, then tell you if the budget is likely to be too small to learn from." },
        ],
      },
      {
        category: "Accounts and access",
        questions: [
          { q: "Who owns the ad account?", a: "We recommend that your client or your agency owns it, and gives us access as a manager. That way the history and data stay with you if our work together ends." },
          { q: "Who pays for the ads?", a: "Ad spend is separate from our fee. We recommend that the platform bills your client or your agency directly, so everyone can see what was spent." },
          { q: "Will you speak to our client?", a: "Only if you ask us to. We normally work through your chosen contact, and can prepare notes for your client calls." },
        ],
      },
      {
        category: "Cost and timing",
        questions: [
          { q: "How do you price PPC management?", a: "The fee depends on the number of platforms and campaigns, the level of spend and how much creative or landing page work is needed. Setup and monthly management are listed separately in the quote." },
          { q: "How soon can a campaign start?", a: "It depends on account access, tracking and approvals, which are the usual causes of delay. Platforms also review new ads before showing them. We give you a launch plan with dates once we have seen the account." },
        ],
      },
    ],
  },
};
