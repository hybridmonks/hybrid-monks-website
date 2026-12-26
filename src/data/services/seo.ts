import { servicePaths } from "@/lib/service-paths";
import type { ServicePageData } from "./types";

/* Services confirmed by the owner on 26 December 2026. */
export const seo: ServicePageData = {
  option: "SEO",
  path: servicePaths.SEO,
  name: "White-label SEO",
  crumb: "SEO",
  title: "White-Label SEO Services for Agencies",
  description:
    "White-label SEO for agencies: audits, technical fixes, on-page work, local and ecommerce SEO, content and reporting for you to resell under your brand.",
  h1: ["White-label SEO", "for agencies"],
  intro:
    "Sell SEO without hiring for every part of it. We do the audits, fixes, content and reports, and you stay the person your client talks to.",
  scope: {
    title: "SEO work your agency can resell",
    lead: "Start with an audit, or give us the monthly work on one account. You choose what your client sees.",
    items: [
      {
        title: "Audits and technical SEO",
        body: "We find what stops pages being crawled, indexed or loaded quickly, then rank the fixes by importance. We can make the changes or write them up for your developers.",
        tags: ["Site audits", "Indexing", "Page speed", "Structured data"],
      },
      {
        title: "Keywords and on-page SEO",
        body: "Match each page to a real search, then improve its title, headings, copy and links.",
        tags: ["Keyword research", "Page updates"],
      },
      {
        title: "Local and ecommerce SEO",
        body: "Business Profiles and location pages for local firms. Category and product pages for stores.",
        tags: ["Local SEO", "Ecommerce SEO"],
      },
      {
        title: "Content services",
        body: "Articles, web copy and edited video, planned around the questions customers search for.",
        tags: ["Content writing", "Copywriting", "Video editing"],
      },
      {
        title: "AI search and link building",
        body: "Clear, well-sourced pages that AI answers can cite, and outreach to relevant websites.",
        tags: ["AI SEO / GEO", "Link outreach"],
      },
    ],
  },
  situations: {
    title: "When agencies add SEO support",
    items: [
      {
        title: "Clients ask for SEO after the website launches",
        body: "You built the site, so they come to you first. Say yes, keep the account, and let us handle the monthly work.",
      },
      {
        title: "One SEO person is covering every account",
        body: "Audits, writing, fixes and reports are different jobs. We take on the parts that are falling behind, so your specialist can concentrate on strategy.",
      },
      {
        title: "Reports go out, but little gets done",
        body: "Clients leave when each month looks the same. A list of completed work, and what comes next, gives you something useful to discuss.",
      },
    ],
  },
  specialisms: { title: "SEO and content, one part at a time", lead: "Need a single specialism? Each page explains the work, when it suits a client and what we need from you." },
  tools: {
    title: "Where the data comes from",
    lead: "Recommendations start with your client's own data wherever it is available. We ask for limited access, not shared passwords.",
    items: [
      { name: "Google Search Console", body: "The searches a site appears for, the pages people click and any indexing problems." },
      { name: "Google Analytics 4", body: "What visitors from search do next, including enquiries and sales if tracking is set up." },
      { name: "Google Business Profile", body: "Business details, categories, services and photos for clients who serve a local area." },
      { name: "Crawling tools", body: "A full look at titles, links, redirects, status codes and duplicate pages." },
      { name: "Keyword tools", body: "Estimated demand and competing pages, used as a guide and not as a forecast." },
      { name: "The client's website", body: "WordPress, Shopify, Webflow and other platforms, where access has been agreed." },
    ],
  },
  process: {
    title: "Who does what on an SEO account",
    lead: "You know the client's business. We bring the hands and the checklist.",
    steps: [
      { title: "Access", you: "Tell us what the client sells, where, and which enquiries matter most.", us: "Review the site, the search data and any past SEO work." },
      { title: "Audit", you: "Share the findings with your client in your own format.", us: "List the problems in order, with a plain reason for each." },
      { title: "Plan", you: "Approve the priorities and set the monthly budget.", us: "Turn them into a work plan with pages, fixes and owners." },
      { title: "Deliver", you: "Approve content and any change the client should know about.", us: "Complete the agreed work and record what was changed." },
      { title: "Report", you: "Walk your client through the results.", us: "Prepare an unbranded or agency-branded report, with next steps." },
    ],
  },
  handover: {
    title: "What you can show your client",
    lead: "SEO is hard to sell when the work is invisible. Each month should leave you with something to point at.",
    items: [
      { title: "A list of completed work", body: "Pages changed, problems fixed and content published, with links." },
      { title: "A report in your branding", body: "Search clicks, visibility and enquiries where tracked, explained in plain language." },
      { title: "The keyword map", body: "Which page targets which search, so nobody creates two pages for the same job." },
      { title: "Next month's priorities", body: "What we suggest doing next and why, ready for your client call." },
    ],
  },
  checks: {
    title: "Checked before anything goes live",
    items: [
      "Every page has its own title and purpose",
      "Copy is accurate, readable and approved",
      "Links and redirects lead to the right place",
      "Important pages can be crawled and indexed",
      "Structured data matches what is on the page",
      "Changes are recorded, with the date",
    ],
  },
  related: [
    { option: "Web development", body: "Fix slow templates, build new landing pages or move a site without losing its redirects." },
    { option: "Paid advertising", body: "Cover important searches with ads while the organic work develops." },
    { option: "AI solutions", body: "Answer and sort the enquiries that search visitors send." },
  ],
  faqs: {
    title: "SEO questions",
    intro: "What agencies usually ask before reselling SEO.",
    groups: [
      {
        category: "The service",
        questions: [
          { q: "What is white-label SEO?", a: "Your agency sells SEO to its client and we carry out the work behind the scenes. You set the price, lead the calls and share the reports under your own brand." },
          { q: "Do you guarantee rankings?", a: "No. Search engines decide where pages appear, and no agency controls that. We agree the work, how progress will be measured and what will be reported, so you can set fair expectations with your client." },
          { q: "What does AI SEO or GEO mean?", a: "It means making a client's pages easier for AI search tools to understand and cite. In practice, that is mostly clear answers, accurate facts, good page structure and a site that can be crawled. A mention in an AI answer cannot be guaranteed." },
          { q: "How do you approach link building?", a: "We look for relevant websites where a link makes sense to the reader. We agree the approach and the types of site with you first, and you can leave link building out of the scope altogether." },
        ],
      },
      {
        category: "Working with your agency",
        questions: [
          { q: "Can reports carry our logo?", a: "Yes. Send your logo and preferred format, or ask for an unbranded version to add to your own template." },
          { q: "What access do you need?", a: "Usually Search Console, Analytics and the website. For local clients, add the Business Profile. Invite us as a separate user with only the access needed, so you can remove it at any time." },
          { q: "Can you work with a client's existing SEO plan?", a: "Yes. Send the plan and any recent reports. We will tell you what we would keep, change or do first, then follow the version you approve." },
        ],
      },
      {
        category: "Cost and timing",
        questions: [
          { q: "How long does SEO take?", a: "It varies with the site's history, the competition and how quickly changes are made. Technical fixes can be noticed within weeks, while competitive searches often take many months. Be careful with anyone who gives your client a fixed date." },
          { q: "How do you price white-label SEO?", a: "Audits are quoted as a project. Monthly work depends on the size of the site, the amount of content and the number of locations or products. What you charge your client is up to you." },
          { q: "Can we start with an audit?", a: "Yes. An audit gives your client a clear list of priorities, and gives you a sound basis for quoting the monthly work." },
        ],
      },
    ],
  },
};
