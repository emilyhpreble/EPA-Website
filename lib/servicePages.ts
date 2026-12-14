// Copy for the three flagship service pages at /services/<slug>.
// Used for the visible page and its structured data (Service, FAQPage),
// so the two never drift apart. Testimonials are verbatim Google review
// excerpts, checked against lib/reviews.ts.

import type { Faq } from "./faq";

export type ServicePage = {
  slug: "live-auctioneering" | "paddle-raise" | "pre-event-strategy";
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
  // Optional: one featured figure right under the hero, beside a headline.
  // It must trace to an EPA Event Report (see statsNote).
  statsTitle?: string;
  statsIntro?: string;
  stat?: { value: string; label: string };
  statsNote?: string;
  // Optional: more verbatim review excerpts shown under the featured quote.
  voices?: { author: string; excerpt: string }[];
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
    tagline: "Bidding that feels [irresistible].",
    lead: "Your live auction is about [energy]. When done right, the live auction is a fantastic way to build trust and camaraderie with our audience. I prioritize connection, charisma, and the joy of generosity so that guests feel like part of a team. In our room, guests celebrate what they came to [give], not what they came to [get].",
    image: {
      src: "/images/events/live-auction-paddle-38.jpg",
      alt: "A gala guest cheers and holds paddle 38 high as her table celebrates a winning live auction bid under a glowing tent",
      position: "object-[28%_center]",
    },
    promise: {
      headline: "Our guests already want to give. My job is to inspire [one more bid], again and again.",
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
        body: "You receive a record of who bid, who won, and who [almost] won. Those underbidders are some of our warmest stewardship prospects, and together we'll learn how to turn their near miss into next year's big win.",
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
        question: "Do you chant like a traditional auctioneer?",
        answer: [
          "Yes and no. I talk fast, but I leave the rapid-fire chant to livestock and commercial sales. My style is tailored to your audience, so each number is quick but clear. Our crowd is sipping wine and enjoying an evening out! Nobody should strain to understand what they're bidding. When guests understand the ask, they bid confidently and stay connected to what's happening. I fill the room with crowd work and connection, not filler words.",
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
    slug: "paddle-raise",
    title: "Story-Led Paddle Raise",
    metaTitle: "Paddle Raise and Fund-a-Need Strategy for Nonprofit Galas",
    metaDescription:
      "A story-led paddle raise from a Texas benefit auctioneer (BAS) and trained journalist: mission interviews, giving levels, pre-committed gifts, and an appeal that moves your room. First-year clients average 2X their previous paddle raise.",
    serviceType: "Paddle raise and fund-a-need strategy",
    tagline: "Impact stories [collected like a journalist] and [told like a storyteller.]",
    lead: "I trained as a journalist, and I build every paddle raise the way a reporter builds a story. I interview the people closest to your mission, find the most impactful stories, and connect them to why each guest's gift matters. For many of my clients, it becomes the most generous appeal in their event history.",
    image: {
      src: "/images/emily-microphone.jpg",
      alt: "Emily Preble smiling at a clear podium with a microphone, wearing a black dress",
      position: "object-[22%_center]",
    },
    statsTitle: "The paddle raise is where [generosity runs deepest.]",
    statsIntro:
      "A live auction invites guests to give to [get]. A paddle raise invites them to give simply to [give], which is the reason we gather in the first place. What’s more, a live auction lot usually has one winner, maybe two. During the paddle raise, we can invite [everyone] in our room to give, regardless of their spending capacity. By telling the right story, we can inspire and celebrate participation across the entire room, whether a guest gives $10,000 or $100. Every guest leaves knowing they made a difference, and exactly what their gift made possible.",
    stat: {
      value: "2X",
      label: "average paddle raise growth in a client’s first year, compared with the year before",
    },
    statsNote: "From EPA Event Reports.",
    promise: {
      headline: "Every mission has a story worth funding. [I go find it.]",
      body: "Telling your story authentically is the key to a successful paddle raise. Anyone can read boilerplate website copy or skim the numbers in an annual report, your donors included. At our event, we want guests to hear something they couldn’t hear anywhere else. We show the true impact of their generosity not through numbers or new initiatives, but through the [people] whose lives look different because of your work. To find these stories, I spend hours with beneficiaries, volunteers, and staff to learn what makes your mission matter. On stage, I share the moment a client’s life changed because of your work, and how each gift makes more of those moments possible. We build our giving levels around the people and their “why,” line up anchor gifts before the doors open, and lead guests from the top level to the last paddle with warmth, heart, and urgency. Your guests will leave knowing [exactly] why your organization exists, and excited to become ambassadors for your cause.",
    },
    stepsTitle: "How we build your paddle raise",
    steps: [
      {
        title: "Report the story",
        body: "I interview the people closest to your work the way a journalist would: open questions, careful listening, and follow-ups that go past the basic talking points. We come away with a true, current story your guests have never heard, and the details that make them lean in.",
      },
      {
        title: "Build the giving plan",
        body: "We set giving levels that fit your goal and your room, from a top gift that sets the pace down to a level every guest can join. Each level gets its own impact line, because a specific “$500 covers…” moves a room more than boilerplate copy.",
      },
      {
        title: "Secure the first paddles",
        body: "We line up pre-committed gifts and matches before the night, so the opening paddles set the tone and the room feels momentum from the very first level.",
      },
      {
        title: "Lead the moment",
        body: "On the night, I tell the story, call each level with clarity, and celebrate every donor as the total climbs. My ringmen and clerk catch and record every paddle, so no gift goes unthanked.",
      },
      {
        title: "Report the results",
        body: "Within two weeks, you receive an Event Report: every gift by level and paddle, where the giving sat in the room, who to thank first, and the moves that grow next year’s paddle raise.",
      },
    ],
    included: [
      "Journalist-style mission moment interviews",
      "Your paddle raise story and script, written by me",
      "Giving levels with an impact line for each",
      "Pre-committed gift and match strategy, with a tracker",
      "The paddle raise, led from the stage",
      "An Event Report with every gift and a thank-you list",
      "A gratitude plan for the days after your event",
    ],
    guides: ["leading-the-charge", "gratitude-plan"],
    testimonial: {
      author: "Michelle Luu-George",
      excerpt:
        "Her work during the paddle raise was especially meaningful. She had taken the initiative to connect with teachers and parents ahead of time, weaving their stories into the moment. It was heartfelt, moving, and incredibly effective … you could feel the shift in the room as more and more guests were inspired to participate.",
    },
    voices: [
      {
        author: "Dan Siefken",
        excerpt:
          "She led our Paddles Up appeal with real heart, linking each ask back to the families and kids we serve in Roatán, Honduras. … With Emily's help, this was the most money we have ever raised at our gala.",
      },
      {
        author: "Mel Safi",
        excerpt:
          "She turned our paddle raise into a heartfelt community moment that blew our goals out of the water, helping us raise well beyond our optimistic goals.",
      },
      {
        author: "Laura Queen",
        excerpt:
          "In all our years of hosting fundraising events, we’ve never had an auctioneer take the time to truly invest in our mission, understand our donors, and embrace the heart of what we do as a nonprofit.",
      },
      {
        author: "Brenda Hull",
        excerpt:
          "She took the time to truly listen to our story and understand who we are and why we were hosting our event. That care and attention made all the difference.",
      },
    ],
    faqs: [
      {
        question: "Is a fund-a-need the same as a paddle raise?",
        answer: [
          "Yes. A fund-a-need, a paddle raise, and a special appeal all describe the same thing: a direct appeal where guests give at set dollar levels and receive nothing in return except the joy of funding your mission.",
          "A mission moment is something different. It is the story your guests hear before the ask, told through a speaker, a video, or a voice from the people you serve, so they understand exactly why their gift matters.",
        ],
      },
      {
        question: "What makes your paddle raise different?",
        answer: [
          "Most appeals are built from a website and an annual report. Mine are built from real conversations with the people you serve, reported like a journalist. I interview the people closest to your work, find the story your guests haven’t heard, and build giving levels around it. Because I gathered your story myself, I can tell it from the heart, and guests feel the difference.",
        ],
      },
      {
        question: "Why secure gifts before the event?",
        answer: [
          "Pre-committed gifts set the tone. When the first paddle goes up, the crowd can relax and the rest of the room feels that momentum and joins in. Our first gift grants the rest of the room permission to give with abundance.",
        ],
      },
      {
        question: "Will our guests feel pressured or awkward?",
        answer: [
          "No to both. A moment is only as awkward as the person leading it. When your room trusts the person on stage, there are no sticky spots. As for pressure, my job is to make giving feel [irresistible], not mandatory! Pressure makes a room defensive. I give guests a reason to give, a clear way to give, and a celebration every time a paddle goes up. Generosity grows from connection and authenticity, not obligation or guilt.",
        ],
      },
      {
        question: "How early should we start planning the paddle raise?",
        answer: [
          "As early as you can! About four months out is ideal. The story and the pre-committed gifts both take time to gather, and both are worth every minute you give them.",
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
      src: "/images/events/paddle-520-laughing-matters.jpg",
      alt: "A smiling gala guest raises paddle 520 overhead with both hands while the man beside her grins and a guest nearby laughs",
      position: "object-[52%_center]",
    },
    promise: {
      headline: "Every minute of your program should [earn its place.]",
      body: "Every decision either builds [toward] our strategy or [away] from it. We look at your event through your guests' eyes. What feels slow? Where would a guest want more time? When do our guests like to chat? To give? To go home? Once we know what keeps the room connected, we can trim what drags and give every giving moment the time and energy it needs to land.",
    },
    stepsTitle: "How we plan your event",
    steps: [
      {
        title: "Set the goal",
        body: "We start with your numbers: last year's results, this year's budget, and a revenue goal your board can believe in and your guests can beat.",
      },
      {
        title: "Shape the night",
        body: "We build a run of show that protects the energy in the room, strategically places the live auction and paddle raise where guests are most ready, and keeps the program building toward our storytelling pillars.",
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
      author: "Dan Siefken",
      excerpt:
        "Emily's work started months before the event. She helped us design our run of show and plan our fundraising activities. Her advice was wise and practical, and she gave it with excellent humor, which is rare these days.",
    },
    voices: [
      {
        author: "Edith Rodriguez",
        excerpt:
          "Emily taught me so much about structuring our program, creating a smooth run of show, and making the most of our time with our guests. Her experience helped us feel prepared and confident, and her ability to connect with the room made the evening unforgettable.",
      },
      {
        author: "Laura Queen",
        excerpt:
          "Emily has an incredible gift for making an event shine in areas you didn’t even realize needed polishing.",
      },
      {
        author: "Sabina Corrigan",
        excerpt:
          "From an event planning perspective, she checked in every step of the way and offered helpful suggestions and planning tips to help the event run smoothly.",
      },
      {
        author: "Mel Safi",
        excerpt:
          "She offered expert strategy and helped us structure our live AND silent auction items for maximum impact. She acted as a true consultant for our success, and by the time she stepped on stage, she felt like a part of our Bear Creek family.",
      },
    ],
    faqs: [
      {
        question: "When should we bring you in?",
        answer: [
          "As soon as you have an event date. The earlier we start, the more of the night we can shape together, from the goal to the guest list.",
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
