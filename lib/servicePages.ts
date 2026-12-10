// Copy for the three flagship service pages at /services/<slug>.
// Used for the visible page and its structured data (Service, FAQPage),
// so the two never drift apart. Testimonials come from lib/site.ts only.

import type { Faq } from "./faq";

export type ServicePage = {
  slug: "live-auctioneering" | "fund-a-need-coaching" | "pre-event-strategy";
  title: string;
  metaTitle: string;
  metaDescription: string;
  serviceType: string;
  tagline: string;
  lead: string;
  image: { src: string; alt: string; position: string };
  promise: { headline: string; body: string };
  stepsTitle: string;
  steps: { title: string; body: string }[];
  included: string[];
  guides: string[]; // slugs from lib/resourceGuides.ts
  testimonial: { author: string; paragraph: number };
  faqs: Faq[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "live-auctioneering",
    title: "Live Auctioneering",
    metaTitle: "Live Benefit Auctioneer for Texas Nonprofit Galas",
    metaDescription:
      "Licensed Texas benefit auctioneer (BAS) for nonprofit galas and school auctions in Austin, Houston, San Antonio, and South Texas. Clear, warm, funny, and built to raise more.",
    serviceType: "Benefit auctioneering",
    tagline: "Bidding that feels like the best part of the night.",
    lead: "Your live auction lasts a few short minutes, and it can make or break the night. I run it with clarity, humor, and a steady read on the room, so guests stay with you, bid with confidence, and leave proud of what they gave. You won't hear a rapid-fire chant. You'll hear a conversation your whole room can follow and enjoy.",
    image: {
      src: "/images/emily-stage.jpg",
      alt: "Emily Preble on stage leading a live auction at a nonprofit gala",
      position: "object-center",
    },
    promise: {
      headline: "The room is ready to give. My job is to keep it there.",
      body: "Energy is the currency of a gala. I watch for the paddle that hesitates, the table that leans in, and the friendly rivalry that needs one more nudge. Every live auction item is called with purpose, every bidder hears their name, and every dollar points back to your mission.",
    },
    stepsTitle: "How a live auction comes together",
    steps: [
      {
        title: "Before the night",
        body: "We review your live auction items together, set opening bids, and choose the order. Your strongest items land where the room has the most energy, and every item gets a story worth bidding on.",
      },
      {
        title: "On stage",
        body: "I call each item clearly and conversationally, work hand in hand with my ringmen to catch every paddle, and keep the pace brisk without ever rushing a bidder.",
      },
      {
        title: "After the gavel",
        body: "You receive a record of who bid, who won, and who came close. Those underbidders are some of your warmest prospects, and I'll show you how to turn their near miss into next year's gift.",
      },
    ],
    included: [
      "Live auction item review and ordering",
      "Opening bids and bid increments",
      "Stage-ready item descriptions that sell the why",
      "Coordination with your ringmen, clerk, and AV team",
      "Your live auction and paddle raise, led from the stage",
      "Underbidder report with follow-up ideas",
    ],
    guides: ["live-auction-101", "underbid-recording"],
    testimonial: { author: "Sabina Corrigan", paragraph: 0 },
    faqs: [
      {
        question: "Do you talk fast like a traditional auctioneer?",
        answer: [
          "No. Benefit auctioneers leave the rapid-fire chant to livestock and commercial sales. My style is clear, warm, and conversational, so every guest understands each bid and stays connected to your mission.",
        ],
      },
      {
        question: "Can you run our paddle raise too?",
        answer: [
          "Yes, and I recommend it. The live auction builds the energy and the paddle raise puts it to work for your mission. Leading both lets me carry that momentum straight from one to the other.",
        ],
      },
      {
        question: "Where do you work?",
        answer: [
          "I'm based in Austin and lead galas across Texas, including Houston, Dallas, San Antonio, and South Texas. I also travel for events nationwide.",
        ],
      },
    ],
  },
  {
    slug: "fund-a-need-coaching",
    title: "Fund-a-Need Coaching",
    metaTitle: "Fund-a-Need and Paddle Raise Coaching for Nonprofit Galas",
    metaDescription:
      "Fund-a-need and paddle raise coaching from a Texas benefit auctioneer (BAS): the story, the giving levels, pre-committed gifts, and an appeal that moves your room to give.",
    serviceType: "Fund-a-need and paddle raise coaching",
    tagline: "The moment your mission takes the stage.",
    lead: "The paddle raise is often the biggest moment of the night. Guests give straight to your mission, with nothing to carry home but the knowledge that they changed something. I partner with your team to plan it, write it, and lead it, so that moment lands with the weight it deserves.",
    image: {
      src: "/images/emily-microphone.jpg",
      alt: "Emily Preble speaking into a microphone at a nonprofit gala",
      position: "object-[22%_center]",
    },
    promise: {
      headline: "People give to people, and to stories they can see.",
      body: "Before I write a word, I listen. I talk with the people closest to your work, find the story that makes a ballroom go quiet, and build the appeal around it. Then we pair that story with a giving plan that starts strong and keeps paddles rising until the final level.",
    },
    stepsTitle: "How we build your paddle raise",
    steps: [
      {
        title: "Find the story",
        body: "We start with a mission moment interview. I ask the questions that surface the one story your guests will still be talking about on the drive home.",
      },
      {
        title: "Build the giving plan",
        body: "Together we set giving levels that fit your goal and your guests, from the top gift down to a level everyone can join. We line up pre-committed gifts so the first paddles rise the second the appeal begins.",
      },
      {
        title: "Lead the moment",
        body: "On the night, I deliver the appeal with warmth and urgency, call each level with clarity, and thank donors by name as the total climbs.",
      },
      {
        title: "Say thank you well",
        body: "Gratitude is where next year's gift begins. You leave with a plan to thank every donor quickly and personally.",
      },
    ],
    included: [
      "Mission moment interview and story development",
      "Paddle raise script written in your voice",
      "Giving levels built around your goal and your guests",
      "Pre-committed giving strategy and tracker",
      "The appeal, led from the stage",
      "A gratitude plan for the days after your event",
    ],
    guides: ["leading-the-charge", "gratitude-plan"],
    testimonial: { author: "Brenda Hull", paragraph: 2 },
    faqs: [
      {
        question: "Is a fund-a-need the same as a paddle raise?",
        answer: [
          "Yes. A fund-a-need, a paddle raise, and a mission moment all describe the same thing: a direct appeal where guests give at set dollar levels and receive nothing in return except the joy of funding your mission.",
        ],
      },
      {
        question: "Why secure gifts before the event?",
        answer: [
          "Pre-committed gifts set the tone. When the first paddles rise the instant the appeal begins, the rest of the room feels that momentum and joins in. Nobody wants to be the first hand up, so we make sure they never have to be.",
        ],
      },
      {
        question: "How early should we start?",
        answer: [
          "As early as you can. The story and the pre-committed gifts both take time to gather, and both are worth every week you give them.",
        ],
      },
    ],
  },
  {
    slug: "pre-event-strategy",
    title: "Pre-Event Strategy & Consulting",
    metaTitle: "Gala Strategy and Fundraising Consulting for Nonprofits",
    metaDescription:
      "Pre-event fundraising strategy for nonprofit galas and school auctions: revenue goals, run of show, live auction curation, committees, and table hosts, from a Texas benefit auctioneer (BAS).",
    serviceType: "Nonprofit event fundraising consulting",
    tagline: "The best nights are won before the doors open.",
    lead: "Most of what happens on stage is decided weeks earlier: the goal, the order of the program, the items you choose, and the people you ask to fill each table. I partner with your team on all of it, so your gala feels effortless to guests and raises what your mission needs.",
    image: {
      src: "/images/emily-about.jpg",
      alt: "Portrait of Emily Preble, benefit auctioneer and fundraising consultant",
      position: "object-top",
    },
    promise: {
      headline: "Every minute of your program should earn its place.",
      body: "Each decision either adds revenue or adds minutes. We look at your event the way your guests will feel it, trim what drags, and give every giving moment the time and energy it needs to land.",
    },
    stepsTitle: "How we plan your event",
    steps: [
      {
        title: "Set the goal",
        body: "We start with your numbers: last year's results, this year's budget, and a revenue goal your board can believe in and your guests can beat.",
      },
      {
        title: "Shape the night",
        body: "We build a run of show that protects the energy in the room, places the live auction and paddle raise where guests are most ready, and keeps the program moving.",
      },
      {
        title: "Build the team",
        body: "From committee structure to table hosts, I help you recruit and equip the people who fill your room with generous guests.",
      },
      {
        title: "Curate the auction",
        body: "We choose live auction items with your guests in mind and put the strongest ones where they'll do the most good.",
      },
    ],
    included: [
      "Revenue goal and event budget review",
      "Run of show and program flow",
      "Live auction item curation and ordering",
      "Committee and table host strategy",
      "Paddle raise planning",
      "Post-event results and next-year recommendations",
    ],
    guides: ["event-goal-builder", "build-the-team", "table-host"],
    testimonial: { author: "Sabina Corrigan", paragraph: 0 },
    faqs: [
      {
        question: "When should we bring you in?",
        answer: [
          "As soon as you have a date. The earlier we start, the more of the night we can shape together, from the goal to the guest list.",
        ],
      },
      {
        question: "Our event is only a few weeks away. Can you still help?",
        answer: [
          "Yes. Even a short runway leaves room to tighten the run of show, strengthen the paddle raise, and get more from your live auction.",
        ],
      },
      {
        question: "Do you work with schools and small nonprofits?",
        answer: [
          "Absolutely. I work with nonprofits, schools, and women-centered organizations of every size. My free Event Budget Calculator and Revenue Goal Tool are a good place to start if you're still sizing up your event.",
        ],
      },
    ],
  },
];

export const getServicePage = (slug: string) => servicePages.find((p) => p.slug === slug);
