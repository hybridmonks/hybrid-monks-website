export const page = {
  path: "/services/white-label-web-development/",
  name: "White-label web development",
  title: "White-Label Web Development for Agencies",
  description:
    "White-label web development for agencies. WordPress, Shopify, Webflow and custom builds, tested and handed over for you to deliver under your own brand.",
};

/* Services confirmed by the owner on 26 December 2026. */
export const builds = [
  {
    title: "New websites and redesigns",
    body: "Complete sites built from your designs, your brief or an existing website. Your client gets an editor they can use without calling you.",
    items: ["New builds", "Redesigns", "Figma to website", "AI prototype to website"],
    topic: "New websites and redesigns",
  },
  {
    title: "Online stores",
    body: "Store setup, theme changes, product pages and moves between platforms.",
    items: ["Store setup", "Migrations"],
    topic: "Ecommerce Solutions",
  },
  {
    title: "Custom development",
    body: "Portals, web apps and integrations, for briefs a template or plugin cannot cover.",
    items: ["Web apps", "Integrations"],
    topic: "Custom Development",
  },
  {
    title: "Landing pages",
    body: "Single pages for campaigns, built to match the ad and connected to your client's forms.",
    items: ["Campaign pages", "Funnels"],
    topic: "Landing pages",
  },
  {
    title: "Care after launch",
    body: "Updates, fixes and small changes, so finished projects stop interrupting new ones.",
    items: ["Maintenance", "Hosting support"],
    topic: "Website Maintenance",
  },
];

/** `icon` is a file in public/brand/platforms/. Platforms without one show their initial. */
export const platforms = [
  { name: "WordPress", icon: "wordpress", body: "Custom themes and builder sites, including Elementor, Gutenberg, Oxygen and Beaver Builder." },
  { name: "WooCommerce", body: "Stores for clients who want to sell from the WordPress site they already have." },
  { name: "Shopify", icon: "shopify", body: "New stores, theme changes and moves from other ecommerce platforms." },
  { name: "Webflow", icon: "webflow", body: "Design-led marketing sites with content your client can edit visually." },
  { name: "Wix", icon: "wix", body: "Simple sites for smaller clients who plan to look after their own pages." },
  { name: "Duda", body: "Quick, repeatable builds for agencies that manage many small business sites." },
  { name: "Framer", icon: "framer", body: "Animated landing pages and launch sites that stay close to the design file." },
  { name: "HighLevel", body: "Funnels, pages and automations built inside your own HighLevel account." },
  { name: "BigCommerce", icon: "bigcommerce", body: "Larger catalogues that need more than a starter store can offer." },
  { name: "Laravel", icon: "laravel", body: "Customer portals, booking systems and other custom back ends." },
  { name: "React", icon: "react", body: "Interactive tools and interfaces, on their own or inside an existing site." },
  { name: "Next.js", icon: "nextdotjs", body: "Fast, search-friendly sites for clients who have outgrown a page builder." },
];

export const support = [
  { icon: "start", title: "Start with one project", body: "Send a landing page or a single build first. Move to regular work when it suits you." },
  { icon: "tools", title: "Your tools, your process", body: "Tell us where your team works. We agree the channels and access before starting." },
  { icon: "updates", title: "Updates without chasing", body: "We settle an update schedule in the scope, and warn you early if a date is at risk." },
  { icon: "dates", title: "Dates agreed up front", body: "You get a timeline before the build begins, so you can promise your client a real date." },
  { icon: "privacy", title: "Confidentiality in writing", body: "Terms are agreed before the first project, including an NDA if you need one." },
  { icon: "more", title: "More than development", body: "Add design, SEO, paid ads or AI work to the same project when your client asks." },
] as const;

export const reasons = [
  "Say yes to platforms your team does not cover",
  "Handle busy months without overtime",
  "Avoid hiring for work that comes and goes",
  "Keep your own team on strategy and clients",
  "Know your cost before you quote your client",
  "Put your name on every finished website",
  "Offer maintenance without staffing a help desk",
  "Get a second pair of eyes before every launch",
];

