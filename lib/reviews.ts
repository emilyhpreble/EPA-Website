// Emily's Google reviews, word for word, as posted on her Google Business
// Profile (all 13, read 2026-12-10). Service pages quote short excerpts from
// these; reviewExcerpt() refuses any excerpt that isn't in the review verbatim.

export type Review = { author: string; org?: string; text: string };

export const reviews: Review[] = [
  {
    author: "Laura Queen",
    org: "Chelsea Hicks Foundation",
    text: `Over the years, we’ve worked with many auctioneers, but in Emily Preble, we truly found a shining star!

Onstage, Emily was captivating and engaging, with just the right amount of humor and a natural ability to connect with our audience and draw people in. Our guests absolutely raved about her!

What impressed us most, however, was everything Emily brought to the table beyond the stage. In all our years of hosting fundraising events, we’ve never had an auctioneer take the time to truly invest in our mission, understand our donors, and embrace the heart of what we do as a nonprofit.

Emily has an incredible gift for making an event shine in areas you didn’t even realize needed polishing. From her thoughtful guidance leading up to our event to the unexpected and incredibly valuable post-event analytics, she gave us so much more than we ever anticipated. We walked away not only having had a wonderful event but also with a fresh perspective and valuable insights for the future.

What meant the most to us was that Emily made our event feel as important to her as it was to us. That level of genuine investment is something I’ve never experienced with an auctioneer before.

Emily is one of those rare finds who brings more to the experience than you ever knew was possible. She didn’t just exceed our expectations; she changed our perspective on what an auctioneer can bring to a nonprofit and its mission.`,
  },
  {
    author: "Michelle Luu-George",
    org: "Atkinson Elementary PTA",
    text: `We cannot say enough wonderful things about Emily—she truly went above and beyond for our event. From the very beginning, she invested her time in multiple consultation calls, offering thoughtful guidance and helpful advice that made a huge difference in our planning process—especially since this was our first time organizing an event of this size. We felt supported every step of the way.

On the night of the auction, Emily was everything you could hope for in an auctioneer—engaging, warm, and genuinely funny. She created an atmosphere that put everyone at ease, especially since many of our guests were attending their first auction. She had an incredible ability to read the room; when bidding started to feel too fast, she instinctively slowed things down and made the experience fun and accessible for everyone.

Her work during the paddle raise was especially meaningful. She had taken the initiative to connect with teachers and parents ahead of time, weaving their stories into the moment. It was heartfelt, moving, and incredibly effective—you could feel the shift in the room as more and more guests were inspired to participate.

Thanks in large part to Emily’s expertise and heart, we raised more money than we ever have before for our school. We absolutely loved working with her and truly can’t imagine our event without her. In fact, the overwhelming feedback from our guests was that she was one of the highlights of the night—and something they wouldn’t change. We are so grateful for her talent, care, and dedication. Highly, highly recommend!`,
  },
  {
    author: "Edith Rodriguez",
    org: "She is Society",
    text: `Emily was an absolute game changer for our She is Society 10-year celebration! This was only our third annual gala, and with her guidance and incredible talent as our auctioneer, we raised the most we have ever raised!

Beautiful, funny, engaging, and full of energy, Emily brought something truly special to the evening. She made our auction and giving moments exciting and entertaining, and we received so much feedback from guests who named her one of the highlights of the event.

Her impact began long before she stepped on stage. Emily taught me so much about structuring our program, creating a smooth run of show, and making the most of our time with our guests. Her experience helped us feel prepared and confident, and her ability to connect with the room made the evening unforgettable.

We are so grateful we found Emily and already look forward to bringing her back to San Antonio! If you want an auctioneer who will help you prepare, bring your event to life, and inspire generosity, we cannot recommend her highly enough!`,
  },
  {
    author: "Latoya Jackson",
    org: "Tennis Ball, Portland",
    text: `Emily was absolutely incredible as our auctioneer at Tennis Ball in Portland! she brought amazing energy, kept the room engaged, and made the entire auction feel fun, seamless, and exciting. She was a huge part of the night's success, and we'd work with her again in a heartbeat!`,
  },
  {
    author: "Sabina Corrigan",
    org: "Family Houston",
    text: `Working with Emily Preble as an event emcee and auctioneer for a gala was a dream! Our fundraising event was a huge success and Emily was instrumental is helping us surpass reach our fundraising goal. From the start, Emily invested herself the mission of our organization and made personal connections to help her tell our story, connect to our gala guests, and lead a successful live auction and paddle raise. She was not only a true professional, but brought humor and heart to our event. Our guests loved her! From an event planning perspective, she checked in every step of the way and offered helpful suggestions and planning tips to help the event run smoothly. I’d gladly work with Emily again and again!`,
  },
  {
    author: "hunter12555",
    text: `Emily did an outstanding job supporting our 2026 fundraiser. She became truly invested in our nonprofit work, took time to listen to stories, understand our impact, and thoughtfully plan each step of the evening. She led our fundraising efforts with passion, charisma, and genuine heart.

We cannot recommend Emily highly enough. She understands that mission comes first and treated both the event and our audience with exceptional care and professionalism. Thank you, Emily, for elevating our night and helping us move our mission forward.`,
  },
  {
    author: "Brenda Hull",
    org: "Santa Cruz",
    text: `We had the absolute BEST experience working with Emily Preble! From our very first meeting, she made the entire process feel easy, exciting, and completely manageable. She took the time to truly listen to our story and understand who we are and why we were hosting our event. That care and attention made all the difference.

During the event, Emily was the perfect balance of energetic and professional. She brought incredible enthusiasm without ever feeling pushy or over-the-top. She read the room beautifully, connected with our guests, and communicated our mission in a way that genuinely resonated with everyone there.

Not only was she a joy to work with, but she also helped us raise more money than we ever thought possible. Our guests truly enjoyed her, and we are so grateful for the impact she made on our event's success.

If you're considering working with Emily—do it! She is outstanding at what she does.`,
  },
  {
    author: "Mel Safi",
    org: "Bear Creek Elementary PTA",
    text: `We truly feel like we hit the jackpot when we found Emily Preble. Her performance on the night of our gala was nothing short of legendary, but the support she gave us in the months leading up to the event was what really blew us away.
As a first-year gala team, we were flying blind, and Emily was there every step of the way. She offered expert strategy and helped us structure our live AND silent auction items for maximum impact. She acted as a true consultant for our success, and by the time she stepped on stage, she felt like a part of our Bear Creek family.
On the night of the event, she was a total star. She has an incredible ability to command a rowdy room with grace, wit, and infectious energy. She turned our paddle raise into a heartfelt community moment that blew our goals out of the water, helping us raise well beyond our optimistic goals. Emily is professional, intuitive, and a master of her craft. If you want your event to feel seamless and your fundraising to break records, hire her immediately!`,
  },
  {
    author: "Taylor Weidman",
    org: "Bear Creek Elementary PTA",
    text: `Emily is kind, professional, beautiful, funny- the total package! She is so knowledgeable on all things auction related, and helped our PTA rock our first ever gala and live auction! I cannot recommend her enough. She has been so supportive and wonderful since day one. If you are looking for an auctioneer who truly takes the time to get to know your needs and goals, look no further! Emily has become a part of our PTA family and we can’t wait to work with her again for our next live auction. Thank you for setting us up for success, Emily!`,
  },
  {
    author: "Lauren O'Connor",
    org: "Under the Same Sky",
    text: `Emily was an absolutely fantastic auctioneer for our event, Under the Same Sky! She did an amazing job working the room and engaging everyone in the auction. Her energy and enthusiasm kept guests involved and excited, which made the experience so much fun for everyone. Because of her skill and presence, we were able to raise some much-needed funds for our cause. We’re so grateful for her and would highly recommend her for any event!`,
  },
  {
    author: "Pamela Raines",
    org: "Veterans Day Golf Classic",
    text: `🎉 Huge thanks to Emily Preble! 🎉 Emily’s unmatched energy and enthusiasm totally lit up our Veterans Day Golf Classic! She tailored her approach to our mission and audience, connected with attendees, and handled every detail seamlessly…a true pro.  Thanks to Emily, we crushed our fundraising goals to support Veterans💙 If you’re looking for an auctioneer who brings passion, professionalism, foresight, and results…Emily is the one!`,
  },
  {
    author: "Cindy Long",
    text: `Emily was great to work with, and she and her team did a stellar job on the night of our fundraising event.  I look forward to working with Emily Preble Auctions again!`,
  },
  {
    author: "Dan Siefken",
    org: "Abundant Life Foundation",
    text: `We hired Emily as MC and auctioneer for our 2026 Abundant Life Foundation gala, An Immersive Night in Roatán.  We couldn't have asked for a better partner.

Emily's work started months before the event. She helped us design our run of show and plan our fundraising activities. Her advice was wise and practical, and she gave it with excellent humor, which is rare these days.

On the night, she spent the cocktail hour talking with our guests and getting to know them. That made a real difference later. When she asked the room to give, people already felt comfortable with her and trusted her. Her live auction was fun and full of energy, and she kept the bidding going without ever making guests feel pressured. She led our Paddles Up appeal with real heart, linking each ask back to the families and kids we serve in Roatán, Honduras.

With Emily's help, this was the most money we have ever raised at our gala. Those funds will go to affordable housing, literacy, and education programs in Roatán.

Emily is professional, warm, well prepared, and a joy to work with. She clearly cares about the causes she supports. If you're planning a fundraising gala or benefit auction, I highly recommend her. We're already hoping to work with her again next year!

Dan Siefken, Executive Director, Abundant Life Foundation`,
  },
];

/**
 * A verbatim excerpt from one review. Parts may be joined with " … " to skip
 * words, but each part must appear word for word, in the review's order.
 * Throws (and fails the build) otherwise.
 */
export function reviewExcerpt(author: string, excerpt: string) {
  const review = reviews.find((r) => r.author === author);
  if (!review) throw new Error(`No review from ${author}`);
  let from = 0;
  for (const part of excerpt.split(" … ")) {
    const at = review.text.indexOf(part, from);
    if (at === -1)
      throw new Error(`Excerpt is not word for word from ${author}'s review: ${part}`);
    from = at + part.length;
  }
  return { author: review.author, org: review.org, quote: excerpt };
}
