import type { Field, GlobalConfig } from "payload";
import { serviceOptions } from "@/lib/enquiry";
import { adminField, adminOnly, loggedIn } from "./access";
import { previewUrl } from "./fields";
import { iconNames } from "./icons";
import { faqs } from "./pages/company";
import { pages, rules } from "./pages";
import { afterGlobal } from "./refresh";
import { fieldsFor, tabsFor } from "./shape";

const versions = { drafts: true, max: 25 };
const rowLabel = { components: { RowLabel: "@/cms/components/row-label#RowLabel" }, initCollapsed: true };

const pageGlobals: GlobalConfig[] = Object.entries(pages).map(([slug, p]) => ({
  slug,
  label: p.label,
  admin: { group: p.group, preview: () => previewUrl(p.path) },
  access: { read: loggedIn, update: loggedIn },
  versions,
  hooks: { afterChange: [afterGlobal] },
  fields: tabsFor(p.content, rules),
}));

const Faqs: GlobalConfig = {
  slug: "page-faqs",
  label: "FAQs",
  admin: { group: "Pages", preview: () => previewUrl("/faqs/") },
  access: { read: loggedIn, update: loggedIn },
  versions,
  hooks: { afterChange: [afterGlobal] },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Questions",
          fields: [{
            name: "groups", label: "Topics", labels: { singular: "Topic", plural: "Topics" }, type: "array", required: true, minRows: 1, admin: rowLabel,
            fields: [
              { name: "category", label: "Topic name", type: "text", required: true },
              {
                name: "questions", type: "array", required: true, minRows: 1, admin: rowLabel,
                fields: [
                  { name: "q", label: "Question", type: "text", required: true },
                  { name: "a", label: "Answer", type: "textarea", required: true },
                  { type: "row", fields: [{ name: "linkLabel", label: "Link text", type: "text" }, { name: "linkHref", label: "Link address", type: "text", admin: { placeholder: "/solutions/" } }] },
                  { name: "onHome", label: "Also show on the homepage", type: "checkbox", defaultValue: false },
                ],
              },
            ],
          }],
        },
        { name: "hero", label: "Hero", fields: fieldsFor(faqs.hero, rules, "hero") },
        { name: "form", label: "Form", fields: fieldsFor(faqs.form, rules, "form") },
        { name: "seo", label: "Search listing", fields: fieldsFor(faqs.seo, rules, "seo") },
      ],
    },
  ],
};

const link: Field[] = [{ type: "row", fields: [{ name: "label", type: "text", required: true }, { name: "href", label: "Address", type: "text", required: true, admin: { placeholder: "/about/" } }] }];

const Navigation: GlobalConfig = {
  slug: "navigation",
  label: "Menus",
  admin: { group: "Settings", description: "The menu bar, the dropdown menus and the footer links." },
  access: { read: loggedIn, update: loggedIn },
  versions: { max: 25 },
  hooks: { afterChange: [afterGlobal] },
  fields: [{
    type: "tabs",
    tabs: [
      {
        label: "Service menus",
        description: "Also used for the footer, breadcrumbs and “related services”. A page is listed under the group you add it to.",
        fields: [{
          name: "services", label: "Dropdown menus", labels: { singular: "Dropdown menu", plural: "Dropdown menus" }, type: "array", required: true, minRows: 1, maxRows: 4, admin: rowLabel,
          fields: [
            { name: "label", type: "text", required: true },
            { name: "href", label: "Link for the footer heading (optional)", type: "text" },
            {
              name: "groups", type: "array", required: true, minRows: 1, admin: rowLabel,
              fields: [
                { type: "row", fields: [
                  { name: "title", type: "text", required: true },
                  { name: "column", type: "select", options: ["1", "2", "3"], defaultValue: "1", required: true },
                  { name: "icon", type: "select", options: [...iconNames], defaultValue: "Layers", required: true },
                ] },
                { name: "blurb", label: "Preview text", type: "textarea", required: true },
                { type: "row", fields: [
                  { name: "service", label: "Main service", type: "select", options: [...serviceOptions], required: true },
                  { name: "page", label: "Page the title opens", type: "relationship", relationTo: "service-pages", admin: { description: "Leave empty to open the main service page." } },
                ] },
                { name: "items", label: "Pages in this group", type: "relationship", relationTo: "service-pages", hasMany: true, admin: { isSortable: true } },
              ],
            },
          ],
        }],
      },
      {
        label: "Company menu",
        fields: [{
          name: "company", label: "Groups", labels: { singular: "Group", plural: "Groups" }, type: "array", required: true, minRows: 1, admin: rowLabel,
          fields: [
            { type: "row", fields: [
              { name: "title", type: "text", required: true },
              { name: "href", label: "Address", type: "text", required: true },
              { name: "column", type: "select", options: ["1", "2", "3"], defaultValue: "1", required: true },
            ] },
            { name: "blurb", label: "Preview text", type: "textarea", required: true },
            { type: "row", fields: [
              { name: "icon", type: "select", options: [...iconNames], defaultValue: "Layers", required: true },
              { name: "scene", label: "Preview drawing", type: "select", options: ["about", "partner", "solutions", "process", "faqs", "work"], defaultValue: "about", required: true },
            ] },
            { name: "items", label: "Links", labels: { singular: "Link", plural: "Links" }, type: "array", admin: rowLabel, fields: link },
          ],
        }],
      },
      { label: "Other links", fields: [
        { name: "header", label: "Menu bar links", labels: { singular: "Link", plural: "Links" }, type: "array", maxRows: 4, admin: { ...rowLabel, description: "Shown beside the dropdown menus. Two or three work best." }, fields: link },
        { name: "footer", label: "Footer: Company column", labels: { singular: "Link", plural: "Links" }, type: "array", admin: rowLabel, fields: link },
      ] },
    ],
  }],
};

