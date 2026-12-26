import { monthly, project, type PriceSet } from "./types";

/* SAMPLE prices and quantities. See ./index.ts before changing. */
export const web: Record<string, PriceSet> = {
  "Web development": monthly(["Number of page layouts", "Platform and custom features", "Content that needs moving"], [
    ["Starter", "Small updates and the odd landing page", 500, "20 hours a month", "One platform", "Shared team"],
    ["Growth", "A steady flow of client websites", 1000, "40 hours a month", "Two platforms", "Shared team"],
    ["Scale", "Several builds running at once", 2000, "80 hours a month", "Any platform", "Shared team"],
    ["Dedicated", "A full pipeline every month", 4000, "160 hours a month", "Any platform", "Team reserved for you"],
  ]),
  "WordPress Development": project(["Number of templates", "Custom fields and plugins", "Content to migrate"], [
    ["Refresh", "An existing site that needs new life", 900, "Up to 5 templates", "Theme changes", "Speed and form fixes", "Plugin review"],
    ["Business site", "A new site from an approved design", 2400, "Up to 10 templates", "Custom or builder theme", "Client editing setup", "Redirects and launch"],
    ["Custom", "Directories, members or unusual content", 5500, "Up to 20 templates", "Custom content types", "Plugin development", "System connections"],
  ]),
  Elementor: project(["Number of unique sections", "Popups and motion", "State of the current site"], [
    ["Landing page", "One campaign, one action", 350, "1 page", "Phone and tablet layouts", "Form connection"],
    ["Full site", "Figma to a complete Elementor site", 1600, "Up to 8 pages", "Theme Builder templates", "Global styles", "Editor walkthrough"],
    ["Site clean-up", "A slow or messy Elementor build", 800, "1 website", "Add-on review", "Template tidy-up", "Before and after speed scores"],
  ], "Elementor Pro is licensed separately, to your agency or client."),
  "Oxygen Builder": project(["Oxygen version", "Quality of the inherited build", "Dynamic listings and filters"], [
    ["Site rescue", "An inherited site that needs help", 600, "Up to 15 hours", "Version and licence check", "Priority fixes", "Notes for your team"],
    ["New build", "A lean site from your design", 2200, "Up to 8 templates", "Reusable classes and parts", "Custom field displays", "Restricted editing view"],
    ["Rebuild", "Moving an Oxygen site elsewhere", 2800, "Up to 15 pages", "Page-by-page plan", "Content carried across", "Redirect checks"],
  ]),
  "Beaver Builder": project(["Number of Themer layouts", "Custom modules", "Number of editor roles"], [
    ["Page set", "New pages on an existing site", 450, "Up to 4 pages", "Saved rows", "Matching styles"],
    ["Full site", "A dependable site for many editors", 1700, "Up to 8 pages", "Themer templates", "Locked layouts", "One-page editing guide"],
    ["Agency kit", "A base for your future builds", 2300, "1 starter kit", "Rows and modules", "Styles you can swap", "Setup notes"],
  ], "Beaver Builder and Themer licences are separate."),
  Gutenberg: project(["Number of custom blocks", "Block theme or classic theme", "Pages to convert"], [
    ["Block pack", "Extra blocks for a current site", 700, "Up to 5 blocks", "Brand styles", "Editor preview"],
    ["Block theme", "A new site without a page builder", 2600, "Up to 12 blocks", "Page patterns", "Header and footer templates", "Editor limits"],
    ["Conversion", "Leaving a heavier builder", 3000, "Up to 20 pages", "Priority pages first", "Pattern library", "Speed comparison"],
  ]),
  "AI-Powered Development": project(["Condition of the prototype", "Features that must work", "Level of testing needed"], [
    ["Prototype review", "Know what you have before quoting", 250, "1 prototype", "Risk list", "Keep or rebuild advice"],
    ["Production build", "A prototype made ready to launch", 2000, "Up to 8 pages", "Working forms", "Editable content", "Browser and phone testing"],
    ["Ongoing builds", "Regular AI-assisted projects", 3500, "Up to 3 small sites", "Shared components", "Code review", "Agreed AI rules"],
  ]),
  "Vibe-coded to WordPress": project(["Number of screens", "Logins, payments or saved data", "Changes to the original design"], [
    ["One page", "A single AI-made landing page", 400, "1 page", "Matching design", "Working form"],
    ["Small site", "The usual weekend project", 1500, "Up to 6 pages", "WordPress editing", "Titles and addresses", "Tracking setup"],
    ["Site with features", "Bookings, accounts or a shop", 3200, "Up to 12 pages", "Features rebuilt safely", "Integration testing", "Staff guide"],
  ]),
  "Figma to WordPress AI": project(["Unique layouts in the file", "Missing phone designs", "Animation and interactions"], [
    ["Single page", "One approved design", 350, "1 page", "File check", "Three screen sizes"],
    ["Website", "A complete Figma file", 1700, "Up to 8 layouts", "Reusable sections", "Editor setup", "Design comparison"],
    ["Design system", "A large file with many states", 3800, "Up to 20 layouts", "Component library", "Hover and error states", "Developer notes"],
  ]),
  "Website Builders": project(["The platform chosen", "Pages and posts to move", "Bookings, shop or CRM links"], [
    ["Launch", "A small site that needs to go live", 700, "Up to 4 pages", "Shared styles", "Contact form", "Search basics"],
    ["Business", "A full site with regular updates", 1700, "Up to 10 pages", "Blog or listings", "Integrations", "Editor training"],
    ["Move", "Leaving an older platform", 2400, "Up to 25 pages", "Platform comparison", "Content transfer", "Redirect plan"],
  ], "Platform subscriptions are paid by your client or agency."),
  Webflow: project(["CMS collections and filters", "Interactions", "Number of unique layouts"], [
    ["Landing page", "A campaign page with polish", 500, "1 page", "Responsive build", "Form and tracking"],
    ["Marketing site", "A design-led site with a CMS", 2500, "Up to 10 layouts", "CMS collections", "Class system", "Considered motion"],
    ["Advanced", "Filters, calculators or many collections", 4800, "Up to 20 layouts", "Custom code", "Complex interactions", "Handover session"],
  ], "Webflow site and workspace plans are separate."),
  Wix: project(["Bookings, events or shop", "Number of services or products", "Custom features"], [
    ["Tidy-up", "Improve a site the owner built", 350, "Up to 4 pages", "Phone layout repairs", "Search settings"],
    ["New site", "A site the owner can run alone", 900, "Up to 7 pages", "Forms and menus", "How-to video"],
    ["Site with bookings", "Classes, appointments or payments", 1500, "Up to 10 pages", "Calendar and staff setup", "Payment tests", "Automatic emails"],
  ], "The Wix plan is paid by your client."),
  Duda: project(["Number of sites ordered", "Custom widgets", "Unique copy and design per site"], [
    ["Single site", "One small business website", 450, "Up to 6 pages", "Built from your template", "Business details checked"],
    ["Template", "A strong start for one industry", 1400, "1 template", "Optional sections", "Two shared widgets", "Launch checklist"],
    ["Site batch", "Several client sites together", 3600, "10 websites", "Your approved template", "Local content changes", "Redirect setup"],
  ], "Duda subscriptions stay on your agency account."),
  Framer: project(["Amount of motion", "Code components", "CMS content"], [
    ["Launch page", "One page for one announcement", 500, "1 page", "Scroll storyboard", "Waitlist form"],
    ["Marketing site", "A small site with strong visuals", 1800, "Up to 7 pages", "CMS setup", "Shared components", "Reduced-motion version"],
    ["Interactive", "Demos, calculators or custom effects", 3400, "Up to 10 pages", "React components", "Device testing", "Editing guide"],
  ], "Framer hosting is separate."),
  "Ecommerce Solutions": project(["Products and variants", "Delivery and tax rules", "Connected systems"], [
    ["Starter store", "A first shop with a clear range", 1500, "Up to 50 products", "Theme styling", "Payment setup", "Test orders"],
    ["Growing store", "More products and more rules", 3500, "Up to 500 products", "Custom templates", "Delivery logic", "Email and stock links"],
    ["Migration", "Moving a working store", 4500, "Up to 2,000 products", "Trial import", "Customer records", "Planned switch-over"],
  ], "Platform, app and payment fees are separate."),
  Shopify: project(["Custom sections", "Number of apps", "Products and languages"], [
    ["Store changes", "A list of improvements", 500, "Up to 12 hours", "Duplicate theme", "Section edits", "Phone checks"],
    ["Store setup", "A new shop on a proven theme", 1900, "Up to 100 products", "Brand styling", "Collections and filters", "Order testing"],
    ["Custom theme", "A brand that needs its own look", 5000, "Up to 8 templates", "Custom Liquid sections", "Metafields", "App clean-up"],
  ], "Shopify plan and app fees are paid by the store owner."),
  BigCommerce: project(["Catalogue size and data quality", "Customer groups and price lists", "ERP or stock connection"], [
    ["Theme work", "Changes to a live storefront", 900, "Up to 20 hours", "Stencil edits", "Staged testing"],
    ["New store", "A large range that needs order", 4000, "Up to 1,000 products", "Category and filter plan", "Theme build", "Data sample first"],
    ["Trade store", "Business buyers with their own prices", 7500, "Up to 5,000 products", "Price lists", "Quotes and bulk orders", "System connection"],
  ], "BigCommerce plan and app fees are separate."),
  WooCommerce: project(["Subscriptions or bookings", "Payment and delivery rules", "Hosting and existing plugins"], [
    ["Shop add-on", "Selling from a current WordPress site", 1000, "Up to 30 products", "Payments and tax", "Styled product pages"],
    ["Full store", "Content and products together", 2800, "Up to 250 products", "Custom templates", "Delivery rules", "Speed setup"],
    ["Special rules", "Subscriptions, deposits or bookings", 4200, "Up to 250 products", "Custom checkout steps", "Renewal tests", "Staff guide"],
  ], "Paid extensions and hosting are separate."),
  "Custom Development": project(["User roles and screens", "Systems to connect", "Data to import"], [
    ["Scoping", "An idea that needs a clear plan", 800, "1 week", "Process map", "Feature list", "Estimate you can use anywhere"],
    ["First version", "The smallest useful release", 6000, "Up to 6 screens", "User logins", "Admin area", "Launch support"],
    ["Full system", "Several roles and connections", 15000, "Up to 20 screens", "API integrations", "Data import", "Technical documents"],
  ]),
  Laravel: project(["Permissions and business rules", "Age of existing code", "Background jobs and APIs"], [
    ["Code review", "An application you have inherited", 700, "1 application", "Version and security check", "Ranked risk list"],
    ["Portal or tool", "A focused system for one process", 6500, "Up to 8 screens", "Roles and permissions", "Tests on key rules", "Deployment setup"],
    ["Upgrade", "Moving to a supported version", 3500, "1 application", "Step-by-step upgrades", "Tests added first", "Rollback plan"],
  ]),
  React: project(["Number of steps or views", "Price or logic rules", "API readiness"], [
    ["Embedded tool", "A calculator or form for one page", 1200, "Up to 4 steps", "Works in the current site", "CRM connection"],
    ["Dashboard", "Data people use every day", 4500, "Up to 6 views", "Tables and charts", "Filters and exports", "Error states"],
    ["App front end", "A complete interface on your API", 8000, "Up to 15 views", "Component library", "Accessibility checks", "Code documents"],
  ]),
  "Next.js": project(["CMS and preview setup", "Pages to migrate", "Accounts or search features"], [
    ["Performance review", "An existing site that feels slow", 700, "1 website", "Script and caching check", "Ordered fixes"],
    ["Marketing site", "A fast custom site with a CMS", 5000, "Up to 10 templates", "Editor previews", "Sitemap and redirects", "Hosting setup"],
    ["Headless build", "A new front end for a large site", 9500, "Up to 20 templates", "CMS or store connection", "Staged migration", "Developer handover"],
  ], "Hosting and CMS subscriptions are separate."),
  HighLevel: monthly(["Number of client accounts", "Automation complexity", "Data to move from another CRM"], [
    ["Setup", "The occasional new account", 400, "2 accounts a month", "Pipeline and calendar", "Forms and pages"],
    ["Growth", "Regular client onboarding", 900, "5 accounts a month", "Follow-up automations", "Snapshot upkeep", "Test contacts"],
    ["Partner", "HighLevel is a main service", 1800, "12 accounts a month", "Custom snapshots", "Account support", "Setup documents"],
  ], "HighLevel, text and email usage charges are separate."),
  "IT Server & Hosting": monthly(["Number of sites and servers", "Support hours needed", "Age of the current setup"], [
    ["Watch", "A few steady websites", 150, "Up to 5 sites", "Uptime alerts", "Backup checks"],
    ["Manage", "Agencies hosting many clients", 450, "Up to 25 sites", "Server updates", "DNS and email help", "Restore tests"],
    ["Extended", "Busy sites and several servers", 950, "Up to 75 sites", "Security review", "Capacity planning", "Migration help"],
  ], "Hosting and server bills are paid directly to the provider."),
  "Website Maintenance": monthly(["Number of websites", "Volume of small changes", "Shops and custom code"], [
    ["Essential", "Simple sites that rarely change", 60, "1 site", "Updates and backups", "Form checks"],
    ["Active", "Sites with regular requests", 150, "1 site, 3 hours of changes", "Staged updates", "Content edits", "Monthly report"],
    ["Portfolio", "All of your past clients together", 900, "Up to 20 sites", "Shared request list", "Reports in your brand", "Licence reminders"],
  ]),
};
