import { servicePaths } from "@/lib/service-paths";
import type { ServicePageData } from "./types";

/* Services confirmed by the owner on 26 December 2026. */
export const design: ServicePageData = {
  option: "Design",
  path: servicePaths.Design,
  name: "White-label web design",
  crumb: "Web design",
  title: "White-Label Web Design for Agencies",
  description:
    "White-label web design for agencies: wireframes, website and landing page design, prototypes and brand assets, ready to present as your own.",
  h1: ["White-label web design", "for agencies"],
  intro:
    "You bring the client and the creative direction. We turn it into wireframes, page designs and brand assets that you can present under your own name.",
  scope: {
    title: "Design work you can hand to us",
    lead: "Send a full website design or a single banner set. We work from your client's brand, or help you shape a new one.",
    items: [
      {
        title: "Website and landing page design",
        body: "Page designs for desktop and phone, planned around what the visitor needs to do. Built by us afterwards, or passed to your own developers.",
        tags: ["Website design", "Landing pages", "Redesigns", "Phone layouts"],
      },
      {
        title: "Wireframes and prototypes",
        body: "Agree structure and page flow with your client before anyone discusses colours.",
        tags: ["Wireframes", "Clickable prototypes"],
      },
      {
        title: "UI/UX for apps and portals",
        body: "Screens, states and components for dashboards, booking tools and web apps.",
        tags: ["Interface design", "Components"],
      },
      {
        title: "Brand identity",
        body: "Logos, colours, type and a short guide, for clients starting out or starting again.",
        tags: ["Logo design", "Brand guides"],
      },
      {
        title: "Graphics for campaigns",
        body: "Social posts, ad sets, presentations and brochures that match the website.",
        tags: ["Social creatives", "Ad graphics"],
      },
    ],
  },
  situations: {
    title: "When agencies need another designer",
    items: [
      {
        title: "Your designer is booked for weeks",
        body: "Client work keeps arriving while one person holds the whole queue. Pass us the projects that are waiting, and keep your lead designer on the accounts that need them most.",
      },
      {
        title: "Developers are designing as they build",
        body: "Without an agreed design, decisions get made in code and changed after the client sees them. Approved page designs settle those questions earlier, when changes are cheaper.",
      },
      {
        title: "You sell marketing, and clients ask for design",
        body: "A campaign often needs a better landing page or a refreshed brand. Offer both without building a creative department around occasional requests.",
      },
    ],
  },
  tools: {
    title: "Files your team can keep using",
    lead: "Tell us how your studio works and we will agree the file format before the design starts.",
    items: [
      { name: "Figma", body: "Page designs, components and prototypes in one organised file, with named layers and styles." },
      { name: "Adobe Creative Cloud", body: "Photoshop, Illustrator and InDesign files for brand, print and image-led work." },
      { name: "Export-ready assets", body: "Images, icons and graphics saved at the sizes your developers or channels need." },
    ],
  },
  process: {
    title: "Who does what, from brief to final files",
    lead: "You hold the client conversation. We prepare what you need for each one.",
    steps: [
      { title: "Brief", you: "Share the client's goals, brand files and a few examples, with notes on what they like.", us: "Review the material and ask about anything unclear." },
      { title: "Structure", you: "Check the page order with your client.", us: "Prepare wireframes that show content and flow, without styling." },
      { title: "Direction", you: "Choose the direction that suits the client.", us: "Design a key page first, so the style is agreed before the rest follows." },
      { title: "Design", you: "Collect feedback and send it as one list.", us: "Complete the remaining pages and make the agreed revisions." },
      { title: "Handover", you: "Present the finished design as your own work.", us: "Tidy the files, export the assets and answer questions from your developers." },
    ],
  },
  handover: {
    title: "What you receive",
    lead: "Designs are easier to build, and easier to defend, when the thinking comes with them.",
    items: [
      { title: "Organised source files", body: "Named pages, layers and styles, in the format agreed at the start." },
      { title: "Desktop and phone layouts", body: "Key pages are designed for both, so nobody has to guess how they adapt." },
      { title: "Reusable parts", body: "Buttons, forms, cards and headings that keep later pages consistent." },
      { title: "Notes for the build", body: "Spacing, hover states and font details, written for whoever develops the site." },
    ],
  },
  checks: {
    title: "Checked before you present it",
    items: [
      "Colours, type and logo use match the client's brand",
      "Text is readable, with enough colour contrast",
      "Phone layouts work with real content lengths",
      "Buttons, links and form states are all designed",
      "Spelling and placeholder text",
      "Font and image licences noted",
    ],
  },
  related: [
    { option: "Web development", body: "Have the approved design built by the same partner, with no second handover to manage." },
    { option: "Paid advertising", body: "Pair campaign landing pages with the ads that send people to them." },
    { option: "Social media", body: "Carry the client's brand into regular posts and channel graphics." },
  ],
  faqs: {
    title: "Web design questions",
    intro: "What agencies usually ask before sending us design work.",
    groups: [
      {
        category: "The design",
        questions: [
          { q: "What is white-label web design?", a: "Your agency sells the design work, we produce it, and you present it to the client under your own name. You lead the relationship and the creative direction, and we work from your brief." },
          { q: "Can you follow an existing brand guide?", a: "Yes. Send the guide, logo files, fonts and a few recent examples. If the guide does not cover something, such as form styles or phone layouts, we will suggest an approach for you to approve." },
          { q: "Can you design in our agency's style?", a: "Yes. Share past projects and tell us what you like about them. Starting with one key page lets you correct the style before the remaining pages are designed." },
          { q: "Do you design for phones as well as desktop?", a: "Yes. The scope lists which pages are designed at which sizes, so your developers know what they will receive." },
        ],
      },
      {
        category: "Feedback and files",
        questions: [
          { q: "How many revisions are included?", a: "The number of rounds is agreed in the scope. One combined list of feedback per round works best, with any conflicting comments settled before it reaches us." },
          { q: "Can our own developers build the design?", a: "Yes. We organise the file for handover and can answer their questions. If you would rather we built it, both parts can go into one scope." },
          { q: "Who owns the finished design?", a: "Ownership and source files are covered in the agreement before work starts. Fonts and stock images carry their own licences, so we list the ones that apply." },
        ],
      },
      {
        category: "Cost and timing",
        questions: [
          { q: "How do you price design work?", a: "We quote from the brief. The main factors are the number of different page layouts, whether a brand already exists and how many revision rounds you need. You set your own price for the client." },
          { q: "How long does a website design take?", a: "It depends on the number of layouts and how quickly feedback comes back. We agree a timeline with review dates before starting, so you can plan your client meetings around it." },
        ],
      },
    ],
  },
};
