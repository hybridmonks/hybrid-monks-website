# Hybrid Monks — Master Project Instructions

## 1. Mission
Build a premium, conversion-focused website for **Hybrid Monks**, a complete white-label digital solutions partner for agencies. The site must help agency owners understand the offer, assess delivery capabilities, and start a confidential partnership conversation.

**Positioning:** Your Delivery Team. Your Brand. Our Expertise.

**Supporting message:** Scale your agency's delivery capacity without building every capability in-house.

**Primary audience:** Digital marketing, web design, SEO, creative, branding, advertising and software agencies, especially established small and mid-sized agencies.

**Priority markets:** United States, United Kingdom, Canada and Australia. Use clear international English. Do not imply local offices or legal entities in these markets unless verified by the owner.

## 2. Brand system — follow supplied logos
The owner supplied seven logo image variations in `public/brand/logos/`. Inspect these exact assets before implementation. They are authoritative; do not redraw, recreate, recolour, crop, distort or replace them with generated marks.

| Asset | Intended use |
|---|---|
| `hybrid-monks-primary-horizontal-blue.webp` | Main desktop header on light backgrounds |
| `hybrid-monks-stacked-blue.webp` | Compact/mobile or stacked brand placements |
| `hybrid-monks-symbol-blue.webp` | Standalone symbol where appropriate |
| `hybrid-monks-icon-circle-blue.webp` | Circular icon use where suitable |
| `hybrid-monks-icon-rounded-blue.webp` | Rounded-square icon use where suitable |
| `hybrid-monks-horizontal-white.webp` | Dark backgrounds |
| `hybrid-monks-horizontal-black.webp` | Light/monochrome applications |

Preserve each source file as supplied. Use `object-fit: contain`; never crop the logo. Do not assume a transparent background: inspect the actual files. If a background makes a variation unsuitable, select another supplied version rather than editing it.

### Brand palette
Use these as initial CSS tokens, then sample the supplied logo artwork to validate the exact blue values:
- Royal blue: `#0636A8`
- Electric blue: `#075BFF`
- Deep navy: `#0A1B43`
- Ink: `#111111`
- White: `#FFFFFF`
- Light surface: `#F4F7FC`
- Neutral border: `#E5EAF2`
- Muted text: `#64748B`

Suggested accent gradient: `linear-gradient(120deg, #0636A8 0%, #075BFF 100%)`. Use sparingly. Website should be predominantly white/light with deep navy typography and electric-blue accents. Do not make every section blue.

### Visual direction
Premium international B2B technology partner; clear typography; spacious editorial layouts; strong visual hierarchy; restrained motion; precise grids; subtle borders and shadows; high-quality genuine project visuals. Preferred fonts: Geist, Inter or Manrope. Avoid generic agency templates, cartoon imagery, excessive glassmorphism, loud multicolour gradients, purple/pink/orange/yellow accents, decorative clutter and excessive rounded cards.

## 3. Services and capabilities
Organize the offering into these categories. Only present capabilities the owner confirms can be delivered; flag unconfirmed items for review instead of making claims.

### White-label web development
WordPress, Shopify, Webflow, Wix, Laravel, React, Next.js, custom websites, redesigns, landing pages, ecommerce, maintenance, bug fixes and ongoing updates.

### White-label design
UI/UX, website and landing-page design, responsive design, wireframes, prototypes, graphic design, social creatives and brand identity.

### White-label SEO
Technical and on-page SEO, local SEO, keyword research, audits, content strategy and writing, off-page SEO, link building and ecommerce SEO.

### White-label paid advertising
Google Ads, search/display campaigns, Performance Max where appropriate, Meta Ads, lead generation, conversion tracking, campaign optimization and landing-page optimization.

### White-label social media
Strategy, content calendars, creative design, copywriting, channel management, community management and reporting.

### White-label AI solutions
Chatbots, workflow automation, lead qualification, integrations and custom AI-enabled business workflows.

## 4. Website architecture / sitemap
Build the sitemap in `docs/WEBSITE_SITEMAP.md`. Initial structure:

- `/` — Home
- `/about/` — About Hybrid Monks
- `/contact/` — Contact
- `/get-a-quote/` — Project enquiry
- `/become-a-partner/` — Agency partnership
- `/services/` — Services overview
- `/services/white-label-web-development/`
- `/services/white-label-web-design/`
- `/services/white-label-seo/`
- `/services/white-label-ppc/`
- `/services/white-label-social-media-marketing/`
- `/services/white-label-ai-solutions/`
- `/technologies/` and technology detail pages for WordPress, Shopify, Webflow, Wix, Laravel, React and Next.js
- `/solutions/` and pages for dedicated teams, agency partnerships, ongoing maintenance, project-based delivery and monthly retainers
- Industry pages: not planned (owner decision, 26 December 2026)
- `/case-studies/` — publish only verified work
- `/resources/` and `/blog/` — resource hub and articles
- `/faqs/` — common questions

Do not automatically generate every possible page. First create a keyword/search-intent map and page brief. Avoid thin, repetitive, doorway or near-duplicate pages. Technology and industry pages must contain distinct, useful, substantiated content.

