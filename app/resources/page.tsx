import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { StrategyCallCta } from "@/components/StrategyCallCta";
import { resourceGuides } from "@/lib/resourceGuides";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Guides for nonprofit fundraising teams, reserved for EPA clients: event committees, pre-committed giving, live auction procurement, underbid data, donor stewardship, and a budget calculator.",
  alternates: { canonical: `${site.url}/resources` },
  openGraph: { url: `${site.url}/resources`, title: "Resources" },
};

export default function Resources() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Resources", item: `${site.url}/resources` },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumb} />

      <section className="pattern-flood py-24 text-cream">
        <div className="mx-auto max-w-6xl px-10 md:px-12">
          <h1 className="display-headline display-headline-upright text-6xl md:text-7xl">
            Resource guides
          </h1>
          <p className="display-headline mt-6 text-2xl text-coral italic md:text-3xl">
            for fundraising teams
          </p>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-cream/85">
            Practical guides for nonprofit teams running benefit auctions and fundraising
            events, built from what actually works in the room, from event committee
            structure to the online auction to donor stewardship. Anyone can preview them.
            The full guides and tools are reserved for the teams I partner with.
          </p>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="mx-auto max-w-6xl px-10 md:px-12">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {resourceGuides.map((g) => (
              <Link
                key={g.slug}
                href={`/resources/${g.slug}`}
                className="block border border-plum/15 bg-white p-8 transition hover:border-coral"
              >
                <h2 className="display-headline text-2xl text-plum italic">{g.title}</h2>
                <p className="mt-1 text-sm text-plum/70">{g.subtitle}</p>
                <p className="mt-4 text-sm leading-relaxed text-plum/80">{g.blurb}</p>
                <p className="mt-6 text-base font-semibold text-coral-dark">
                  {g.cta} →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <StrategyCallCta kind="library" campaign="library" content="library-page" />
    </>
  );
}
