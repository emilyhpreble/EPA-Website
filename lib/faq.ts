// FAQ copy, ported from the live Wix FAQ page. Used for both the visible
// page and its FAQPage structured data, so the two can never drift apart.
// `answer` is an array of paragraphs.
export type Faq = { question: string; answer: string[] };

export const faqs: Faq[] = [
  {
    question: "What is a benefit auctioneer, and how is it different from a traditional auctioneer?",
    answer: [
      "A benefit auctioneer focuses exclusively on nonprofit fundraising events. Instead of calling rapid bids to sell items quickly, a benefit auctioneer combines event storytelling, emceeing, and donor psychology. I work with your team months in advance to structure live auctions, pace fund-a-need paddle raises, and inspire guests to give generously.",
    ],
  },
  {
    question: "What is a Certified Benefit Auctioneer Specialist (BAS)?",
    answer: [
      "A Certified Benefit Auctioneer Specialist (BAS) is an advanced designation from the National Auctioneers Association. It requires specialized training in nonprofit event strategy, donor psychology, and fund-a-need structuring. Fewer than 3% of auctioneers nationwide hold this credential.",
    ],
  },
  {
    question: "How much does a benefit auctioneer cost, and can smaller nonprofits afford one?",
    answer: [
      "Most professional benefit auctioneers range from $1,000 to $8,000 per event depending on event size, location, and pre-event planning support. Nonprofits of all sizes benefit from professional auctioneering, and my free Event Budget Calculator can help you see what fits your goal before you even book. Bringing in an expert early establishes strong fundraising habits that raise far more money than the cost of hiring one.",
    ],
  },
  {
    question: "What is a fund-a-need (paddle raise), and why is it important?",
    answer: [
      "A fund-a-need, also called a paddle raise or mission moment, is a direct appeal where guests make tax-deductible gifts at specific dollar levels without receiving an auction item in return. When run with expert pacing and clear storytelling, plus the same pre-committed giving strategy I use to set the tone before the appeal even begins, the fund-a-need routinely raises the most money of the entire night, often outperforming the live and silent auctions combined.",
    ],
  },
  {
    question: "Do benefit auctioneers use an auction chant (do they talk fast?)",
    answer: [
      "Not always. Benefit auctioneers avoid the rapid-fire, hard-to-understand chants used at livestock or commercial auctions. My stage style is clear, warm, and conversational to keep guests comfortable, connected to your mission, and eager to give.",
    ],
  },
  {
    question: "Should we hire a professional auctioneer or use a volunteer?",
    answer: [
      "While a volunteer can get the job done, is it worth the risk to your organization? A professional benefit auctioneer knows how to read the room, connect with your audience, and utilize donor psychology to inspire giving during the fund-a-need. That specialized skill consistently raises more money than an untrained volunteer can bring in.",
    ],
  },
  {
    question: "Do you assist with mobile bidding software and event technology?",
    answer: [
      "Yes, absolutely. I help your team choose and integrate popular fundraising platforms, including BetterUnite, OneCause, GiveButter, and MomoGood. We make sure registration is smooth, donation tracking is instant, and checkout is easy for your guests. What's more, I'll show you how to utilize your donor data to further steward supporters.",
    ],
  },
  {
    question: "What services are included beyond night-of event execution?",
    answer: [
      "My work starts long before the night of the event. I consult with your team across your entire planning cycle, offering hands-on support in four key areas:",
      "Fund-a-Need Strategy: Structuring gift tiers, establishing donor anchors, and timing the pitch for maximum impact.",
      "Procurement Guidance: Advising your committee on high-margin live auction packages that actually sell.",
      "Run-of-Show Development: Writing stage scripts, emceeing key moments, and optimizing your timeline.",
      "Post-Event Analysis: Reviewing fundraising data, including who almost bid and didn't, to help you grow year-over-year.",
    ],
  },
  {
    question: "How far in advance should we book?",
    answer: [
      "Most organizations book 6 to 12 months in advance, especially for peak gala seasons in the spring and fall. Booking early allows you to use my consulting and strategy services, including my full library of planning guides, throughout your entire planning timeline.",
    ],
  },
  {
    question: "Are you licensed for charity auctions in Texas?",
    answer: [
      "Yes. In Texas, professional auctioneers calling benefit events must hold a state auctioneer license issued by the Texas Department of Licensing and Regulation (TDLR). I am fully licensed in Texas (License #18523).",
    ],
  },
  {
    question: "Are you licensed for auctions outside of Texas?",
    answer: [
      "Yes again! While I'm based in Austin, I'm also a licensed auctioneer in Florida (License #AU5716) and Louisiana (License #LA-2294), and I'm available for travel nationwide. I even have some international partners.",
    ],
  },
  {
    question: "How do we start the booking process?",
    answer: [
      "Submit an inquiry through the contact page to schedule a free strategy call. We will review your event date, fundraising goals, and current planning stage, and then I will provide a tailored proposal.",
    ],
  },
];
