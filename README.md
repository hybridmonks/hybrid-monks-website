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

- Run locally: `npm install`, then `npm run dev`. The first run creates a private key, the database and the starting content.
- **Admin: `/admin`.** Pages, services, posts, media, team, proof, menus, settings and enquiries are edited there. See `docs/ADMIN_GUIDE.md`.
- Built with Payload CMS inside this Next.js app. Setup: `src/payload.config.ts` and `src/cms/`.
- `src/cms/pages/` holds the starting content of each built-in page. Its editing form is generated from the same object (`shape.ts`), so a new key there becomes a new field.
- `src/cms/seed/` is the original content. It is imported once into an empty database. Editing it later does not change the website.
- `src/cms/content.ts` is the only place the website reads content from.
- After changing any field: `npm run cms:types`, then `npm run cms:migration name-of-change`, and commit the new migration. Migrations run before every `npm run dev` and `npm run build`.
- Service page addresses for the six main services: `src/lib/service-paths.ts`
- Platform icons in `public/brand/platforms/` come from Simple Icons (CC0). The marks belong to their owners.
- Every form sends a `purpose` (`project`, `quote`, `partnership` or `contact`) so enquiries can be sorted.
- Brand colours: `src/app/globals.css`
- The form's rate limit is held in memory per server instance.
