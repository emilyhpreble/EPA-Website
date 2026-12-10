import type { Metadata } from "next";
import { CalendlyButton } from "@/components/CalendlyButton";
import { JsonLd } from "@/components/JsonLd";
import { reviews } from "@/lib/reviews";
import { site } from "@/lib/site";

// Every Google review, word for word, in plain server-rendered HTML. The
// Google widget on the home page loads with JavaScript, which AI crawlers
// (GPTBot, ClaudeBot, PerplexityBot) don't run, so to them it is blank.
// This page is what they read when they check what clients say.
export const metadata: Metadata = {
  title: "Client Reviews",
  description: `${reviews.length} five-star Google reviews of Emily Preble, benefit auctioneer in Austin, TX, from nonprofits, schools, and foundations she has partnered with on galas, live auctions, and fund-a-need appeals.`,
  alternates: { canonical: "/reviews" },
  openGraph: { url: "/reviews", title: "Client Reviews" },
};

export default function Reviews() {
  const reviewSchemas = reviews.map((r) => ({
    "@context": "https://schema.org",
    "@type": "Review",
    itemReviewed: { "@id": `${site.url}/#business` },
    reviewRating: { "@type": "Rating", ratingValue: 5, bestRating: 5 },
    reviewBody: r.text,
    author: { "@type": "Person", name: r.author },
    ...(r.org ? { publisher: { "@type": "Organization", name: r.org } } : {}),
  }));

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Reviews", item: `${site.url}/reviews` },
    ],
  };

  return (
    <>
      <JsonLd data={[...reviewSchemas, breadcrumb]} />

      <section className="bg-cream py-24">
        <div className="mx-auto max-w-3xl px-10">
          <h1 className="display-headline text-5xl text-plum md:text-6xl">
            <span className="not-italic">Client </span>
            <em className="italic">Reviews</em>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-plum">
            {reviews.length} reviews, all five stars, copied word for word from{" "}
            <a
              href={site.profiles.googleBusiness}
              className="font-semibold text-coral-text underline underline-offset-4"
              target="_blank"
              rel="noopener noreferrer"
            >
              my Google Business Profile
            </a>
            .
          </p>

          <div className="mt-12 divide-y divide-plum/20 border-y border-plum/20">
            {reviews.map((r) => (
              <figure key={r.author} className="py-10">
                <blockquote className="space-y-4 text-base leading-relaxed text-plum">
                  {r.text.split(/\n\s*\n/).map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                </blockquote>
                <figcaption className="mt-5 text-sm font-semibold uppercase tracking-wide text-plum">
                  {r.author}
                  {r.org ? <span className="font-normal normal-case tracking-normal text-plum/70">, {r.org}</span> : null}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-14">
            <CalendlyButton variant="coral" />
          </div>
        </div>
      </section>
    </>
  );
}
