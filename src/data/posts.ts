export type PostSection = { heading: string; paragraphs?: string[]; list?: string[] };
export type Post = {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  cover: "choose" | "brief" | "launch" | "platform";
  intro: string;
  sections: PostSection[];
  /** Pages on this site that help with the topic. */
  related: { label: string; href: string }[];
};

/* Newest or most important first: the first post is featured on the homepage. Owner to review before launch. */
export const posts: Post[] = [
  {
    slug: "white-label-partner-freelancer-or-in-house",
    title: "White-label partner, freelancer or in-house hire: how to choose",
    description:
      "A practical way to decide who should deliver a piece of client work, based on how often you need the skill, how much you can manage and who covers absences.",
    category: "Agency operations",
    date: "2026-12-21",
    cover: "choose",
    related: [
      { label: "Ways to work with a white-label partner", href: "/solutions/" },
      { label: "Become a white-label agency partner", href: "/become-a-partner/" },
      { label: "All white-label services", href: "/services/" },
    ],
    intro:
      "Every agency reaches the point where the work sold is more than the team can deliver. There are three usual answers: hire someone, find a freelancer or bring in a white-label partner. Each is right for some situations and expensive in others.",
    sections: [
      {
        heading: "Start with how often you need the skill",
        paragraphs: [
          "If you need a skill every week and expect that to continue, hiring usually makes sense. The person learns your clients, your standards and your way of working, and that knowledge stays with you.",
          "If the need comes and goes, a salary becomes hard to justify. Look at the last six months of projects and count the weeks in which the skill was actually used. That number is more reliable than a feeling that the team is busy.",
        ],
      },
      {
        heading: "When a freelancer is the better fit",
        paragraphs: [
          "Freelancers suit contained work with a clear end: an illustration set, a single landing page or a specialist review. You deal directly with the person doing the job, and good ones are quick to start.",
          "The limits are availability and range. One person can be ill, on holiday or booked by someone else, and a project that needs design, development and SEO means managing several people.",
        ],
      },
      {
        heading: "When a white-label partner is the better fit",
        paragraphs: [
          "A partner is worth considering when you need several skills on one project, when demand moves up and down, or when you want to offer a service before building a team around it.",
          "You still have work to do. A partner needs a clear brief, quick answers and one person on your side who makes decisions. If nobody has time for that, outside help will not fix the problem.",
        ],
      },
      {
        heading: "Questions to ask before you decide",
        list: [
          "How many weeks in the last six months did we need this skill?",
          "Who on our team can judge whether the work is good?",
          "What happens to the client if the person doing the work is unavailable?",
          "Who will write the brief and answer questions?",
          "Does our price still leave a margin after delivery costs and our own management time?",
        ],
      },
      {
        heading: "You can combine them",
        paragraphs: [
          "Many agencies keep strategy and client management in-house, use a partner for production and call on freelancers for specialist pieces. Decide project by project, and review the split when your workload changes.",
        ],
      },
    ],
  },
  {
    slug: "how-to-write-a-brief-for-a-delivery-partner",
    title: "How to write a brief your delivery partner can build from",
    description:
      "What to include in a project brief so that quotes are accurate, questions come early and the first version is close to what your client expected.",
    category: "Project delivery",
    date: "2026-12-21",
    cover: "brief",
    related: [
      { label: "White-label web design", href: "/services/white-label-web-design/" },
      { label: "White-label web development", href: "/services/white-label-web-development/" },
      { label: "Get a white-label quote", href: "/get-a-quote/" },
    ],
    intro:
      "Most rework starts with a gap in the brief, not a mistake in the build. A useful brief does not need to be long. It needs to answer the questions that would otherwise be guessed.",
    sections: [
      {
        heading: "Explain the goal before the deliverable",
        paragraphs: [
          "\"A five-page website\" describes an output. \"A site that gets local homeowners to request a survey\" describes a purpose, and it changes decisions about layout, copy and forms. Start with one or two sentences on what the client wants to happen.",
        ],
      },
      {
        heading: "Include these essentials",
        list: [
          "Who the client is and who their customers are",
          "The list of pages, templates, assets or campaigns needed",
          "The platform, hosting and any tools that must connect",
          "Brand files: logo, fonts, colours and existing guidelines",
          "Who supplies text and images, and by when",
          "The deadline, and whether it is fixed by an event or flexible",
          "Who gives feedback and who gives final approval",
        ],
      },
      {
        heading: "Say what is out of scope",
        paragraphs: [
          "Listing what is not included prevents more disagreements than any other line in a brief. Common examples are copywriting, stock photography, data migration and support after launch. If you are unsure about an item, mark it as a question so that it can be priced separately.",
        ],
      },
      {
        heading: "Use examples carefully",
        paragraphs: [
          "Links to other sites help, as long as you say what you like about each one. \"The way the pricing table works on a phone\" is useful. A link on its own invites someone to copy the wrong part.",
        ],
      },
      {
        heading: "Agree how feedback will work",
        paragraphs: [
          "Decide how many rounds of revisions are included, where comments will be left and how quickly each side will respond. Collect your client's comments into one list before sending them on, and resolve any that contradict each other first.",
        ],
      },
    ],
  },
  {
    slug: "website-launch-checklist-for-agencies",
    title: "Website launch checklist for agencies",
    description:
      "The checks to run before, during and after a client website goes live, covering content, forms, SEO, tracking and hand-over.",
    category: "Websites",
    date: "2026-12-21",
    cover: "launch",
    related: [
      { label: "White-label web development", href: "/services/white-label-web-development/" },
      { label: "White-label website maintenance", href: "/services/white-label-website-maintenance/" },
      { label: "White-label server and hosting support", href: "/services/white-label-server-and-hosting/" },
      { label: "White-label SEO", href: "/services/white-label-seo/" },
    ],
    intro:
      "Launch problems are rarely complicated. A form sends to the wrong address, a staging setting blocks search engines, or an old page has no redirect. A checklist catches them because it does not depend on anyone remembering.",
    sections: [
      {
        heading: "Before launch: content and layout",
        list: [
          "Read every page for placeholder text and spelling",
          "Check the phone number, email and address with the client",
          "View each template on a phone, a tablet and a desktop",
          "Use the site with a keyboard only and check that focus is visible",
          "Confirm that images have suitable alt text and sensible file sizes",
        ],
      },
      {
        heading: "Before launch: function and search",
        list: [
          "Submit every form and confirm that the right person receives it",
          "Test checkout, bookings and any payment steps in full",
          "Give each page its own title and description",
          "Map old URLs to new ones and prepare permanent redirects",
          "Take a backup of the existing site",
        ],
      },
      {
        heading: "On launch day",
        list: [
          "Remove password protection and any setting that blocks search engines",
          "Check that HTTPS works and that one version of the domain is used throughout",
          "Test a sample of redirects, including the most visited old pages",
          "Send one more test through each form on the live domain",
          "Confirm that analytics and conversion tracking record a visit",
        ],
      },
      {
        heading: "In the following week",
        paragraphs: [
          "Submit the XML sitemap in Google Search Console and look for crawl errors. Check the analytics for pages that return errors, and ask the client which questions their customers are raising.",
        ],
      },
      {
        heading: "Finish the hand-over",
        paragraphs: [
          "Give the client their logins, a short guide to editing the site and a clear note on what support is included from now on. Remove accounts that are no longer needed. A launch is complete when the client can manage without chasing you.",
        ],
      },
    ],
  },
  {
    slug: "wordpress-shopify-or-webflow",
    title: "WordPress, Shopify or Webflow: which suits your client?",
    description:
      "How to recommend a platform based on what the client sells, who will edit the site and how much upkeep they are prepared for.",
    category: "Platforms",
    date: "2026-12-21",
    cover: "platform",
    related: [
      { label: "White-label WordPress development", href: "/services/white-label-wordpress-development/" },
      { label: "White-label Shopify development", href: "/services/white-label-shopify-development/" },
      { label: "White-label Webflow development", href: "/services/white-label-webflow-development/" },
    ],
    intro:
      "Clients often ask which platform is best. The better question is which one they will still be happy with in three years. What they sell, who edits the site and who looks after it will usually point to an answer.",
    sections: [
      {
        heading: "WordPress: flexible, with upkeep",
        paragraphs: [
          "WordPress suits sites with a lot of content, unusual requirements or several types of editor. Themes and plugins cover most needs, and the site can be moved between hosts.",
          "That flexibility needs looking after. Core, theme and plugin updates are a regular job, so agree who does them before launch.",
        ],
      },
      {
        heading: "Shopify: built for selling",
        paragraphs: [
          "If the main purpose of the site is an online store, Shopify is a strong starting point. Hosting, checkout and order management are part of the platform, which leaves the client with less to maintain.",
          "Check the running costs early. Subscription fees, paid apps and payment charges all belong in the client's budget, and very content-heavy sites can feel limited.",
        ],
      },
      {
        heading: "Webflow: design-led marketing sites",
        paragraphs: [
          "Webflow works well for marketing sites where layout and motion matter and the client wants to edit content visually. Hosting is included and there are no plugins to update in the way WordPress requires.",
          "It is less suited to complex stores or sites that depend on heavy custom back-end work.",
        ],
      },
      {
        heading: "Three questions that usually decide it",
        list: [
          "Is the site mainly for selling products, publishing content or winning enquiries?",
          "Who will edit it each week, and how comfortable are they with the tools?",
          "Who is responsible for updates, backups and fixes, and is that in the budget?",
        ],
      },
      {
        heading: "Check the details before you commit",
        paragraphs: [
          "Plans, limits and features change. Confirm current pricing and any must-have integration on the platform's own site before you put a recommendation in a proposal.",
        ],
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const readingTime = (p: Post) => {
  const text = [p.intro, ...p.sections.flatMap((s) => [s.heading, ...(s.paragraphs ?? []), ...(s.list ?? [])])].join(" ");
  return `${Math.ceil(text.split(/\s+/).length / 200)} min read`;
};

export const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
