// Copy for the city landing pages at /texas-service-areas/<slug>.
// Each page targets one city's searches ("benefit auctioneer Austin",
// "charity auctioneer Houston") with copy written for that city, so the
// pages never read as copies of each other.
//
// Rules for editing:
// - Clients listed here were checked against Emily's Event Reports and
//   Source of Truth docs (2026-12-14). Add a client only after their event
//   has happened. Never put a dollar figure beside a client's name without
//   that client's OK.
// - Testimonials are verbatim Google review excerpts (lib/reviews.ts).
// - She Is Society stays off quote spots (Emily, 2026-12-14); listing the
//   event is fine.

import type { Faq } from "./faq";

export type CityPage = {
  slug: "austin" | "houston" | "san-antonio" | "dallas";
  city: string;
  metaTitle: string; // used as written, no suffix
  metaDescription: string;
  headline: { upright: string; italic: string };
  intro: string[];
  clientsTitle?: string;
  clients?: { org: string; event: string }[];
  section: { title: string; body: string[] };
  testimonial?: { author: string; excerpt: string };
  faqs: Faq[];
  nearby: string[]; // other place names for areaServed
};

const LICENSE_FAQ: Faq = {
  question: "Are you licensed to call auctions in Texas?",
  answer: [
    "Yes. I hold Texas Auctioneer License #18523 and the Benefit Auctioneer Specialist (BAS) designation from the National Auction Association, an advanced credential focused entirely on charity auctions.",
  ],
};