export const situations = [
  {
    title: "You have sold more than your team can build",
    body: "Pass us the overflow and keep your launch dates realistic, without rushing a hire.",
  },
  {
    title: "A client wants a platform you do not cover",
    body: "Say yes to the Shopify store or the custom portal, and keep the rest of the account with you.",
  },
  {
    title: "You sell strategy or design, not development",
    body: "Offer complete websites from now on. You lead the client and the creative, and we build it.",
  },
];

export const steps = [
  { title: "Brief", you: "Send the brief, designs or a link to the current site.", us: "Read it, ask questions and point out anything missing." },
  { title: "Scope", you: "Approve the scope and set your own price for the client.", us: "Confirm deliverables, timeline and rounds of revisions." },
  { title: "Build", you: "Keep your client updated, using the progress we share.", us: "Build on a private staging site that you can open at any time." },
  { title: "Review", you: "Collect feedback and send it as one list.", us: "Test the site and make the agreed revisions." },
  { title: "Launch", you: "Present the finished website as your own work.", us: "Put it live, or hand it over for your team to launch." },
];

export const handover = [
  { title: "The finished website", body: "On the hosting or platform account agreed in the scope." },
  { title: "Files and access", body: "Source files, logins and account ownership, as set out in our agreement." },
  { title: "A list of what is inside", body: "Themes, plugins, licences and integrations, so nothing is a surprise at renewal." },
  { title: "Editing notes", body: "Short instructions your client can follow, with no mention of us." },
];

export const checks = [
  "Phone, tablet and desktop layouts",
  "Current versions of the main browsers",
  "Every form, link and menu",
  "Page speed and image sizes",
  "Page titles, headings and alt text",
  "Redirects from old pages, when replacing a site",
];

export const faqs = [
  {
    category: "The build",
    questions: [
      {
        q: "What is white-label web development?",
        a: "Your agency sells a website, we build it, and you deliver it under your own name. You keep the client relationship and set the price. We work from your brief and stay behind the scenes.",
      },
      {
        q: "Can you build from our designs?",
        a: "Yes. Figma files are ideal. Include phone layouts, fonts, images and any hover or animation notes. If something is missing, we will ask before we start rather than guess.",
      },
      {
        q: "Can you take over a website someone else built?",
        a: "Usually, yes. We look at the existing site first, because its condition affects the time needed. Then we tell you whether we would repair it, extend it or suggest a rebuild.",
      },
      {
        q: "Which platform should my client use?",
        a: "It depends on who will edit the site, what it needs to do and the budget. Send us those three things and we will suggest an option, with the reasons, for you to take to your client.",
      },
    ],
  },
  {
    category: "Working with your agency",
    questions: [
      {
        q: "Will my client know another team built the site?",
        a: "The work is prepared under your brand, and we only contact your client if you ask us to. Confidentiality terms, including any NDA, are agreed before the project starts.",
      },
      {
        q: "Can we see the site while it is being built?",
        a: "Yes. We build on a private staging site and share the link with you, so you can check progress and decide when your client sees it.",
      },
      {
        q: "Who provides the text and images?",
        a: "You or your client, unless content is part of the scope. We can add writing, design or SEO if you need them. Late content is a common cause of delay, so we agree dates for it at the start.",
      },
    ],
  },
  {
    category: "Cost and timing",
    questions: [
      {
        q: "How do you price a website?",
        a: "We quote from the brief. The main factors are the number of page layouts, the platform, any custom features and whether content needs to be moved across. What you charge your client is up to you.",
      },
      {
        q: "How long does a website take?",
        a: "It depends on the size of the site and how quickly content and feedback arrive. We agree a timeline in the scope, before you commit to a date with your client.",
      },
      {
        q: "What happens after launch?",
        a: "You can close the project there, or keep us on for updates and fixes. Any support period after launch is written into the scope, so you know what is covered.",
      },
    ],
  },
];
