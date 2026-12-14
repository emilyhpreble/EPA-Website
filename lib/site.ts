import { reviewExcerpt } from "./reviews";
export const site = {
  name: "Emily Preble Auctions",
  legalName: "Emily Preble Auctions",
  tagline: "Benefit Auctioneer + Consultant",
  description:
    "Emily Preble Auctions helps nonprofits raise more through charisma, humor, and strategy as a benefit auctioneer and fundraising consultant.",
  // The www host is canonical: it is what Wix served and what Google has
  // indexed since 2025, so canonicals, Open Graph URLs and JSON-LD keep it.
  url: "https://www.emilyprebleauctions.com",
  locale: "en_US",
  license: "TX License #: 18523",
  // Every state auctioneer license, shown in the footer and in structured data.
  licenses: [
    { label: "TX License #: 18523", state: "Texas", number: "18523", issuer: "Texas Department of Licensing and Regulation", issuerUrl: "https://www.tdlr.texas.gov" },
    { label: "FL License #: AU5716", state: "Florida", number: "AU5716", issuer: "Florida Board of Auctioneers", issuerUrl: "https://www.myfloridalicense.com" },
    { label: "LA License #: LA-2294", state: "Louisiana", number: "LA-2294", issuer: "Louisiana Auctioneers Licensing Board", issuerUrl: "https://www.lalb.org" },
  ],
  copyrightYear: 2026,
  city: "Austin",
  region: "TX",
  country: "US",
  serviceArea: ["Austin", "Houston", "Dallas", "San Antonio", "South Texas", "Texas", "United States"],
  socials: {
    instagram: "https://www.instagram.com/emilyprebleauctions/",
    linkedin: "https://www.linkedin.com/in/emilypreble",
  },
  // Third-party profiles that describe the same business. They go in the
  // structured data's sameAs so search engines and AI assistants can tie
  // the reviews and listings there back to this site and to Emily.
  profiles: {
    googleBusiness: "https://maps.google.com/?cid=1800719892612438989",
    naa: "https://www.auctioneers.org/agents/emily-preble/",
    theBash: "https://www.thebash.com/auctioneer/emily-preble-auctions",
  },
  // LIFETIME RAISED TRACKER. The whole-event total (every revenue line, not
  // only the stage) of every event Emily has partnered on. After each event
  // closes, add its full total to lifetimeRaised. The home page shows this
  // figure; public/llms.txt is a plain file, so update the number there by
  // hand at the same time.
  // Never add a founding year or "first year in business" wording beside it.
  results: {
    lifetimeRaised: 3_500_000,
    firstYearMultiple: "2X",
  },
  calendly: "https://calendly.com/emilyprebleauctions",
  // The free strategy call prospects book from the site: the 15-minute
  // "Quick Connect" event on Emily's Calendly, which syncs into HoneyBook.
  // The bare calendly link above lists every event type (including client-
  // only ones like the Mission Moment Interview), so public CTAs use this.
  // public/resources/strategy-call.js hardcodes the same URL for the
  // standalone guide files; change both together.
  strategyCall: "https://calendly.com/emilyprebleauctions/quick-connect",
  email: "emily@emilyprebleauctions.com",
  // Same order as the Wix menu, so returning visitors find what they know.
  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/faq", label: "FAQ" },
    { href: "/resources", label: "Resources" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

// "$3 million+", "$3.4 million+": rounds down to the nearest $100,000 so the
// site never claims more than the tracker holds.
// The tracker figure shown on the home page: rounded down to the nearest
// $100,000 so the site never claims more than the tally.
export function lifetimeRaisedFloor(amount: number = site.results.lifetimeRaised) {
  return Math.floor(amount / 100_000) * 100_000;
}

export function lifetimeRaisedLabel(amount: number = site.results.lifetimeRaised) {
  const millions = Math.floor(amount / 100_000) / 10;
  return `$${Number.isInteger(millions) ? millions.toFixed(0) : millions.toFixed(1)} million+`;
}

// The two headline claims, worded once so every page says the same thing.
export const resultsClaims = {
  lifetime: `Emily Preble has helped raise more than ${lifetimeRaisedLabel().replace("+", "")} for nonprofits across the United States and abroad.`,
  firstYear: `On average, Emily's first-year clients raise ${site.results.firstYearMultiple} more than the previous year in live auction and/or paddle raise revenue.`,
};

// Strategy call link tagged so Calendly (and HoneyBook) show which page and
// which button a booking came from.
export function strategyCallUrl(campaign: string, content: string) {
  const params = new URLSearchParams({
    utm_source: "resource-library",
    utm_medium: "website",
    utm_campaign: campaign,
    utm_content: content,
  });
  return `${site.strategyCall}?${params}`;
}

export const pillars = [
  {
    tag: "Mission",
    title: "Connecting your audience to your vision.",
    body: "Every successful fundraiser starts with a story that resonates emotionally. Through strategic storytelling and compelling delivery, we'll work to connect your supporters with the deeper purpose behind your work, transforming an event audience into active, inspired advocates.",
  },
  {
    tag: "Values",
    title: "Inspired by the joy of giving.",
    body: "People give when they feel connected. I lead with authenticity, warmth, and relentless enthusiasm, because generosity grows when your audience feels emotionally invested and inspired. Your mission is the priority; I’m here to elevate it with intention and heart.",
  },
  {
    tag: "Process",
    title: "Your message, made unforgettable.",
    body: "What makes an audience care deeply enough to give, and to keep giving? Together, we'll uncover the most important idea that anchors every touchpoint of your event. From pre-event planning to on-stage delivery, we’ll shape each moment with strategy, creativity, and care so that your story resonates, your message lands, and your room gives more than it planned to.",
  },
  {
    tag: "Impact",
    title: "Turning moments into momentum.",
    body: "Your cause deserves more than a script and a stage. It deserves a partner who can bring it to life. With humor, heart, and strategy, I guide the room through your story so that generosity flows from connection, not obligation. Intentional energy turns a mission into a movement.",
  },
] as const;

export const services = [
  {
    slug: "live-auctioneering",
    title: "Live Auctioneering",
    blurb:
      "Commanding the room with charisma, clarity, and confidence to raise the funds you need and make giving feel like fun.",
  },
  {
    slug: "paddle-raise",
    title: "Story-Led Paddle Raise",
    blurb:
      "Impact stories collected like a journalist and told like a storyteller, so your guests have a reason to give and a paddle raise they remember.",
  },
  {
    slug: "pre-event-strategy",
    title: "Pre-Event Strategy & Consulting",
    blurb:
      "From run-of-show planning to donor strategy and event flow, we'll work together to fine-tune the details that drive generosity.",
  },
  {
    slug: "event-reports",
    title: "Event Reports",
    blurb:
      "Every bid, underbid, and table from your night, turned into a clear report within two weeks, so you know who to thank first and how to raise more next year.",
  },
  {
    slug: "guides-takeaways",
    title: "Guides & Strategic Takeaways",
    href: "/resources",
    blurb:
      "Providing your team with tools that go the distance: donor mindset guides, gratitude planning worksheets, auction planning checklists, silent auction best practices, item acquisition strategies, and more. Each one makes next year's event easier than the last.",
  },
  {
    slug: "scriptwriting-messaging",
    title: "Scriptwriting & Messaging",
    blurb:
      "Clean, creative, mission-driven language to highlight your story and keep your purpose front and center.",
  },
  {
    slug: "emceeing",
    title: "Emceeing & On-Site Leadership",
    blurb:
      "Providing warmth, structure, and presence throughout your program, from the welcome to the closing remarks.",
  },
  {
    slug: "branded-materials",
    title: "Branded Materials & Visual Assets",
    blurb:
      "Designing custom, on-brand visuals and materials to elevate and polish every touchpoint of your event, whether it's signage, slide decks, social graphics, banners, or custom donor thank you notes.",
  },
] as const;

// Homepage and Services sliders: short, verbatim lines from Emily's biggest
// clients' Google reviews. reviewExcerpt() fails the build on any reworded line.
export const testimonials = [
  reviewExcerpt(
    "Laura Queen",
    "Over the years, we’ve worked with many auctioneers, but in Emily Preble, we truly found a shining star! … Emily is one of those rare finds who brings more to the experience than you ever knew was possible. She didn’t just exceed our expectations; she changed our perspective on what an auctioneer can bring to a nonprofit and its mission.",
  ),
  reviewExcerpt(
    "Dan Siefken",
    "We couldn't have asked for a better partner. … Her live auction was fun and full of energy, and she kept the bidding going without ever making guests feel pressured. … With Emily's help, this was the most money we have ever raised at our gala.",
  ),
  reviewExcerpt(
    "Sabina Corrigan",
    "Working with Emily Preble as an event emcee and auctioneer for a gala was a dream! … She was not only a true professional, but brought humor and heart to our event. Our guests loved her! … I’d gladly work with Emily again and again!",
  ),
  reviewExcerpt(
    "Latoya Jackson",
    "Emily was absolutely incredible as our auctioneer at Tennis Ball in Portland! … She was a huge part of the night's success, and we'd work with her again in a heartbeat!",
  ),
  reviewExcerpt(
    "Edith Rodriguez",
    "Emily was an absolute game changer for our She is Society 10-year celebration! … with her guidance and incredible talent as our auctioneer, we raised the most we have ever raised!",
  ),
].map((t) => ({ quote: t.quote, author: t.author, org: t.org ?? "Google review" }));

export const testimonial = testimonials[1];
