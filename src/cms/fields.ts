import type { CollectionBeforeChangeHook, CollectionConfig, Field } from "payload";
import { afterChange, afterDelete } from "./refresh";
import { content } from "./access";

export const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** `reserved` are addresses that already belong to a built-in page. */
export const slugField = (from: string, prefix: string, reserved: readonly string[] = []): Field => ({
  name: "slug",
  label: "Web address",
  type: "text",
  required: true,
  unique: true,
  index: true,
  admin: { position: "sidebar", description: `The page opens at ${prefix}your-address/. Leave empty to create it from the ${from}. Changing it later sets up a redirect from the old address.` },
  hooks: { beforeValidate: [({ value, data }) => slugify(String(value || data?.[from] || ""))] },
  validate: (value: unknown) => {
    if (!value) return "Enter a web address using letters or numbers.";
    return reserved.includes(String(value)) ? "This address is used by a built-in page. Choose another." : true;
  },
});

export const seoFields = (titleHelp = "Leave empty to use the title above."): Field => ({
  name: "seo",
  label: "Search listing",
  type: "group",
  fields: [
    { name: "title", type: "text", label: "Title in search results", admin: { description: `${titleHelp} Aim for 45 characters or fewer.` } },
    { name: "description", type: "textarea", label: "Description in search results", required: true, admin: { description: "Aim for 120 to 160 characters." } },
  ],
});

/** Keeps old links working after a published page moves. */
const redirectOldAddress = (collection: "posts" | "pages" | "service-pages" | "case-studies", prefix: string): CollectionBeforeChangeHook => async ({ data, originalDoc, operation, req }) => {
  if (operation !== "update" || !data.slug || data._status !== "published") return data;
  // The live version, not the latest draft, holds the address visitors know.
  const live = await req.payload.findByID({ collection, id: originalDoc.id, draft: false, depth: 0, disableErrors: true, req });
  if (!live?.slug || live._status !== "published" || live.slug === data.slug) return data;
  const from = `${prefix}${live.slug}/`;
  const to = `${prefix}${data.slug}/`;
  await req.payload.delete({ collection: "redirects", where: { from: { in: [from, to] } }, req });
  await req.payload.create({ collection: "redirects", data: { from, to }, req });
  return data;
};

export const previewUrl = (path: string) => `/preview/?path=${encodeURIComponent(path)}`;

/** Everything that has its own page: drafts, history, a preview button, a trash and safe address changes. */
export const publishable = (collection: "posts" | "pages" | "service-pages" | "case-studies", prefix: string) => ({
  access: content,
  versions: { drafts: true, maxPerDoc: 25 },
  trash: true,
  hooks: { beforeChange: [redirectOldAddress(collection, prefix)], afterChange: [afterChange], afterDelete: [afterDelete] },
}) satisfies Partial<CollectionConfig>;

export const previewOf = (prefix: string) => (doc: Record<string, unknown>) => (doc?.slug ? previewUrl(`${prefix}${doc.slug}/`) : null);
