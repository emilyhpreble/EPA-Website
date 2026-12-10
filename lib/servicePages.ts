// Copy for the three flagship service pages at /services/<slug>.
// Used for the visible page and its structured data (Service, FAQPage),
// so the two never drift apart. Testimonials are verbatim Google review
// excerpts, checked against lib/reviews.ts.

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
  testimonial: { author: string; excerpt: string }; // verbatim, from lib/reviews.ts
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
    tagline: "Bidding that feels like the [best part of the night].",
    lead: "Your live auction lasts a few short minutes, and it can make or break the night. When done right, the live auction is a fantastic way to build trust and camaraderie with our audience. I prioritize connection, charisma, and the joy of generosity so that guests feel like part of a team and remember how good it feels to give!",
    image: {
      src: "/images/events/live-auction-paddle-38.jpg",
      alt: "A gala guest cheers and holds paddle 38 high as her table celebrates a winning live auction bid under a glowing tent",
      position: "object-[28%_center]",
    },
    promise: {
      headline: "Our guests already want to give. My job is to encourage them to give [just a little more].",
      body: "Energy and connection are the currency of a gala. I watch for the paddle that hesitates, the table that's smiling, and the friendly rivalry that needs one more nudge. What's more, having met donors during the happy hour, shaken hands, and started building connection with our crowd, our room already feels like old friends. Every live auction item is called with purpose, every bidder feels celebrated, and every dollar points back to your mission.",
    },
    stepsTitle: "How a live auction comes together",
    steps: [
      {
        title: "Before the night",
        body: "We review past data and donor preferences, procure your live auction items together, and choose the most strategic order. Your strongest items land where the room has the most energy.",
      },
      {
        title: "On stage",
        body: "I call each item clearly and conversationally, working hand in hand with my ringmen to catch every paddle, to keep the pace fast and fun without ever rushing or pressuring a bidder.",
      },
      {
        title: "After the gavel",
        body: "You receive a record of who bid, who won, and who came [almost] won. Those underbidders are some of our warmest stewardship prospects, and together we'll learn how to turn their near miss into next year's big win.",
      },
    ],
    included: [
      "Live auction item procurement strategy",
      "Live auction item review and ordering",
      "Stage-ready item descriptions that sell the “why”",
      "Coordination with your ringmen, clerk, and AV team",
      "Your live auction and paddle raise, led from the stage",
      "Underbidder report with follow-up ideas",
    ],
    guides: ["live-auction-101", "underbid-recording"],
    testimonial: {
      author: "Laura Queen",
      excerpt:
        "Onstage, Emily was captivating and engaging, with just the right amount of humor and a natural ability to connect with our audience and draw people in. Our guests absolutely raved about her!",
    },
    faqs: [
      {
        question: "Do you talk fast like a traditional auctioneer?",
        answer: [
          "No. Benefit auctioneers leave the rapid-fire chant to livestock and commercial sales. My style is crowd-work forward, meaning each number is clear and conversational. When guests can hear, guests can bid confidently and stay connected to what's happening.",
        ],
      },
      {
        question: "Can you run our paddle raise too?",
        answer: [
          "Yes, and I recommend it. The live auction builds the energy and the paddle raise puts that energy to work for your mission. Leading both lets me carry that momentum straight from one to the other.",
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
    tagline: "The moment your mission [takes the stage].",
    lead: "The paddle raise is the biggest moment of the night. Guests give straight to our mission, with nothing to carry home but the knowledge that they made a difference. I partner with your team to plan it, write it, and lead it, so that our shining moment lands with the weight it deserves.",
    image: {
      src: "/images/events/fund-a-need-paddle-520.jpg",
      alt: "A gala guest raises paddle 520 overhead during a Fund-a-Need giving moment while the guest beside her cheers",
      position: "object-center",
    },
    promise: {
      headline: "People give to [people]. A well-told story [introduces] those people.",
      body: "Before I say a word, I listen. I talk with the people closest to your work, find the story that makes an audience tune in, and build the appeal around it. Then we pair that story with a giving plan that starts strong and keeps paddles rising until the final level.",
    },
    stepsTitle: "How we build your paddle raise",
    steps: [
      {
        title: "Find the story",
        body: "We start with mission moment interviews. I ask the questions that surface the stories your guests will still be talking about on the drive home. These stories aren't boilerplate website copy, they're real, current, and human.",
      },
      {
        title: "Build the giving plan",
        body: "Together we set giving levels that fit your goal and your guests, from the top gift down to a level everyone can join. We line up pre-committed gifts to anchor momentum.",
      },
      {
        title: "Lead the moment",
        body: "On the night, I deliver the appeal with warmth and intensity, introduce each level with clarity, and thank donors by name as the total climbs.",
      },
      {
        title: "Say thank you well",
        body: "Gratitude is where next year's gift is born. After the event, your team leaves with a plan to thank every donor efficiently and personally.",
      },
    ],
    included: [
      "Mission moment interview and story development",
      "Giving levels built around your goal and your guests",
      "Pre-committed giving strategy and tracker",
      "The appeal, led from the stage",
      "A gratitude plan for the days after your event",
    ],
    guides: ["leading-the-charge", "gratitude-plan"],
    testimonial: {
      author: "Dan Siefken",
      excerpt:
        "When she asked the room to give, people already felt comfortable with her and trusted her. … She led our Paddles Up appeal with real heart, linking each ask back to the families and kids we serve in Roatán, Honduras.",
    },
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
          "Pre-committed gifts set the tone. When the first paddle goes up, the crowd can relax and the rest of the room feels that momentum and joins in. Our first gift grants the rest of the room permission to give with abundance.",
        ],
      },
      {
        question: "How early should we start planning the appeal?",
        answer: [
          "As early as you can! The story and the pre-committed gifts both take time to gather, and both are worth every minute of time you give them.",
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
    tagline: "The best nights are won [before the doors open.]",
    lead: "Most of what happens on stage is decided weeks earlier: the goal, the run-of-show, the live auction items you procure, and the people you ask to fill each table. I partner with your team every step of the way, so your gala feels effortless to guests and raises what your mission needs.",
    image: {
      src: "/images/emily-microphone.jpg",
      alt: "Emily Preble smiling at a clear podium with a microphone, wearing a black dress",
      position: "object-[22%_center]",
    },
    promise: {
      headline: "Every minute of your program should [earn its place.]",
      body: "Each decision either adds revenue or takes away from our bottom line. We look at your event the way your guests will feel it, trim what drags, and give every giving moment the time and energy it needs to land.",
    },
    stepsTitle: "How we plan your event",
    steps: [
      {
        title: "Set the goal",
        body: "We start with your numbers: last year's results, this year's budget, and a revenue goal your board can believe in and your guests can beat.",
      },
      {
        title: "Shape the night",
        body: "We build a run of show that protects the energy in the room, places the live auction and paddle raise where guests are most ready, and keeps the program building toward our strategic pillars.",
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
    testimonial: {
      author: "Edith Rodriguez",
      excerpt:
        "Emily taught me so much about structuring our program, creating a smooth run of show, and making the most of our time with our guests. Her experience helped us feel prepared and confident, and her ability to connect with the room made the evening unforgettable.",
    },
    faqs: [
      {
        question: "When should we bring you in?",
        answer: [
          "As soon as you have a date. The earlier we start, the more of the night we can shape together, from the goal to the guest list.",
        ],
      },
      {
        question: "Our event is only a few weeks away. Can you still help?!",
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
