import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { getCityPage } from "@/lib/cityPages";
import { CalendlyButton } from "@/components/CalendlyButton";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";

// Title and description match the live Wix page, which targets city-level
// searches ("Houston benefit auctioneer" and the like). `absolute` skips the
// "| Emily Preble Auctions" suffix so the title stays as Google knows it.
export const metadata: Metadata = pageMetadata({
  path: "/texas-service-areas",
  title: "Texas Benefit Auctioneer | Austin, Houston, Dallas, San Antonio",
  description:
    "Benefit Auctioneer Specialist (BAS), TX License #18523, serving nonprofit galas across Austin, Houston, Dallas, San Antonio, and South Texas.",
  absoluteTitle: true,
});

const regions: { name: string; body: string[]; quote?: { text: string; org: string } }[] = [
  {
    name: "Austin",
    body: [
      "As an Austin-based benefit auctioneer, my work starts long before event night. I join your planning team from your very first committee meeting. Austin's nonprofit community is tight-knit and fast-growing, and its most successful galas share one key trait: a fund-a-need and live auction built on donor psychology, not guesswork. Because I am based right here in town, I can meet with your committee in person whenever you need, with zero travel logistics.",
    ],
  },
  {
    name: "Houston",
    body: [
      "Houston hosts some of the largest benefit galas in Texas, setting a high bar for event fundraising. I partner with Houston-area nonprofits throughout the entire planning cycle to ensure your fund-a-need and live auction are built to surpass your financial goals, not just fill the timeline. My Houston clients include organizations like Family Houston, where I served as gala auctioneer and emcee.",
    ],
    quote: {
      text: "Emily was instrumental in helping us surpass our fundraising goal... she checked in every step of the way and offered helpful suggestions and planning tips to help the event run smoothly.",
      org: "Family Houston",
    },
  },
  {
    name: "San Antonio",
    body: [
      "San Antonio nonprofits often balance ambitious missions against leaner budgets than organizations in Austin or Houston. That reality makes a well-designed fund-a-need and live auction critical to your bottom line. This is where a specialized benefit auctioneer proves invaluable: not by calling rapid bids, but by crafting an appeal that connects guests to your mission and inspires them to give beyond their planned budget.",
    ],
  },
  {
    name: "Dallas",
    body: [
      "Dallas hosts some of the most dynamic benefit galas in Texas, setting a high bar for event fundraising and donor engagement. I partner with North Texas nonprofits throughout the planning cycle to build live auctions and fund-a-need appeals that turn the energy in the room into dollars for your mission. Beyond calling bids on stage, I help your committee structure gift tiers, refine your run-of-show, and inspire guests to invest deeply in your mission.",
    ],
  },
  {
    name: "South Texas",
    body: [
      "South Texas nonprofits, spanning Corpus Christi, the Rio Grande Valley, and Laredo, rarely have local access to an auctioneer who specializes exclusively in charity fundraising. I travel across the region to bring dedicated benefit auction experience to your gala, ensuring you get top-tier strategy wherever your event takes place.",
    ],
  },
];

function cityLink(name: string) {
  const page = getCityPage(name.toLowerCase().replace(/ /g, "-"));
  return page ? `/texas-service-areas/${page.slug}` : null;
}

export default function TexasServiceAreas() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Benefit Auctioneering & Fundraising Consulting in Texas",
    serviceType: "Benefit auctioneer",
    provider: { "@id": `${site.url}/#business` },
    areaServed: [
      { "@type": "City", name: "Austin, TX" },
      { "@type": "City", name: "Houston, TX" },
      { "@type": "City", name: "San Antonio, TX" },
      { "@type": "City", name: "Dallas, TX" },
      { "@type": "City", name: "Corpus Christi, TX" },
      { "@type": "City", name: "Laredo, TX" },
      { "@type": "Place", name: "Rio Grande Valley, TX" },
      { "@type": "State", name: "Texas" },
    ],
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: `${site.url}/texas-service-areas` },
    ],
  };

  return (
    <>
      <JsonLd data={[serviceSchema, breadcrumb]} />

      <section className="pattern-flood py-24 text-cream">
        <div className="mx-auto max-w-4xl px-10">
          <h1 className="display-headline text-5xl md:text-6xl">
            <span className="not-italic">Serving Nonprofits </span>
            <em className="italic">Across Texas</em>
          </h1>
          <p className="mt-8 text-base leading-relaxed text-cream/90">
            I&apos;m a Benefit Auctioneer Specialist (BAS), an advanced National Auction Association
            designation for charity auctions. Fully licensed by the State of Texas (License #18523), I
            call benefit auctions statewide. Based in Austin, I work with
            nonprofits across Texas, delivering full-cycle consulting for every client: fund-a-need
            strategy, procurement guidance, run-of-show development, and post-event analysis.
          </p>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-4xl space-y-16 px-10">
          {regions.map((r) => (
            <article key={r.name}>
              <h2 className="display-headline text-4xl text-coral italic">{r.name}</h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-plum">
                {r.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {cityLink(r.name) && (
                <p className="mt-4 text-base">
                  <Link href={cityLink(r.name)!} className="font-semibold text-plum underline decoration-plum/30 underline-offset-4 hover:decoration-coral">
                    More on working together in {r.name}
                  </Link>
                </p>
              )}
              {r.quote && (
                <figure className="mt-8 text-plum">
                  <blockquote className="display-headline display-headline-upright text-2xl leading-snug">
                    &ldquo;{r.quote.text}&rdquo;
                  </blockquote>
                  <figcaption className="mt-3 text-base font-semibold">{r.quote.org}</figcaption>
                </figure>
              )}
            </article>
          ))}

          <div className="pt-4">
            <CalendlyButton variant="coral" />
          </div>
        </div>
      </section>
    </>
  );
}
