# Emily Preble Auctions — Website

Marketing site for Emily Preble Auctions (benefit auctioneer + fundraising consultant, Austin TX).

**Stack**: Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · TypeScript · deployed on Vercel.

## Local development

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Build

```bash
npm run build && npm start
```

## Editing content

Most copy lives in two places:

- `lib/site.ts` — site-wide constants (services list, testimonial, social links, license).
- `app/<route>/page.tsx` — page-specific copy and layout.

Change a value, save, and Vercel auto-deploys on push to `main`.

## What's live

The whole site is served at **www.emilyprebleauctions.com** (once DNS moves off Wix; see `TODO-FOR-EMILY.md`).

- Pages: Home, About, Services, FAQ, Texas Service Areas, Contact, Accessibility, Resources
- Resource Library at `/resources`: public preview pages, full guides behind one access code (`RESOURCES_ACCESS_CODE`, enforced in `proxy.ts`)
- Inquiries: HoneyBook widget on Contact and Services
- SEO: titles and descriptions carried over from Wix, Google and Bing verification tags, canonical host `www`, JSON-LD (business, person, services, FAQPage, breadcrumbs), `sitemap.xml`, `robots.txt`, `llms.txt`
- Redirects in `next.config.ts`: bare domain to www, `guides.emilyprebleauctions.com` to `/resources`, old Wix slugs (`/blank-1`, `/inquiry-services-page`, `/home`)

## Project structure

```
app/
  layout.tsx           # global shell, metadata, JSON-LD
  page.tsx             # Home
  about/page.tsx
  services/page.tsx
  faq/page.tsx
  texas-service-areas/page.tsx
  contact/page.tsx
  accessibility/page.tsx
  resources/           # Resource Library hub, previews, unlock page
  sitemap.ts           # auto-generated /sitemap.xml
  robots.ts            # auto-generated /robots.txt with AI crawler allow-list
  icon.png             # favicon
  apple-icon.png       # iOS home-screen icon
  opengraph-image.tsx  # default social-share image
  manifest.ts          # PWA manifest
  api/unlock/route.ts  # Resource Library access code
  api/extract-sheet/   # Event Data Analyzer photo transcription
proxy.ts               # access-code gate for the full guides
next.config.ts         # redirects
components/
  Header.tsx
  Footer.tsx
  HoneybookForm.tsx
  CalendlyButton.tsx
  JsonLd.tsx
lib/
  site.ts              # site-wide constants, nav
  faq.ts               # FAQ copy (page + structured data)
public/
  llms.txt             # site summary for LLM crawlers
  resources/           # standalone guide and tool HTML files
  images/              # logo, headshot, photography
```
