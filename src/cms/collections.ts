import { APIError, type CollectionConfig, type Field } from "payload";
import { purposes, serviceOptions } from "@/lib/enquiry";
import { adminField, adminOnly, adminOrSelf, content, loggedIn } from "./access";
import { previewOf, publishable, seoFields, slugField } from "./fields";
import { servicePageSample } from "./pages/service-page";
import { rules } from "./pages";
import { afterChange, afterDelete } from "./refresh";
import { tabsFor } from "./shape";

const rowLabel = { components: { RowLabel: "@/cms/components/row-label#RowLabel" }, initCollapsed: true };
const refreshed = { afterChange: [afterChange], afterDelete: [afterDelete] };
const live = (label = "Show on the website"): Field => ({ name: "visible", label, type: "checkbox", defaultValue: true, admin: { position: "sidebar" } });
const consent = (label: string): Field => ({
  name: "permission", label, type: "checkbox", defaultValue: false, admin: { position: "sidebar", description: "Required before this appears on the website." },
});

const topLevel = ["about", "admin", "api", "become-a-partner", "blog", "brand", "case-studies", "contact", "faqs", "get-a-quote", "images", "og", "preview", "privacy-policy", "services", "solutions", "team", "terms"];
const mainServices = ["white-label-web-development", "white-label-web-design", "white-label-seo", "white-label-ppc", "white-label-social-media-marketing", "white-label-ai-solutions"];

/** Midday UTC on today's date, the same way the date picker saves a day. */
const middayToday = () => {
  const now = new Date();
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), 12)).toISOString();
};

export const Posts: CollectionConfig = {
  slug: "posts",
  labels: { singular: "Blog post", plural: "Blog posts" },
  ...publishable("posts", "/blog/"),
  defaultSort: "-date",
  admin: { group: "Content", useAsTitle: "title", defaultColumns: ["title", "category", "date", "_status"], preview: previewOf("/blog/") },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "intro", label: "Opening paragraph", type: "textarea", required: true },
    { name: "body", label: "Article", type: "richText", required: true },
    { name: "related", label: "Related pages", labels: { singular: "Link", plural: "Links" }, type: "array", admin: { ...rowLabel, description: "Links shown at the end of the article." }, fields: [
      { type: "row", fields: [{ name: "label", type: "text", required: true }, { name: "href", label: "Address", type: "text", required: true, admin: { placeholder: "/services/" } }] },
    ] },
    seoFields(),
    slugField("title", "/blog/"),
    { name: "date", label: "Publish date", type: "date", required: true, defaultValue: middayToday, admin: { position: "sidebar", date: { pickerAppearance: "dayOnly", displayFormat: "d MMM yyyy" } } },
    { name: "category", type: "text", required: true, admin: { position: "sidebar" } },
    { name: "featured", label: "Feature first on the homepage", type: "checkbox", defaultValue: false, admin: { position: "sidebar" } },
    { name: "image", label: "Cover image", type: "upload", relationTo: "media", admin: { position: "sidebar", description: "Leave empty to use a drawing instead." } },
    { name: "cover", label: "Cover drawing", type: "select", required: true, defaultValue: "brief", admin: { position: "sidebar" }, options: [
      { value: "choose", label: "Choosing a partner" }, { value: "brief", label: "Project brief" }, { value: "launch", label: "Website launch" }, { value: "platform", label: "Platforms" },
    ] },
  ],
};

export const Pages: CollectionConfig = {
  slug: "pages",
  labels: { singular: "New page", plural: "Extra pages" },
  ...publishable("pages", "/"),
  admin: { group: "Content", useAsTitle: "title", defaultColumns: ["title", "slug", "_status"], preview: previewOf("/"), description: "Simple text pages you add yourself. After publishing one, link to it from Menus." },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "intro", label: "Introduction", type: "textarea", required: true },
    { name: "body", label: "Content", type: "richText", required: true },
    { name: "showForm", label: "Show the enquiry form at the end", type: "checkbox", defaultValue: true },
    seoFields(),
    slugField("title", "/", topLevel),
  ],
};

export const ServicePages: CollectionConfig = {
  slug: "service-pages",
  labels: { singular: "Service page", plural: "Service pages" },
  ...publishable("service-pages", "/services/"),
  admin: { group: "Content", useAsTitle: "label", defaultColumns: ["label", "service", "slug", "_status"], preview: previewOf("/services/"), listSearchableFields: ["label", "slug"], pagination: { defaultLimit: 50 }, description: "One page for each platform or specific service. Add new ones to a group in Menus so visitors can find them." },
  fields: [
    { name: "label", label: "Service name", type: "text", required: true, admin: { description: "Used in menus and breadcrumbs, such as “Shopify”." } },
    ...tabsFor(servicePageSample, rules, [{
      name: "seo", label: "Search listing", fields: [
        { name: "title", label: "Title in search results", type: "text", admin: { description: "Leave empty to use the main heading followed by “for Agencies”. Aim for 45 characters or fewer." } },
        { name: "description", label: "Description in search results", type: "textarea", required: true, admin: { description: "Aim for 120 to 160 characters." } },
      ],
    }]),
    { name: "service", label: "Main service", type: "select", options: [...serviceOptions], required: true, admin: { position: "sidebar" } },
    slugField("label", "/services/", mainServices),
  ],
};

