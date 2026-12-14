export type GuideSection = { title: string; snippet: string };

export type ResourceGuide = {
  slug: string;
  title: string;
  subtitle: string;
  blurb: string;
  cta: string;
  sections: GuideSection[];
};

// Preview content pulled from the real guides — real section titles and
// opening lines, enough for search engines (and readers) to see genuine
// substance, without giving away the full interactive guide, which sits
// behind the access-code gate.
export const resourceGuides: ResourceGuide[] = [
  {
    slug: "build-the-team",
    title: "Building Successful Event Committees",
    subtitle: "A guide for event committees",
    blurb:
      "Structure, roles, timelines, sponsorships and accountability for a committee that does the work.",
    cta: "Open the guide",
    sections: [
      {
        title: "Why This Matters",
        snippet:
          "Nobody joins an event committee to stuff envelopes. Your members say yes because they believe in the mission and know people who might join it too, if someone asked.",
      },
      {
        title: "Build the Structure Before You Recruit",
        snippet: "Define the roles before anyone joins. At minimum, your committee needs:",
      },
      {
        title: "The Committee Job Description",
        snippet: "Clarity is kind. If your members don't know exactly what's expected of them, you can't expect them to deliver it.",
      },
      {
        title: "Your First Committee Meeting",
        snippet:
          "The kickoff sets the tone for the whole season. Keep it to about 90 minutes, and send the agenda and the job description a few days ahead so members arrive ready to commit.",
      },
      {
        title: "Pre-Event Happy Hours",
        snippet:
          "A pre-event happy hour is more than a party. It thanks the sponsors and donors who have already said yes, builds buzz before the invitations go out, and gives your table hosts an easy, low-pressure way to introduce their guests to the mission.",
      },
    ],
  },
  {
    slug: "table-host",
    title: "The Table Host Guide",
    subtitle: "A guide for table hosts",
    blurb:
      "What makes a great table host, who to invite, how to prepare your guests, what a great table does, and how to thank every guest afterward, including the ones who bid and didn't win.",
    cta: "Open the guide",
    sections: [
      {
        title: "Why Table Hosts Matter",
        snippet:
          "Hosting a table means taking personal responsibility for filling and hosting one table of guests, typically eight to ten seats. It's different from general ticket sales, and done well, it raises more money.",
      },
      {
        title: "What Makes a Great Table Host",
        snippet:
          "A great host isn't the person with the biggest network. It's the person who takes responsibility for every guest at the table, from the first invitation to the thank-you call.",
      },
      { title: "Build Your Guest List", snippet: "Who to invite and how to ask, one guest at a time." },
      {
        title: "What a Great Table Does",
        snippet:
          "Great tables have great participation, even when nobody at them wins. Winning depends on who else wants the same trip. Participation depends on you.",
      },
      {
        title: "After the Event: Steward Your Table",
        snippet: "The night ends when the lights come up. Your table's story doesn't.",
      },
    ],
  },
  {
    slug: "leading-the-charge",
    title: "Pre-Committed Giving",
    subtitle: "Ensuring paddle raise success",
    blurb:
      "How to secure leadership gifts before the paddle raise begins, so the room follows their lead: benchmarks, timelines, call scripts, objection handling and templates.",
    cta: "Open the guide",
    sections: [
      { title: "The Big Picture", snippet: "We are not asking people to fund line items. We are inviting them to fund impact." },
      {
        title: "What You Gain by Asking Early",
        snippet:
          "Every gift you secure before the doors open is a gift you can count on, for peace of mind and for momentum on event night.",
      },
      {
        title: "The Goal: What Pre-Commits Should Actually Cover",
        snippet: "Every percentage in this guide is a share of one number: your paddle raise goal, the amount you plan to raise in the paddle raise itself.",
      },
      {
        title: "Setting Your Levels",
        snippet: "Every audience has a rhythm. Guest count and your paddle raise goal will point you in the right direction, but conversations with key donors are what actually set the strategy.",
      },
      {
        title: "The Pre-Commit Tracker",
        snippet: "Hand this to your Development Lead and start it the day you name your top five prospects. Keep it live through event night and until the last pledge is paid.",
      },
    ],
  },
  {
    slug: "live-auction-101",
    title: "Live Auction 101",
    subtitle: "A guide to selecting, procuring, and selling live auction items",
    blurb:
      "Know your audience, build the dream item list, choose a procurement method, make the ask, and learn from the results.",
    cta: "Open the guide",
    sections: [
      { title: "Introduction", snippet: "A successful live auction doesn't begin on stage. It begins with a keen understanding of your audience and thoughtful procurement." },
      {
        title: "Understand Your Audience",
        snippet: "Before you make your wish list or send a single email, start here. You can't choose the right auction items until you know who you're choosing them for.",
      },
      { title: "Build Your Dream Item List", snippet: "Once you understand who you're inviting to bid, it's time to brainstorm what they'll actually want to bid on." },
      {
        title: "Finalize Your Donor-Facing Wish List",
        snippet: "Your dream list is what you want. Your wish list is what you ask for.",
      },
      {
        title: "Form Your Procurement Committee",
        snippet: "Now that you know what you're looking for, recruit the team that will hunt those items down.",
      },
    ],
  },
  {
    slug: "online-auction-playbook",
    title: "The Online Auction Playbook",
    subtitle: "A guide to maximizing your silent auction's ROI",
    blurb:
      "How to replace the silent auction table with an online auction that reaches every supporter, plus a full promotion plan and ready-to-send templates.",
    cta: "Open the guide",
    sections: [
      {
        title: "Introduction",
        snippet: "Lush, bundled baskets used to be the standard. As the industry evolves, the in-person silent auction model has proven less and less effective.",
      },
      {
        title: "Why Go Online",
        snippet: "A physical silent auction table only reaches the people present at our event. An online auction reaches everyone who loves your mission, whether they can attend our gala or not.",
      },
      {
        title: "Set the Calendar",
        snippet: "Open bidding seven to ten days before your gala, and close it at the end of your gala weekend.",
      },
      {
        title: "Start Every Item at $10",
        snippet: "Every item opens at $10, with $10 increments, no matter its value.",
      },
      {
        title: "Keep the Close Quiet",
        snippet: "We don't promote the closing date to maintain a sense of urgency. When people know the deadline, they wait for it.",
      },
      {
        title: "Unbundle the Baskets",
        snippet: "A basket tells guests \"deal,\" so they go bargain hunting. Single items sell closer to what they're worth.",
      },
    ],
  },
  {
    slug: "underbid-recording",
    title: "Auction Data & Underbid Recording",
    subtitle: "Learning from non-winning bids",
    blurb:
      "How to capture every bid placed in your live auction, read what the numbers say, and turn losing bidders into your best cultivation list.",
    cta: "Open the guide",
    sections: [
      {
        title: "Introduction",
        snippet: "Your clerk writes down the winning paddle numbers, and your event software records who is taking home each prize.",
      },
      { title: "Three Questions Worth Asking", snippet: "Before we talk about how to collect the data, it is worth seeing where your gaps are." },
      { title: "What Underbid Recording Is", snippet: "An underbidder is anyone who bid on a lot and didn't win. Most auctions never write their names down." },
      { title: "What You Capture", snippet: "Those messy scratch pages turn into four kinds of information, each answering a different question." },
      { title: "Reading Lot Performance", snippet: "Sale price tells you where a lot ended. It does not tell you how it got there, or what to do next." },
    ],
  },
  {
    slug: "gratitude-plan",
    title: "Donor Gratitude and Stewardship",
    subtitle: "A framework for donor trust, stewardship, and long-term revenue",
    blurb:
      "A stewardship framework built on Thank, Show, Invite, with a donor timeline, ten donor tracks, receipt guidance, and plug-and-play templates.",
    cta: "Open the guide",
    sections: [
      { title: "Why Gratitude Needs a System", snippet: "Most organizations are grateful for every gift they receive. Far fewer have a system for saying so." },
      {
        title: "The Gratitude Plan (Thank. Show. Invite.)",
        snippet: "The whole framework fits in three questions. Answer each one for every gift, in this order, and you have the core of a healthy stewardship program.",
      },
      { title: "The Golden Rule of Gratitude", snippet: "To decide how to thank a donor, step outside fundraising for a moment and think about a birthday gift." },
      { title: "The Donor Stewardship Timeline", snippet: "Consistency is everything. Run this sequence for every donor." },
      { title: "How to Thank Different Gift Types", snippet: "The right gratitude, to the right donor, at the right time. Use this after any gala, campaign, or first-time gift." },
    ],
  },
  {
    slug: "event-budget-calculator",
    title: "Event Budget Calculator",
    subtitle: "A planning tool",
    blurb:
      "Type your goal and your guest count. Get a one-page plan for sponsors, tickets, auctions, the paddle raise and games, with a PDF for your planning call.",
    cta: "Open the tool",
    sections: [
      { title: "Your Goal and Your Guests", snippet: "Start with the number you need to raise. Everything else builds from these three boxes." },
      { title: "Your Money Mix", snippet: "Where your money comes from. These starting numbers fit most galas. Change any of them, but keep the total at 100%." },
      { title: "Your Plan", snippet: "One line for each part of the night, a check on your ticket price and your room, and a PDF for your planning call." },
    ],
  },
  {
    slug: "event-goal-builder",
    title: "Revenue Goal Tool",
    subtitle: "Base, stretch, and dream",
    blurb:
      "Enter your tickets, sponsors and giving units, pick the average gift you expect, and get your Base, Stretch and Dream goals with the math shown and a PDF for your planning call.",
    cta: "Open the tool",
    sections: [
      { title: "What You Know", snippet: "Start with the money you can count on before the event: tickets plus sponsors equals what is locked in." },
      { title: "Your Room", snippet: "Giving units are tickets divided by 2. Then pick the average gift you expect, with event data shown as a guide." },
      { title: "Base, Stretch and Dream", snippet: "Three goals with the math shown, ready as a PDF for your planning call." },
    ],
  },
  {
    slug: "event-data-analyzer",
    title: "Event Data Analyzer",
    subtitle: "Reading your results",
    blurb:
      "Put in what happened at your event (revenue, guest roster, clerking sheets and the underbid record) and get back a detailed report on what the data means, ready to download and share with your team.",
    cta: "Open the tool",
    sections: [
      { title: "The Numbers", snippet: "What you set out to raise, and what you actually raised. Leave anything blank that doesn't apply. Blanks are ignored rather than counted as zero." },
      { title: "Live Auction Results", snippet: "The clerking card: what each lot sold for and who won it." },
      { title: "Underbid Record", snippet: "The scratch pages, typed up as they were written: one lot per page, paddle numbers and all." },
      { title: "Paddle Raise", snippet: "The paddle raise tracking sheet. Write the levels as they ended up on the night, not as they were printed." },
      { title: "What Worked, What Didn't", snippet: "Fill this out within 48 hours while the details are still fresh. Skip any row that isn't worth a note." },
      { title: "Your Report", snippet: "This rebuilds itself every time anything above changes, giving you a document you can hand to your board." },
    ],
  },
];

export function getResourceGuide(slug: string): ResourceGuide | undefined {
  return resourceGuides.find((g) => g.slug === slug);
}
