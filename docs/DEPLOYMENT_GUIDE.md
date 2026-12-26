# Deployment Guide

## Before launch
- Confirm domain and hosting platform.
- Confirm production email/CRM integration.
- Add real environment variables from `.env.example` to hosting secrets.
- Configure GA4/GTM/Search Console only with real IDs.
- Verify redirects, canonical domain and HTTPS.
- Test all forms and notifications.
- Run `npm run lint`, `npm run typecheck` and `npm run build`.
- Verify sitemap, robots.txt, metadata, structured data and 404 page.
- Test mobile, tablet and desktop.

## Local development (after app scaffold is implemented)
```bash
npm install
npm run dev
```

## Production
```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

Choose hosting compatible with the implemented Next.js features. Do not assume a static export if server-side form/API routes are used.