## 5. Homepage content order
1. Header/navigation with primary partnership CTA.
2. Hero: `Your White-Label Digital Team, Ready to Scale.`
3. Supporting copy explaining delivery under the agency's brand.
4. Service capabilities overview.
5. Why agencies partner with Hybrid Monks.
6. Technology expertise.
7. How white-label delivery works.
8. Engagement models (project, ongoing support, dedicated capacity only where confirmed).
9. Verified portfolio/case studies (do not invent examples).
10. Quality, communication and delivery process.
11. FAQs.
12. Final partnership CTA and footer.

Suggested hero copy: `From websites and design to SEO, paid advertising and AI solutions, Hybrid Monks helps agencies deliver more under their own brand—without the overhead of building every capability in-house.`

Primary CTA: `Discuss Your Project`.
Secondary CTA: `Explore Our Services`.

## 6. Service-page content requirements
Every core service page needs a unique title and description, one H1, clear introduction, agency pain points, scope of work, deliverables, workflow, collaboration/white-label model, quality assurance, relevant technologies, FAQs, contextual internal links and a specific CTA. Write for agency owners and delivery leads. Explain confidentiality and client-facing workflow accurately; do not promise absolute confidentiality, guaranteed rankings, guaranteed revenue or guaranteed outcomes unless contractual evidence supports it.

## 7. Conversion requirements
Primary conversion is a qualified agency partnership enquiry. Build clear CTAs and functional forms for project enquiries and partnerships. Suggested fields: name, business email, company, website (optional), country, service(s), project type/timing and project details. Use React Hook Form + Zod or an equivalent robust approach. Validate on client and server. Add accessible labels, helpful errors, success/error states, spam protection and rate limiting. Never expose API keys or mail credentials in client code. Do not claim a form sends successfully until an actual email/CRM integration is configured and tested. Use environment variables and document setup.

## 8. SEO, AEO and GEO
- Next.js metadata API with unique page metadata.
- Semantic HTML and correct heading hierarchy.
- Canonicals, XML sitemap, robots.txt, Open Graph and social metadata.
- Descriptive URLs, breadcrumbs, image alt text and contextual internal links.
- Organization, WebSite, Service, BreadcrumbList and Article structured data only where accurate and applicable.
- FAQPage markup only where current search-engine eligibility and content rules allow; do not expect rich-result display.
- Clear entity/company descriptions, direct answers to relevant questions, transparent service definitions, author information and substantiated experience.
- No keyword stuffing, fabricated credentials, fabricated client logos, fake testimonials, invented statistics or doorway pages.
- Add location pages only where there is genuine market-specific value and a distinct search intent.
- Keep SEO copy helpful and readable; do not write solely for AI systems.

## 9. Technology and engineering
Recommended stack: current stable Next.js App Router, React, TypeScript, Tailwind CSS, Lucide icons, Framer Motion only for restrained motion, React Hook Form and Zod for forms. Use stable compatible versions and document any dependency decisions. Prefer Server Components; add Client Components only where interactivity requires them. Keep content/data separate from UI and build reusable components.

Required quality:
- Responsive mobile-first layouts.
- WCAG 2.2 AA principles where practical: keyboard navigation, contrast, focus states, semantic controls, reduced motion and accessible forms.
- Optimized responsive images, lazy loading and font optimization.
- Avoid layout shifts and unnecessary scripts.
- Secure headers, safe input handling, server-side validation and dependency hygiene.
- Test links, navigation, forms, metadata, sitemap, robots, responsive layouts and production build.

## 10. Analytics
Prepare documented integration points for GA4, GTM and Search Console verification. Use environment variables/placeholders; never invent measurement IDs. Track successful form submissions and key CTA interactions only after consent/privacy requirements and actual integration are addressed.

## 11. Truth and content governance
Never fabricate client names, client logos, reviews, awards, certifications, team biographies, locations, years in business, project outcomes, revenue, traffic or ranking improvements. Use clearly labelled content placeholders in development and ask the owner for proof before publishing. Do not state that a service, integration, process or feature is live until implemented and tested.

## 12. Workflow — work in approval gates
**Phase 1: Audit and planning** — inspect repo and all supplied brand assets; map logo use; create sitemap, page briefs, keyword/search-intent map, content architecture, design tokens and implementation plan. Do not build all pages yet. Present findings and wait for approval.

**Phase 2: Foundation** — Next.js setup, design system, header, navigation, footer, reusable UI and responsive foundations.

**Phase 3: Homepage** — complete homepage and test desktop/mobile.

**Phase 4: Core services** — service templates and unique service pages.

**Phase 5: Technology and solutions** — pages only after content briefs are approved.

**Phase 6: Industries and resources** — build substantiated pages and blog architecture.

**Phase 7: SEO and conversion** — metadata, schema, internal links, sitemap, robots, forms and analytics hooks.

**Phase 8: QA** — TypeScript, lint, production build, accessibility, responsive, links, forms, SEO and performance checks.

**Phase 9: Deployment** — provide hosting/domain/environment instructions and verify production.

At the end of each phase, report changed files, checks run, unresolved issues and decisions needed. Do not silently skip phases or claim untested work is complete.

## 13. First action
Read this file and all documents in `docs/`. Inspect the seven supplied logo files in `public/brand/logos/`. Begin with Phase 1 only. Create or update the planning documents and present the sitemap, design system, page/content plan and implementation roadmap. Wait for the owner's approval before Phase 2.