export const cityPages: CityPage[] = [
  {
    slug: "austin",
    city: "Austin",
    metaTitle: "Austin Benefit Auctioneer for Galas | Emily Preble Auctions",
    metaDescription:
      "Austin-based benefit auctioneer (BAS, TX License #18523) for galas and school auctions: live auctions, story-led paddle raises, and planning from day one.",
    headline: { upright: "Austin ", italic: "Benefit Auctioneer" },
    intro: [
      "Austin is home. I live here, I plan here, and I call galas here, from park conservancy benefits to first-year PTA auctions. When your committee meets, I can be in the room. When your venue needs a walkthrough, I can be there that afternoon.",
      "That access matters most in the final weeks before your event, when small decisions about your run of show, your auction lineup, and your paddle raise add up to the difference between a good night and a record one.",
    ],
    clientsTitle: "Austin nonprofits I've partnered with",
    clients: [
      { org: "Pease Park Conservancy", event: "Luminarium" },
      { org: "Austin Waldorf School", event: "The Storied Trail" },
      { org: "St. Austin Catholic School", event: "City Lights Gala" },
      { org: "Bear Creek Elementary PTA", event: "Bear Creek Gala" },
      { org: "Samaritan Center", event: "Hope for Heroes Benefit" },
      { org: "Santa Cruz Catholic Church & School", event: "The Legacy Gala" },
      { org: "The Charlie Center", event: "Navigating Home" },
    ],
    section: {
      title: "Standing out on a full calendar",
      body: [
        "Austin's gala calendar is crowded. Spring and fall weekends fill quickly, and your guests may attend three benefits in a single month. The events they remember give them a reason to think about the mission on Monday morning.",
        "That is the work we do together: a live auction curated for your crowd, a mission moment that earns the room's full attention, and a paddle raise with gift levels built around your donors.",
      ],
    },
    testimonial: {
      author: "Mel Safi",
      excerpt:
        "She acted as a true consultant for our success, and by the time she stepped on stage, she felt like a part of our Bear Creek family.",
    },
    faqs: [
      {
        question: "Can you meet with our committee in person?",
        answer: [
          "Yes. Because I'm based in Austin, committee meetings, venue walkthroughs, and a coffee with your board chair are all easy to schedule. Most of our planning happens by video, and we meet in person whenever it helps.",
        ],
      },
      {
        question: "Do you work with school PTAs and smaller Austin nonprofits?",
        answer: [
          "Absolutely. Some of my favorite Austin events are school galas, including first-year galas run entirely by volunteer parents. The planning support scales to your event, whether you're welcoming 150 guests or 600.",
        ],
      },
      LICENSE_FAQ,
    ],
    nearby: ["Austin, TX", "Round Rock, TX", "Georgetown, TX", "Dripping Springs, TX", "Lakeway, TX", "Westlake Hills, TX"],
  },
  {
    slug: "houston",
    city: "Houston",
    metaTitle: "Houston Benefit Auctioneer for Galas | Emily Preble Auctions",
    metaDescription:
      "Benefit auctioneer and emcee for Houston nonprofit galas (BAS, TX License #18523): live auctions, story-led paddle raises, and planning support from the start.",
    headline: { upright: "Houston ", italic: "Benefit Auctioneer" },
    intro: [
      "Houston gala season is a big stage. Ballrooms fill, tables sell by the dozen, and your guests have seen every kind of auction there is. To stand out, your program has to move people, and it has to move quickly.",
      "I partner with Houston nonprofits from the first planning call through the final paddle, so your live auction and paddle raise are built for your donors instead of borrowed from someone else's run of show.",
    ],
    clientsTitle: "Houston nonprofits I've partnered with",
    clients: [
      { org: "Family Houston", event: "Laughing Matters Gala" },
      { org: "Allies in Hope", event: "Hope for Houston Ball" },
    ],
    section: {
      title: "Planned together, delivered in person",
      body: [
        "We plan by video and phone on a schedule that fits your committee. I review your auction lineup and run of show as they take shape, and I help you secure leadership gifts before the night so the paddle raise opens strong.",
        "On event night, I arrive early enough to meet your guests during cocktail hour. By the time I step on stage, the room already knows me, and the ask feels like a conversation among friends.",
      ],
    },
    testimonial: {
      author: "Sabina Corrigan",
      excerpt:
        "She was not only a true professional, but brought humor and heart to our event. Our guests loved her!",
    },
    faqs: [
      {
        question: "Do you travel to Houston for events?",
        answer: [
          "Yes. Houston is an easy trip from my home base in Austin, and I partner with Houston nonprofits regularly. Planning happens by video, and I'm always in the room on event night.",
        ],
      },
      {
        question: "Can you serve as both emcee and auctioneer?",
        answer: [
          "Yes, and many Houston clients ask for both. One voice from welcome to final paddle keeps your program tight, your timing on track, and the energy consistent all night.",
        ],
      },
      LICENSE_FAQ,
    ],
    nearby: ["Houston, TX", "The Woodlands, TX", "Sugar Land, TX", "Katy, TX", "Galveston, TX"],
  },
  {
    slug: "san-antonio",
    city: "San Antonio",
    metaTitle: "San Antonio Benefit Auctioneer | Emily Preble Auctions",
    metaDescription:
      "Benefit auctioneer for San Antonio nonprofit galas (BAS, TX License #18523). Live auctions, first-time and rebuilt paddle raises, and planning from day one.",
    headline: { upright: "San Antonio ", italic: "Benefit Auctioneer" },
    intro: [
      "San Antonio nonprofits know how to throw a party with heart. The best galas here feel like a family celebration, and guests give generously because they feel connected to the mission and to each other.",
      "I help San Antonio teams keep that warmth while building a live auction and paddle raise designed to raise more for the people you serve. It's a short drive from Austin, so in-person planning is easy to arrange.",
    ],
    clientsTitle: "San Antonio nonprofits I've partnered with",
    clients: [
      { org: "Orchestra San Antonio", event: "Savor the Music" },
      { org: "She Is Society", event: "10-Year Gala" },
    ],
    section: {
      title: "Your first paddle raise starts here",
      body: [
        "Many San Antonio organizations come to me ready to try a paddle raise for the first time, or to rebuild one that has stalled. We start with your story: who your mission serves and what a gift makes possible.",
        "Then we set gift levels that fit your donors, line up leadership gifts before the night, and shape the mission moment that leads into the ask. When the paddles go up, the room already knows why.",
      ],
    },
    faqs: [
      {
        question: "Is San Antonio within your service area?",
        answer: [
          "Yes. San Antonio is a short drive from my home base in Austin, so committee meetings and venue walkthroughs are easy to schedule in person.",
        ],
      },
      {
        question: "We've never held a paddle raise. Can you help us start one?",
        answer: [
          "Yes. A first paddle raise is one of my favorite projects. I help you choose gift levels, recruit leadership gifts in advance, and write the moment that leads into the ask, so your first one feels like a tradition from the start.",
        ],
      },
      LICENSE_FAQ,
    ],
    nearby: ["San Antonio, TX", "New Braunfels, TX", "Boerne, TX", "Helotes, TX", "San Marcos, TX"],
  },
  {
    slug: "dallas",
    city: "Dallas",
    metaTitle: "Dallas Benefit Auctioneer for Galas | Emily Preble Auctions",
    metaDescription:
      "Benefit auctioneer for Dallas-Fort Worth nonprofit galas (BAS, TX License #18523): live auctions, story-led paddle raises, and months of planning support.",
    headline: { upright: "Dallas ", italic: "Benefit Auctioneer" },
    intro: [
      "Dallas galas set the bar for polish. Guests expect a program that runs on time, an auction that entertains, and an ask worthy of the room.",
      "I bring all three to North Texas nonprofits across Dallas, Fort Worth, and the communities in between, along with months of planning support before event night.",
    ],
    clientsTitle: "North Texas nonprofits I've partnered with",
    clients: [{ org: "Top Achievers Foundation", event: "Gala at The Star in Frisco" }],
    section: {
      title: "How we work together",
      body: [
        "We meet by video on your committee's schedule. I review your auction lineup and run of show as they take shape, coach your team on pre-committed gifts, and help you build gift levels that fit your donors. If a site visit before the event would help, we'll plan one together.",
        "On event night I'm on site early, meeting your guests during cocktail hour, so the room trusts me before the first bid. After the event, you receive a report on who bid, who gave, and who to thank first.",
      ],
    },
    faqs: [
      {
        question: "Do you serve Fort Worth and the suburbs too?",
        answer: [
          "Yes. I work with nonprofits across the Dallas-Fort Worth area, including Plano, Frisco, Arlington, and Fort Worth.",
        ],
      },
      {
        question: "How is a benefit auctioneer different from a traditional auction house?",
        answer: [
          "A benefit auctioneer works only on charity events. The job goes far beyond calling bids: it's helping you plan the program, curate the auction, and lead a paddle raise that connects guests to your mission. The BAS designation is training built specifically for that work.",
        ],
      },
      LICENSE_FAQ,
    ],
    nearby: ["Dallas, TX", "Fort Worth, TX", "Plano, TX", "Frisco, TX", "Arlington, TX"],
  },
];

export function getCityPage(slug: string) {
  return cityPages.find((c) => c.slug === slug);
}
