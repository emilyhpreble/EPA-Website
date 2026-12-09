# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Executive directors, development directors, gala chairs, and school or nonprofit event committees, mostly in Austin, Houston, Dallas, and San Antonio. Many are volunteers planning one gala a year with little time. Women-centered organizations are a priority audience. They usually arrive in the middle of planning an event and need a practical answer fast: how to run a paddle raise, how to set a revenue goal, how to recruit table hosts.

## Product Purpose

The marketing and resource site for Emily Preble Auctions (EPA): Emily Preble, benefit auctioneer and fundraising consultant. The site exists to give planners advice they can use this week and to earn enough trust that they book a strategy call. Success is a booked call from an organization that sees EPA as a partner, not a vendor.

## Positioning

A licensed Texas auctioneer (License #18523) with the Benefit Auctioneer Specialist (BAS) designation who pairs stage performance (charisma, humor, and energy) with strategy: paddle raise sequencing, auction item curation, and underbidder reporting. A former Division I softball catcher and captain, with a background in journalism, design, and brand strategy.

## Operating Context

- Live today: the Resource Library at `guides.emilyprebleauctions.com` (`/resources`). Seven guides and three tools (Budget Calculator, Revenue Goal Tool, Event Data Analyzer), gated by one shared access code. Preview pages at `/resources/<slug>` are public for search.
- The main site `emilyprebleauctions.com` is still on Wix. Home, About, Services, and Contact in this repo are an unlaunched preview, and nav links point to Wix.
- Primary call to action: book a strategy call (Calendly).

## Capabilities and Constraints

- Next.js 16 App Router, React 19, Tailwind v4, deployed on Vercel. Pushes to `main` deploy the live library, so design changes go on a branch first. Read `node_modules/next/dist/docs/` before writing Next.js code.
- Guides and tools are large standalone HTML files in `public/resources/` with their own inline CSS.
- The contact form API is a stub. The live Contact page uses a HoneyBook widget.

## Brand Commitments

- Voice: warm, eloquent, and accessible. Earnest about the mission, quick and funny around it. Jokes land with the reader, never at anyone's expense. Clear beats clever.
- Her words: "paddle raise" (not "Fund-A-Need"), "live auction item" (not "lot"), "underbidders." Oxford comma always. Sentence case for titles.
- Never: em dashes, the pipe character in titles, the filler words "honestly," "genuinely," and "real," credential lines, contact footers, or footer dividers.
- Expertise shows through the quality of the advice, not badges.
- Visual system: see `DESIGN.md`.

## Evidence on Hand

- Testimonials and Google reviews in `lib/site.ts` and `lib/googleReviews.ts`. Use only these; never invent clients, results, or quotes.
- Brand fonts in `public/fonts/`, brand pattern in `public/images/`.
- No stock photos. Use a photo only when Emily supplies it.

## Product Principles

1. Partner, not vendor. Lead with value; the strategy call follows naturally.
2. Revenue per moment. Every page should help a planner raise more money.
3. One idea per section, with a plain title that states the point.
4. Plain words a volunteer chair could repeat to their board.

## Accessibility & Inclusion

WCAG AA contrast, visible focus states, keyboard support, and reduced-motion respect. The site publishes an `/accessibility` page and must live up to it. Orange and green read alike to color-blind visitors, so color never carries meaning alone.
