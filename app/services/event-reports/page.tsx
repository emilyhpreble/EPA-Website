import Image from "next/image";
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import { reviewExcerpt } from "@/lib/reviews";

const QUOTE = reviewExcerpt(
  "Laura Queen",
  "From her thoughtful guidance leading up to our event to the unexpected and incredibly valuable post-event analytics, she gave us so much more than we ever anticipated.",
);

// Event Report teaser. Emily's approved copy, word for word. The full sample
// report is her proprietary method: this page shows only these two images and
// the four numbers. All of it comes from one real 2026 Event Report (client name
// kept private), anonymized: names, item details, and the event are changed; the
// numbers are real.

const PATH = "/services/event-reports";
const TITLE = "Post-Event Reports for Nonprofit Galas";
const DESCRIPTION =
  "Every bid, underbid, and table from your gala, turned into a report you can act on within two weeks. See real results from a 2026 gala, shared anonymously.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { url: PATH, title: TITLE, description: DESCRIPTION },
};

// Louize numbers: white for the money and growth, purple for the rates.
const STATS = [
  { value: "$195,600", tone: "text-white", label: "raised live", sub: "from the stage" },
  { value: "45%", tone: "text-plum", label: "of households", sub: "bid or gave" },
  { value: "161%", tone: "text-plum", label: "of stated value", sub: "paid by the room" },
  { value: "+40%", tone: "text-white", label: "paddle raise growth", sub: "over last year" },
];

const BULLETS = [
  "Which bidders lost a live auction item but still raised a paddle (and how to celebrate them)",
  "Which bidders lost and went home without giving (and how to bring them closer)",
  "Which items drew a few bidders and which ones your whole room loved (and how to build next year’s winning lineup)",
  "Who to thank first (and how to make that thank-you unforgettable)",
];

// Global h1-h4 are Louize italic; Emily wants no italics unless she marks them.
const UPRIGHT = { fontStyle: "normal" } as const;