const text = (name: string, label: string, description?: string): Field => ({ name, label, type: "text", admin: { description } });
const url = (name: string, label: string): Field => ({
  name, label, type: "text", admin: { placeholder: "https://" },
  validate: (v: unknown) => !v || /^https:\/\/[^\s/.]+\.\S+$/.test(String(v)) || "Enter the full address, starting with https://",
});

const Settings: GlobalConfig = {
  slug: "settings",
  label: "Site settings",
  admin: { group: "Settings" },
  access: { read: loggedIn, update: adminOnly },
  versions: { max: 25 },
  hooks: { afterChange: [afterGlobal] },
  fields: [{
    type: "tabs",
    tabs: [
      { name: "contact", label: "Contact details", description: "Shown on the Contact page. Empty details are left out.", fields: [
        { name: "email", type: "email" }, text("phone", "Phone", "Include the country code."), text("whatsapp", "WhatsApp number", "Include the country code."), text("hours", "Business hours", "Include the time zone."),
      ] },
      { name: "enquiries", label: "Enquiries", fields: [
        { name: "notify", label: "Email new enquiries to", type: "text", admin: { description: "Separate several addresses with commas. Needs the email server set up first: see docs/ADMIN_GUIDE.md. Every enquiry is saved in Enquiries either way." },
          validate: (v: unknown) => !v || String(v).split(",").every((x) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.trim())) || "Check these email addresses." },
        { name: "title", label: "Form heading", type: "text", required: true }, { name: "intro", label: "Form introduction", type: "textarea", required: true },
        { name: "hints", label: "Helpful to include", labels: { singular: "Hint", plural: "Hints" }, type: "array", admin: rowLabel, fields: [{ name: "text", type: "text", required: true }] },
      ] },
      { name: "social", label: "Social profiles", description: "An icon appears in the footer for each address you add.", fields: [url("linkedin", "LinkedIn"), url("instagram", "Instagram"), url("facebook", "Facebook"), url("youtube", "YouTube")] },
      { label: "Company numbers", description: "The strip under the opening section on most pages. Only use figures you can support.", fields: [
        { name: "stats", label: "Company numbers", type: "array", minRows: 4, maxRows: 4, admin: rowLabel, fields: [{ type: "row", fields: [
          { name: "value", type: "number", required: true, min: 0 }, { name: "suffix", type: "text", admin: { placeholder: "+ or %" } }, { name: "label", type: "text", required: true },
          { name: "icon", type: "select", options: [...iconNames], defaultValue: "Users", required: true },
        ] }] },
      ] },
      { name: "footer", label: "Footer", fields: [
        { name: "intro", label: "Text under the logo", type: "textarea", required: true }, text("closingLight", "Closing line, lighter part"), text("closingBold", "Closing line, bold part"),
      ] },
      { name: "billing", label: "Billing discounts", description: "Used on monthly plans once their prices are shown. A period appears when its discount is above 0.", fields: [
        { name: "quarterly", label: "Quarterly discount, %", type: "number", min: 0, max: 90, defaultValue: 0 }, { name: "yearly", label: "Yearly discount, %", type: "number", min: 0, max: 90, defaultValue: 0 },
      ] },
      { name: "search", label: "Search engines", fields: [text("googleVerification", "Google Search Console code", "Only the code from the “content” part of the tag Google gives you.")] },
    ],
  }],
};

const sections = (label: string): Field[] => [
  { name: "title", type: "text", required: true }, { name: "intro", type: "textarea", required: true },
  { name: "seo", label: "Search listing", type: "group", fields: [{ name: "title", type: "text", required: true }, { name: "description", type: "textarea", required: true }] },
  { name: "sections", type: "array", label: `${label} sections`, labels: { singular: "Section", plural: "Sections" }, admin: rowLabel, fields: [
    { name: "heading", type: "text", required: true },
    { name: "body", label: "Text", type: "textarea", required: true, admin: { rows: 10, description: "Leave a blank line between paragraphs. Start a line with “- ” for a bullet. Details such as {{legalName}} are filled in from the first tab." } },
  ] },
];

const Legal: GlobalConfig = {
  slug: "legal",
  label: "Privacy and Terms",
  admin: { group: "Settings", description: "Both pages stay hidden from the live website until every detail is filled in and approved." },
  access: { read: loggedIn, update: adminOnly },
  versions: { max: 25 },
  hooks: { afterChange: [afterGlobal] },
  fields: [{
    type: "tabs",
    tabs: [
      { label: "Details and approval", fields: [
        { name: "approved", label: "Reviewed by a qualified legal professional and approved to publish", type: "checkbox", defaultValue: false, access: { update: adminField } },
        { name: "facts", label: "Details used in both pages", type: "group", fields: [
          text("email", "Privacy contact email"), text("legalName", "Registered business name"), text("address", "Registered address"), text("governingLaw", "Country or state whose law applies"),
          text("hostingProvider", "Website hosting provider"), text("enquiryTool", "Where enquiries are kept"), text("enquiryRetention", "How long enquiries are kept"), text("legalUpdated", "Date of last update"),
        ] },
      ] },
      { name: "privacy", label: "Privacy policy", fields: sections("Privacy policy") },
      { name: "terms", label: "Terms", fields: sections("Terms") },
    ],
  }],
};

export const globals: GlobalConfig[] = [...pageGlobals.slice(0, 7), Faqs, ...pageGlobals.slice(7), Navigation, Settings, Legal]
  .map((g) => ({ ...g, admin: { ...g.admin, hideAPIURL: true } }));