const paragraphs = (name: string, label: string, one: string, description?: string): Field => ({
  name, label, labels: { singular: one, plural: label }, type: "array", required: true, minRows: 1, admin: { ...rowLabel, description }, fields: [{ name: "text", label: one, type: "textarea", required: true }],
});

export const CaseStudies: CollectionConfig = {
  slug: "case-studies",
  labels: { singular: "Case study", plural: "Case studies" },
  ...publishable("case-studies", "/case-studies/"),
  orderable: true,
  admin: { group: "Content", useAsTitle: "title", defaultColumns: ["title", "client", "_status"], preview: previewOf("/case-studies/"), description: "The Case studies page and its menu link appear once one is published with permission." },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "summary", type: "textarea", required: true },
    { name: "services", type: "select", options: [...serviceOptions], hasMany: true, required: true },
    { name: "client", label: "Client or agency name", type: "text", admin: { description: "Only if they agreed in writing to be named." } },
    { name: "image", type: "upload", relationTo: "media" },
    paragraphs("problem", "The situation", "Paragraph"),
    paragraphs("work", "What we did", "Point"),
    paragraphs("outcome", "What changed", "Paragraph", "Only include results you can prove. State the source and dates for any figure."),
    seoFields(),
    slugField("title", "/case-studies/"),
    consent("We have permission to publish this"),
  ],
};

export const Team: CollectionConfig = {
  slug: "team",
  labels: { singular: "Team member", plural: "Team" },
  access: content, trash: true, orderable: true, hooks: refreshed,
  admin: { group: "People and proof", useAsTitle: "name", defaultColumns: ["name", "role", "visible"], description: "Shown on the About page. Drag rows to change the order." },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "role", label: "Job title", type: "text", required: true },
    { name: "bio", label: "Short introduction", type: "textarea", maxLength: 200, admin: { description: "One sentence on what they look after." } },
    { name: "photo", type: "upload", relationTo: "media", admin: { description: "A portrait at least 800 pixels wide. Initials show without one." } },
    { name: "linkedin", label: "LinkedIn profile", type: "text", admin: { placeholder: "https://www.linkedin.com/in/" }, validate: (v: unknown) => !v || /^https:\/\/([a-z]+\.)?linkedin\.com\/\S+$/.test(String(v)) || "Enter a full LinkedIn address, starting with https://" },
    live(),
    consent("This person agreed to appear"),
  ],
};

export const Testimonials: CollectionConfig = {
  slug: "testimonials",
  labels: { singular: "Testimonial", plural: "Testimonials" },
  access: content, trash: true, orderable: true, hooks: refreshed,
  admin: { group: "People and proof", useAsTitle: "name", defaultColumns: ["name", "role", "visible"], description: "Shown on the service pages. The section stays hidden until you add one." },
  fields: [
    { name: "quote", type: "textarea", required: true, admin: { description: "Use their exact words." } },
    { name: "name", type: "text", required: true },
    { name: "role", label: "Job title and agency", type: "text", required: true },
    live(),
    consent("They agreed to be quoted by name"),
  ],
};

export const Partners: CollectionConfig = {
  slug: "partners",
  labels: { singular: "Agency logo", plural: "Agency logos" },
  access: content, trash: true, orderable: true, hooks: refreshed,
  admin: { group: "People and proof", useAsTitle: "name", defaultColumns: ["name", "logo", "visible"], description: "The moving logo strip on the homepage. It stays hidden until you add one." },
  fields: [
    { name: "name", label: "Agency name", type: "text", required: true },
    { name: "logo", type: "upload", relationTo: "media", required: true, admin: { description: "A transparent PNG or WebP works best." } },
    live(),
    consent("They agreed to be shown"),
  ],
};

const received = (name: string, label: string, type: "text" | "textarea" = "text"): Field => ({ name, label, type, admin: { readOnly: true, condition: (data) => Boolean(data?.[name]) } }) as Field;

