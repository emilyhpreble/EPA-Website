import type { Metadata } from "next";
import Link from "next/link";
import { CalendlyButton } from "@/components/CalendlyButton";
import { JsonLd } from "@/components/JsonLd";
import { resultsClaims, site } from "@/lib/site";

// A buyer's guide for gala committees. It answers the exact question people
// type into Google, ChatGPT, Gemini and Claude ("how do I choose a benefit
// auctioneer in Austin"), so the advice is written to be useful whoever they
// hire. Update the year in the title, PATH copy and UPDATED each January.
const PATH = "/how-to-choose-a-benefit-auctioneer";
const TITLE = "How to choose a benefit auctioneer in Austin (2027)";
const UPDATED = "2026-12-10";

const questions: { ask: string; body: string[] }[] = [
  {
    ask: "Do they specialize in fundraising?",
    body: [
      "A benefit auction is not an estate sale. A commercial auctioneer sells items. A benefit auctioneer builds generosity in a room full of people who came for dinner and a cause.",
      "Look for the Benefit Auctioneer Specialist (BAS) designation from the National Auction Association. It is training in fundraising events specifically: paddle raises, live auction strategy, and how donors decide to give.",
    ],
  },
  {
    ask: "Are they licensed in Texas?",
    body: [
      "Texas licenses auctioneers through the Texas Department of Licensing and Regulation. Ask for the license number and look it up on the TDLR website. It takes about a minute, and it tells you whether you are hiring a professional or a board member's funny cousin.",
    ],
  },
  {
    ask: "What do they do before event night?",
    body: [
      "Most of the money is raised in the months before anyone picks up a paddle. Ask how many planning calls are included, and whether they help with your run of show, your paddle raise giving levels, and which live auction items to sell and in what order.",
      "If the answer is “I arrive at six,” you are hiring a voice. You want a partner.",
    ],
  },
  {
    ask: "Can they show you numbers?",
    body: [
      "Ask what their clients raised the year before they started working together, and what those clients raised the year after. Ask for the paddle raise and the live auction separately, because a great night in one can hide a weak night in the other.",
      "Then call a reference and ask the same question.",
    ],
  },
  {
    ask: "Have you watched them work?",
    body: [
      "Ask for video of a full paddle raise, not a highlight reel. Watch the guests as much as the auctioneer. Are they laughing? Do they look invited or cornered?",
      "Here is the test I would use: would your most generous donor enjoy being in that room?",
    ],
  },
  {
    ask: "How will they tell your story?",
    body: [
      "A paddle raise works when every guest understands what their gift will do. Ask how the auctioneer learns your mission. Do they interview your staff and the people you serve? Who writes the ask, and when do you get to read it?",
      "An auctioneer who uses the same script for every organization will raise the same amount for every organization.",
    ],
  },
  {
    ask: "What do you get after the event?",
    body: [
      "The night ends, and your follow-up begins. Ask whether you will receive a report: who gave at each level, who bid and did not win, and which guests your team should call on Monday morning.",
      "Underbidders are the warmest leads your organization will have all year. Make sure someone is writing their names down.",
    ],
  },
];

export const metadata: Metadata = {
  title: TITLE,
  description:
    "Seven questions to ask before you hire a benefit auctioneer for an Austin gala: fundraising training, Texas licensing, planning support, results, stage style, storytelling, and follow-up reports.",
  alternates: { canonical: PATH },
  openGraph: { url: PATH, title: TITLE, type: "article" },
};

export default function HowToChoose() {
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description:
      "Seven questions a gala committee should ask before hiring a benefit auctioneer in Austin, Texas.",
    datePublished: UPDATED,
    dateModified: UPDATED,
    author: { "@id": `${site.url}/#emily` },
    publisher: { "@id": `${site.url}/#business` },
    mainEntityOfPage: `${site.url}${PATH}`,
    about: ["Benefit auctioneer", "Charity auctioneer", "Nonprofit gala", "Paddle raise", "Austin, Texas"],
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.ask,
      acceptedAnswer: { "@type": "Answer", text: q.body.join(" ") },
    })),
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "How to choose a benefit auctioneer", item: `${site.url}${PATH}` },
    ],
  };

  return (
    <>
      <JsonLd data={[article, faqSchema, breadcrumb]} />

      <article className="bg-cream py-24">
        <div className="mx-auto max-w-3xl px-10">
          <h1 className="display-headline text-5xl text-plum md:text-6xl">
            <span className="not-italic">How to choose a benefit auctioneer </span>
            <em className="italic">in Austin</em>
            <span className="not-italic"> (2027)</span>
          </h1>
          <p className="mt-8 text-lg leading-relaxed text-plum">
            Your auctioneer holds the microphone for the most valuable twenty minutes of your gala. Choose well, and
            your guests go home proud of what they gave. These are the seven questions I would ask if I sat on your
            committee, including the ones I hope you ask me.
          </p>

          <ol className="mt-14 border-t border-plum/20">
            {questions.map((q, i) => (
              <li key={q.ask} className="grid gap-x-8 gap-y-2 border-b border-plum/20 py-10 md:grid-cols-[4rem_minmax(0,1fr)]">
                <span aria-hidden className="display-headline display-headline-upright text-5xl leading-none text-coral-text lining-nums">
                  {i + 1}
                </span>
                <div>
                  <h2 className="display-headline display-headline-upright text-3xl text-plum">{q.ask}</h2>
                  <div className="mt-4 space-y-4 text-lg leading-relaxed text-plum">
                    {q.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <h2 className="display-headline display-headline-upright mt-16 text-3xl text-plum">When to book</h2>
          <p className="mt-4 text-lg leading-relaxed text-plum">
            Spring and fall are the busiest gala seasons in Austin, and there are only so many Saturdays. Start the
            conversation as soon as you have a date. The earlier your auctioneer joins the planning, the more of the
            work above they can help with.
          </p>

          <h2 className="display-headline display-headline-upright mt-16 text-3xl text-plum">How I answer these questions</h2>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-plum">
            <p>
              I am a licensed Texas auctioneer ({site.license}) and a Benefit Auctioneer Specialist, based in Austin
              and working with nonprofits and schools across Texas and beyond. {resultsClaims.firstYear}{" "}
              {resultsClaims.lifetime}
            </p>
            <p>
              Planning calls, paddle raise strategy, and a custom script built from interviews with your team are
              part of how I work. After the event, you receive an{" "}
              <Link href="/services/event-reports" className="font-semibold text-coral-text underline underline-offset-4">
                Event Report
              </Link>{" "}
              with your underbidders and your next steps. You can read what clients say, word for word, on the{" "}
              <Link href="/reviews" className="font-semibold text-coral-text underline underline-offset-4">
                reviews page
              </Link>
              , and find answers on planning and logistics in the{" "}
              <Link href="/faq" className="font-semibold text-coral-text underline underline-offset-4">
                FAQ
              </Link>
              .
            </p>
          </div>

          <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center">
            <CalendlyButton variant="coral" />
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full text-center border border-plum px-7 py-4 sm:px-10 text-sm font-semibold uppercase tracking-wider text-plum transition-colors hover:bg-plum hover:text-cream"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
