import { servicePaths } from "@/lib/service-paths";
import type { ServicePageData } from "./types";

/* Services confirmed by the owner on 26 December 2026. */
export const social: ServicePageData = {
  option: "Social media",
  path: servicePaths["Social media"],
  name: "White-label social media marketing",
  crumb: "Social media marketing",
  title: "White-Label Social Media Marketing",
  description:
    "White-label social media marketing for agencies: content calendars, post design, captions, scheduling, community replies and reports, ready for your own brand.",
  h1: ["White-label social media marketing", "for agencies"],
  intro:
    "Keep every client's channels active without your team writing posts at the last minute. We plan, design and schedule the content, and you approve it before it goes out.",
  scope: {
    title: "Social media work we take off your list",
    lead: "Use us for the full monthly service, or only for the part that keeps slipping.",
    items: [
      {
        title: "Content planning and calendars",
        body: "A month of topics, formats and dates, tied to what your client sells and what their customers ask. Your client sees the whole plan before anything is designed.",
        tags: ["Channel strategy", "Monthly calendars", "Content themes", "Campaign ideas"],
      },
      {
        title: "Post design",
        body: "Static posts, carousels and stories in the client's brand, sized for each channel.",
        tags: ["Social creatives", "Carousels"],
      },
      {
        title: "Captions and copy",
        body: "Written in the client's tone, with one clear point and one next step per post.",
        tags: ["Captions", "Profile copy"],
      },
      {
        title: "Short-form video",
        body: "Scripts, edits, subtitles and covers, using footage your client can record on a phone.",
        tags: ["Reels", "Shorts"],
      },
      {
        title: "Publishing and community",
        body: "Scheduling, everyday replies and a monthly report, within limits that you set.",
        tags: ["Scheduling", "Replies", "Reports"],
      },
    ],
  },
  situations: {
    title: "When agencies pass social to us",
    items: [
      {
        title: "Posts are being written the night before",
        body: "Client channels get attention only after the bigger projects are done. A calendar approved in advance takes that weekly scramble away.",
      },
      {
        title: "Every client is starting to sound the same",
        body: "When one person writes for many brands, voices blend together. We keep separate notes on tone, topics and phrases to avoid for each client.",
      },
      {
        title: "Social is worth offering, but not worth a hire",
        body: "A few channels do not fill a designer, a writer and an editor. Bring in all three skills for the hours each account needs.",
      },
    ],
  },
  specialisms: { title: "Send us only the part you need", lead: "Planning, design and replies can each be handled on their own." },
  tools: {
    title: "Channels we create content for",
    lead: "Few clients need all of them. We suggest starting where their customers already spend time.",
    items: [
      { name: "LinkedIn", body: "Company and founder posts, document carousels and articles for B2B clients." },
      { name: "Instagram", body: "Posts, stories, carousels and reels for brands with something to show." },
      { name: "Facebook", body: "Local updates, events and community replies for service businesses." },
      { name: "TikTok", body: "Short videos with a quick opening, built around one idea." },
      { name: "YouTube", body: "Shorts, titles, descriptions and thumbnails that support longer videos." },
      { name: "Your scheduling tool", body: "Tell us what your team uses, and we will agree access and approvals." },
    ],
  },
  process: {
    title: "Who does what, from first call to monthly report",
    lead: "Nothing is published until you, or your client, have approved it.",
    steps: [
      { title: "Learn", you: "Share the brand files, audience, offers and any subjects to avoid.", us: "Review the channels and write a short tone and content guide." },
      { title: "Plan", you: "Check the calendar with your client.", us: "Suggest topics, formats and dates for the month." },
      { title: "Create", you: "Send photos, news and offers that only the client can supply.", us: "Design the posts, write the captions and edit the videos." },
      { title: "Approve", you: "Send comments as one list, then sign off.", us: "Make the agreed changes and schedule the approved posts." },
      { title: "Review", you: "Discuss the month with your client.", us: "Report what was published, how people responded and what to change." },
    ],
  },
  handover: {
    title: "What arrives each month",
    lead: "Everything is prepared so that you can forward it, present it or publish it yourself.",
    items: [
      { title: "The content calendar", body: "Dates, channels, topics and approval status in one place." },
      { title: "Finished posts", body: "Graphics, captions and videos, sized for each channel." },
      { title: "Editable files", body: "Source files or templates, where they are included in the scope." },
      { title: "A report for your brand", body: "Reach, engagement, clicks and what we suggest doing next." },
    ],
  },
  checks: {
    title: "Checked before a post goes out",
    items: [
      "Names, prices, dates and offers",
      "Spelling, tone and tagged accounts",
      "Logo, colours and fonts",
      "Cropping and text size on a phone",
      "Subtitles and cover images on videos",
      "Links, and the right channel and time",
    ],
  },
  related: [
    { option: "Design", body: "Create the brand guide and templates that keep every post consistent." },
    { option: "Paid advertising", body: "Put budget behind posts and offers that people already respond to." },
    { option: "SEO", body: "Turn one well-researched article into several weeks of social content." },
  ],
  faqs: {
    title: "Social media questions",
    intro: "What agencies usually ask before handing over a client's channels.",
    groups: [
      {
        category: "Content",
        questions: [
          { q: "What is white-label social media marketing?", a: "Your agency sells the service, we produce the content, and it reaches the client under your name. You can hand over the whole monthly process or only design, captions or video." },
          { q: "How do you match a client's tone of voice?", a: "We start with their website, past posts and your notes, then write a short guide with examples. Your comments on the first set of posts help us refine it." },
          { q: "Who supplies photos and video?", a: "Real photos and footage from the client usually make the strongest posts. We can suggest what to record and edit it, or use licensed stock and graphics when nothing suitable exists." },
          { q: "Do you use AI to make content?", a: "We agree this with you first, because clients have different views. Whatever tools are used, a person checks the facts, wording and images before you receive them." },
        ],
      },
      {
        category: "Approvals and replies",
        questions: [
          { q: "Can our client approve posts before they go live?", a: "Yes. You choose whether approval comes from your team, your client or both. Posts are scheduled only after that." },
          { q: "Will you answer comments and messages?", a: "We can, within agreed hours and rules. You decide which questions we may answer and which go back to you, such as complaints, prices and anything sensitive." },
          { q: "Do you need the client's passwords?", a: "Usually not. Most business channels and scheduling tools let you invite another user. We ask only for the access the work needs." },
        ],
      },
      {
        category: "Cost and results",
        questions: [
          { q: "How do you price social media work?", a: "The quote depends on the number of channels and posts, how much video is involved and whether replies are included. Your price to the client is your own decision." },
          { q: "Do you guarantee followers or engagement?", a: "No. Platforms control what people see, and we do not promise follower numbers. We report what happened and adjust the plan based on what people respond to." },
        ],
      },
    ],
  },
};