export default function EventReports() {
  const url = `${site.url}${PATH}`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: "Post-Event Reports",
      serviceType: "Benefit auction results and underbidder analysis",
      description: DESCRIPTION,
      url,
      provider: { "@id": `${site.url}/#business` },
      areaServed: { "@type": "Country", name: "United States" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
        { "@type": "ListItem", position: 3, name: "Event Reports", item: url },
      ],
    },
  ];

  return (
    <div className="bg-cream text-plum">
      <JsonLd data={schema} />

      {/* 1. Headline, intro, heat map */}
      <section className="mx-auto max-w-5xl px-6 pt-16 pb-14 md:px-12 md:pt-24 md:pb-20">
        <h1 style={UPRIGHT} className="display-headline text-5xl md:text-7xl">
          Every paddle counts. <br className="hidden md:block" />
          So we <em style={{ fontStyle: "italic" }}>count every paddle</em>.
        </h1>
        <p className="mt-8 max-w-[60ch] text-lg leading-relaxed text-pretty md:text-xl">
          While I call the room, my clerk and ringmen record every bid, every underbid, and every table. Within two
          weeks of your event, that night becomes a report you can act on.
        </p>
        <figure className="mt-12">
        <Image
          src="/images/event-report/where-the-giving-sat-2026.webp"
          alt="Floor plan heat map from a real 2026 gala, shared anonymously. Each of 43 tables is shaded green by what it gave from the stage, from $0 to $34,000, so the strongest tables stand out at a glance."
          width={2024}
          height={1628}
          loading="lazy"
          sizes="(max-width: 1024px) 100vw, 976px"
          className="h-auto w-full"
        />
        <figcaption className="mt-3 text-sm text-muted">Real numbers from a 2026 gala. Names and details changed to protect our client.</figcaption>
        </figure>
      </section>

      {/* 2. Numbers band, live HTML */}
      <section className="bg-olive" aria-labelledby="sample-results">
        <h2 id="sample-results" style={{ ...UPRIGHT, fontFamily: "var(--font-sans)" }} className="px-6 pt-10 text-center text-sm font-semibold text-plum md:pt-12">
          Real results from a 2026 gala
        </h2>
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-12 px-6 pt-8 pb-14 md:grid-cols-4 md:gap-y-0 md:px-12 md:pb-16">
          {STATS.map((s, i) => (
            <div
              key={s.value}
              className={`flex flex-col-reverse items-center text-center ${i > 0 ? "md:border-l md:border-plum/25" : ""}`}
            >
              <dt className="mt-3 text-base leading-snug text-plum">
                <span className="block font-semibold">{s.label}</span>
                <span className="block">{s.sub}</span>
              </dt>
              <dd className={`display-headline display-headline-upright text-5xl leading-none lg:text-6xl ${s.tone}`}>
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 3. Second headline, body, bullets, item page */}
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1fr_0.9fr] md:items-start md:gap-16 md:px-12 md:py-24">
        <div>
          <h2 style={UPRIGHT} className="display-headline text-4xl md:text-5xl">
            Event night raises the money. The report shows you how to <em style={{ fontStyle: "italic" }}>raise more</em>.
          </h2>
          <p className="mt-8 max-w-[60ch] text-lg leading-relaxed text-pretty">
            Within two weeks, you&rsquo;ll have a clear picture of your room, built from every bid, every gift, and
            every table. You&rsquo;ll know:
          </p>
          <ul className="mt-6 divide-y divide-rule border-y border-rule">
            {BULLETS.map((b) => (
              <li key={b} className="flex gap-4 py-4 text-lg leading-relaxed">
                <svg viewBox="0 0 20 20" className="mt-2 h-4 w-4 shrink-0 text-olive" aria-hidden>
                  <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[60ch] text-lg leading-relaxed text-pretty">
            It&rsquo;s your shortcut to stewarding your guests, celebrating your supporters, and raising more all year
            long.
          </p>
        </div>
        <figure>
        <a href="/images/event-report/live-auction-item-2026.webp" target="_blank" rel="noopener" aria-label="Open the live auction item page full size">
        <Image
          src="/images/event-report/live-auction-item-2026.webp"
          alt="Live auction item page from a real 2026 gala, names changed. A seating chart shows where six bidders sat, and a table lists each bidder's paddle raise gift. The item sold at 188% of value, and all five bidders who didn't win still gave in the paddle raise."
          width={1630}
          height={2336}
          loading="lazy"
          sizes="(max-width: 768px) 100vw, 45vw"
          className="h-auto w-full"
        />
        </a>
        <figcaption className="mt-3 text-sm text-muted">From the same gala, names changed. Tap to open full size.</figcaption>
        </figure>
      </section>

      {/* Client words: a verbatim Google review excerpt */}
      <figure className="mx-auto max-w-4xl border-t border-rule px-6 pt-16 pb-16 text-center md:px-12 md:pt-20 md:pb-20">
        <blockquote className="display-headline display-headline-upright text-2xl leading-snug text-plum md:text-4xl">
          &ldquo;{QUOTE.quote}&rdquo;
        </blockquote>
        <figcaption className="mt-8 text-base font-semibold text-plum">
          {QUOTE.author}, {QUOTE.org}
        </figcaption>
      </figure>

      {/* 4. Sample note and the one call to action */}
      <section className="mx-auto max-w-3xl px-6 pb-20 text-center md:px-12 md:pb-28">
        <p className="text-base text-muted">
          Shared anonymously for client confidentiality. Your report goes to your development team only.
        </p>
        <p className="mt-8 text-lg text-plum">Want to see a full sample report?</p>
        <a
          href={site.strategyCall}
          target="_blank"
          rel="noopener"
          data-track="event-report-call"
          className="mt-4 inline-flex items-center justify-center rounded-full text-center bg-coral-button px-7 py-4 sm:px-10 text-sm font-semibold uppercase tracking-wider text-white transition hover:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-plum"
        >
          Book a free strategy call
        </a>
      </section>
    </div>
  );
}
