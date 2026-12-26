# Hybrid Monks Website Project

A Claude Code-ready project brief and starter scaffold for the Hybrid Monks white-label digital solutions website.

## Start here
1. Open this folder in Claude Code.
2. Read `CLAUDE.md`.
3. Review `docs/` for sitemap, brand, SEO, conversion and deployment guidance.
4. Ask Claude to complete Phase 1 only and wait for your approval before implementation.

## Supplied logo assets
Seven logo variations are included in `public/brand/logos/`. Original uploaded WebP files have been copied without alteration. Use the asset map in `docs/BRAND_GUIDELINES.md`.

## Suggested stack
Next.js App Router, TypeScript, Tailwind CSS, Lucide, React Hook Form and Zod. Claude should initialize compatible current stable dependencies when implementation begins.

## Important
This ZIP is a project brief and starter scaffold, not a finished production website. Email, CRM, analytics, hosting and domain integrations require your credentials/configuration and testing. Never commit `.env` files.

## Current state
The homepage, About page, blog, services overview and all six main service pages and 47 pages for the menu's service groups and sub-services are built (Next.js 16, React 19, Tailwind CSS 4). So are Contact, Get a Quote, Become a Partner, Ways to Work (`/solutions/`) and FAQs. Privacy, Terms and Case Studies are built but hidden from production until real details are added.

- Run locally: `npm install`, then `npm run dev`
- Homepage copy: `src/data/home.ts`
- Partner logo slider: files in `public/brand/partners/`, list in `src/data/partners.ts`. Entries marked `demo: true` show in `npm run dev` only and never in a production build.
- Social links in the footer: `src/data/social.tsx`. Icons without a `url` show in `npm run dev` only.
- Web development page copy: `src/data/web-development.ts`
- Other service pages: copy in `src/data/services/`, shared layout in `src/components/service/service-page.tsx`, and the section unique to each page in `src/components/service/features.tsx`
- Sub-service pages: copy in `src/data/sub-services/`, layout in `src/app/services/[slug]/page.tsx`. To add one, add it to `src/data/menu.ts`, give it an address in `src/lib/service-paths.ts` and write its copy under the same name.
- Service page addresses: `src/lib/service-paths.ts`. The menu, footer, homepage cards and XML sitemap all use this list.
- Plans and prices: `src/data/pricing/`, one entry per service page. All figures are samples and show in `npm run dev` only. The live site shows "Price on request" until an entry is marked `confirmed` (see `index.ts` there).
- About page copy: `src/data/about.ts`
- Team profiles: `src/data/team.ts`, photos in `public/team/`. Entries marked `demo: true` show in `npm run dev` only. The list of specialist teams always shows.
- Testimonials: `src/data/testimonials.ts`. Entries marked `demo: true` show in `npm run dev` only.
- Platform icons in `public/brand/platforms/` come from Simple Icons (CC0). The marks belong to their owners.
- Contact details and legal facts: `src/data/company.ts`. Empty contact details are left out in production.
- Privacy and Terms copy: `src/data/legal.ts`. Drafts, shown in `npm run dev` only until `company.ts` is complete and `legalApproved` is true. Review the privacy policy before adding analytics or other tracking.
- Case studies: `src/data/case-studies.ts`. Demo entries show in `npm run dev` only. With no real entries, the page and its links are hidden in production.
- Ways to work: `src/data/solutions.ts`. Partner page: `src/data/partner.ts`. Extra FAQs: `src/data/faqs.ts` (the rest come from `home.ts`)
- Every form sends a `purpose` (`project`, `quote`, `partnership` or `contact`) so enquiries can be routed.
- Service menu: `src/data/menu.ts`
- Company menu: `src/data/company-menu.ts`. Other header and footer links: `src/lib/site.ts`
- Blog articles: `src/data/posts.ts`
- Brand colours: `src/app/globals.css`
- Enquiry form: set `ENQUIRY_WEBHOOK_URL` (see `.env.example`). Until then, visitors are told their message was not sent.
- The form's rate limit is held in memory per server instance. Use a shared store on serverless or multi-instance hosting.
