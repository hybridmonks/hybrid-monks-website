import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { nodemailerAdapter } from "@payloadcms/email-nodemailer";
import { BoldFeature, FixedToolbarFeature, HeadingFeature, InlineToolbarFeature, ItalicFeature, LinkFeature, OrderedListFeature, ParagraphFeature, BlockquoteFeature, UnorderedListFeature, UploadFeature, lexicalEditor } from "@payloadcms/richtext-lexical";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildConfig } from "payload";
import sharp from "sharp";
import { collections, mediaFolder } from "./cms/collections";
import { globals } from "./cms/globals";

const here = path.dirname(fileURLToPath(import.meta.url));
const secret = process.env.PAYLOAD_SECRET;
if (!secret || secret.length < 32) throw new Error("Set PAYLOAD_SECRET to a random value of at least 32 characters. `npm run cms:setup` creates one for local work. See docs/ADMIN_GUIDE.md.");
mkdirSync(mediaFolder, { recursive: true });

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;

export default buildConfig({
  secret,
  collections,
  globals,
  editor: lexicalEditor({
    features: [
      ParagraphFeature(), HeadingFeature({ enabledHeadingSizes: ["h2", "h3"] }), BoldFeature(), ItalicFeature(), LinkFeature({ enabledCollections: ["posts", "pages", "service-pages"] }),
      UnorderedListFeature(), OrderedListFeature(), BlockquoteFeature(), UploadFeature(), FixedToolbarFeature(), InlineToolbarFeature(),
    ],
  }),
  db: sqliteAdapter({
    client: { url: process.env.DATABASE_URL || `file:${process.env.STORAGE_DIR || "storage"}/cms.db`, authToken: process.env.DATABASE_AUTH_TOKEN },
    migrationDir: path.join(here, "cms/migrations"),
    // The database only changes through migrations, on every machine.
    push: false,
    // Switches transactions on, so a failed save leaves nothing half written.
    transactionOptions: {},
  }),
  ...(SMTP_HOST && SMTP_FROM
    ? { email: nodemailerAdapter({ defaultFromAddress: SMTP_FROM, defaultFromName: "Hybrid Monks website", skipVerify: true, transportOptions: { host: SMTP_HOST, port: Number(SMTP_PORT || 587), auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined } }) }
    : {}),
  sharp,
  graphQL: { disable: true },
  telemetry: false,
  upload: { limits: { fileSize: 15 * 1024 * 1024 } },
  typescript: { outputFile: path.join(here, "cms/payload-types.ts") },
  admin: {
    user: "users",
    theme: "light",
    importMap: { baseDir: here, importMapFile: path.join(here, "app/(payload)/admin/importMap.js") },
    meta: { titleSuffix: " | Hybrid Monks admin", robots: "noindex, nofollow", icons: [{ url: "/brand/icons/icon-96.png" }] },
    components: {
      graphics: { Logo: "@/cms/components/brand#Logo", Icon: "@/cms/components/brand#Icon" },
      beforeDashboard: ["@/cms/components/dashboard#Dashboard"],
      beforeNavLinks: ["@/cms/components/brand#ViewSite"],
    },
  },
});
