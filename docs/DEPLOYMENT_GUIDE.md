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

## The admin needs
- **Hosting that runs Node.js 22, 24 or 26** (`engines` in `package.json`) as one long-running server, such as a VPS. PHP-only shared hosting cannot run this website.
- **A folder that is never wiped.** Set `STORAGE_DIR` to a folder outside the project. It holds the database and every upload. Hosts that reset the disk on each deployment would delete both.
- **`PAYLOAD_SECRET`**, unique to that server, before the first build. **`NEXT_PUBLIC_SITE_URL`** with the real domain.
- **HTTPS.** Sign-in does not work without it, except on localhost.
- **SMTP details**, for enquiry alerts and forgotten passwords. See `.env.example`.
- **One server only.** The database file and the rate limit are not shared between copies.

`npm run build` creates or updates the database, then builds the pages. On a new server, create the first account with `npm run cms:password`: the public sign-up screen is switched off in production so nobody else can claim it.

### Moving content from your computer
Stop both servers, copy everything inside the local `storage/` folder to `STORAGE_DIR`, then build and start.

### Backups
Back up `STORAGE_DIR` every day and keep a copy elsewhere. Copy the database safely while the site runs with:
```bash
sqlite3 "$STORAGE_DIR/cms.db" ".backup '/backups/cms-$(date +%F).db'"
```
Copy the `media` folder as well. It contains enquiries with personal details, so keep backups private.

Choose hosting compatible with the implemented Next.js features. Do not assume a static export if server-side form/API routes are used.