export const Enquiries: CollectionConfig = {
  slug: "enquiries",
  labels: { singular: "Enquiry", plural: "Enquiries" },
  // Only the website creates these, on the server.
  access: { read: loggedIn, create: () => false, update: loggedIn, delete: adminOnly },
  trash: true,
  defaultSort: "-createdAt",
  admin: { group: "Enquiries", useAsTitle: "name", defaultColumns: ["name", "company", "purpose", "status", "createdAt"], listSearchableFields: ["name", "email", "company", "details"], description: "Every message sent through the website." },
  fields: [
    { type: "row", fields: [received("name", "Name"), { name: "email", type: "email", admin: { readOnly: true } }] },
    { type: "row", fields: [received("company", "Company"), received("country", "Country")] },
    received("website", "Website"),
    received("details", "Message", "textarea"),
    { name: "services", type: "select", options: [...serviceOptions], hasMany: true, admin: { readOnly: true, condition: (data) => data?.services?.length > 0 } },
    received("topic", "Chosen from the menu"),
    { type: "row", fields: [received("support", "Type of support"), received("timing", "Timing")] },
    { name: "notes", label: "Private notes", type: "textarea" },
    { name: "reply", type: "ui", admin: { position: "sidebar", components: { Field: "@/cms/components/reply#Reply" } } },
    { name: "status", type: "select", required: true, defaultValue: "new", admin: { position: "sidebar" }, options: [
      { value: "new", label: "New" }, { value: "contacted", label: "Contacted" }, { value: "quoted", label: "Quoted" }, { value: "won", label: "Won" }, { value: "lost", label: "Lost" }, { value: "spam", label: "Spam" },
    ] },
    { name: "assignee", label: "Handled by", type: "relationship", relationTo: "users", admin: { position: "sidebar" } },
    { name: "purpose", label: "Form", type: "select", options: [...purposes], admin: { position: "sidebar", readOnly: true } },
  ],
};

export const mediaFolder = `${process.env.STORAGE_DIR || "storage"}/media`;
export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "File", plural: "Media library" },
  access: { read: () => true, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: refreshed,
  admin: { group: "Content", description: "Anything uploaded here can be opened by anyone who has its address." },
  upload: {
    staticDir: mediaFolder,
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif", "application/pdf"],
    imageSizes: [{ name: "thumbnail", width: 400 }],
    adminThumbnail: "thumbnail",
    focalPoint: true,
    // Very large photos are scaled down on the way in.
    resizeOptions: { width: 2400, withoutEnlargement: true },
  },
  fields: [{ name: "alt", label: "Description", type: "text", required: true, admin: { description: "What the image shows, for people who cannot see it and for search engines." } }],
};

export const Redirects: CollectionConfig = {
  slug: "redirects",
  access: { read: loggedIn, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: refreshed,
  admin: { group: "Settings", useAsTitle: "from", defaultColumns: ["from", "to"], description: "Send visitors from an old address to a new one. Useful for links to your previous website." },
  fields: [
    {
      name: "from", label: "Old address", type: "text", required: true, unique: true, index: true, admin: { placeholder: "/old-page/" },
      hooks: { beforeValidate: [({ value }) => (value ? `/${String(value).trim().replace(/^https?:\/\/[^/]+/, "").split(/[?#]/)[0].replace(/^\/+|\/+$/g, "")}/`.replace("//", "/") : value)] },
      validate: (v: unknown) => Boolean(v && v !== "/") || "Enter an address on this website, such as /old-page/.",
    },
    {
      name: "to", label: "New address", type: "text", required: true, admin: { placeholder: "/services/" },
      validate: (v: unknown, { siblingData }: { siblingData: { from?: string } }) => {
        if (!/^(\/(?!\/)|https:\/\/)\S*$/.test(String(v ?? ""))) return "Start with / for a page here, or https:// for another website.";
        return v !== siblingData.from || "The new address must be different from the old one.";
      },
    },
  ],
};

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "User", plural: "Users" },
  auth: { maxLoginAttempts: 5, lockTime: 15 * 60 * 1000, tokenExpiration: 8 * 60 * 60, cookies: { sameSite: "Lax", secure: process.env.NODE_ENV === "production" } },
  access: { read: adminOrSelf, create: adminOnly, update: adminOrSelf, delete: adminOnly, unlock: adminOnly, admin: ({ req }) => Boolean(req.user) },
  admin: { group: "Settings", useAsTitle: "name", defaultColumns: ["name", "email", "role"] },
  hooks: {
    beforeValidate: [({ data }) => {
      const password = data?.password;
      if (typeof password === "string" && password.length < 12) throw new APIError("Use a password with at least 12 characters.", 400, null, true);
      return data;
    }],
    beforeChange: [async ({ data, operation, req, context }) => {
      if (operation !== "create" || context.setup) return data;
      const { totalDocs } = await req.payload.count({ collection: "users", overrideAccess: true, req });
      if (totalDocs > 0) return data;
      // On a public server, a stranger could otherwise open /admin first and claim the site.
      if (process.env.NODE_ENV === "production") throw new APIError("Create the first account on the server with: npm run cms:password", 403, null, true);
      return { ...data, role: "admin" };
    }],
  },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "role", type: "select", required: true, defaultValue: "editor", saveToJWT: true, access: { create: adminField, update: adminField },
      // The first account is always an admin, so its form does not ask.
      admin: { condition: (_data, _sibling, { user }) => Boolean(user) }, options: [
      { value: "admin", label: "Admin: everything, including users and settings" }, { value: "editor", label: "Editor: content and enquiries" },
    ] },
  ],
};

export const collections = [Enquiries, Posts, ServicePages, CaseStudies, Pages, Media, Team, Testimonials, Partners, Redirects, Users]
  .map((c) => ({ ...c, admin: { ...c.admin, hideAPIURL: true } })) as CollectionConfig[];
