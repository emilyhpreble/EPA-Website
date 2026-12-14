import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendlyButton } from "@/components/CalendlyButton";
import { JsonLd } from "@/components/JsonLd";
import { cityPages, getCityPage } from "@/lib/cityPages";
import { reviewExcerpt } from "@/lib/reviews";
import { pageMetadata } from "@/lib/seo";
import { servicePages } from "@/lib/servicePages";
import { site } from "@/lib/site";

type Props = { params: Promise<{ city: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return cityPages.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getCityPage((await params).city);
  if (!page) return {};
  return pageMetadata({
    path: `/texas-service-areas/${page.slug}`,
    title: page.metaTitle,
    description: page.metaDescription,
    absoluteTitle: true,
  });
}

// Globals set every h1-h4 in Louize italic. Question headings read better in Albert Sans.
const SANS = { fontFamily: "var(--font-sans), Albert Sans, sans-serif", fontStyle: "normal" } as const;

export default async function CityPageView({ params }: Props) {
  const page = getCityPage((await params).city);
  if (!page) notFound();

  const path = `/texas-service-areas/${page.slug}`;
  const quote = page.testimonial ? reviewExcerpt(page.testimonial.author, page.testimonial.excerpt) : null;
  const otherCities = cityPages.filter((c) => c.slug !== page.slug);
  // Service taglines mark italics with [brackets]; here they read as plain sentences.
  const services = [
    ...servicePages.map((sp) => ({
      href: `/services/${sp.slug}`,
      title: sp.title,
      line: sp.tagline.replace(/[[\]]/g, ""),
    })),
    {
      href: "/services/event-reports",
      title: "Post-Event Reports",
      line: "Every bid, underbid, and table, turned into a report you can act on.",
    },
  ];

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Benefit auctioneer in ${page.city}, TX`,
      serviceType: "Benefit auctioneer",
      description: page.metaDescription,
      url: `${site.url}${path}`,
      provider: { "@id": `${site.url}/#business` },
      areaServed: page.nearby.map((name) => ({ "@type": "City", name })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer.join(" ") },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Service Areas", item: `${site.url}/texas-service-areas` },
        { "@type": "ListItem", position: 3, name: page.city, item: `${site.url}${path}` },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={schema} />

      {/* HERO */}
      <section className="pattern-flood py-24 text-cream">
        <div className="mx-auto max-w-4xl px-10">
          <h1 className="display-headline text-5xl md:text-6xl">
            <span className="not-italic">{page.headline.upright}</span>
            <em className="italic">{page.headline.italic}</em>
          </h1>
          <div className="mt-8 space-y-4 text-base leading-relaxed text-cream/90">
            {page.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-10">
            <CalendlyButton variant="cream" />
          </div>
        </div>
      </section>

      {/* LOCAL PROOF + APPROACH */}
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-4xl space-y-16 px-10">
          {page.clients && page.clients.length > 0 && (
            <div>
              <h2 className="display-headline text-4xl text-plum">{page.clientsTitle}</h2>
              <ul className="mt-8 grid border-t border-plum/20 sm:grid-cols-2 sm:gap-x-12">
                {page.clients.map((c) => (
                  <li
                    key={c}
                    className="display-headline display-headline-upright border-b border-plum/20 py-4 text-2xl leading-snug text-plum"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h2 className="display-headline text-4xl text-plum">{page.section.title}</h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-plum">
              {page.section.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div>
            <h2 className="display-headline text-4xl text-plum">How I can help</h2>
            <ul className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2">
              {services.map((s) => (
                <li key={s.href} className="border-t border-plum/20 pt-5">
                  <Link
                    href={s.href}
                    className="text-lg font-semibold text-plum underline decoration-plum/30 underline-offset-4 hover:decoration-coral"
                  >
                    {s.title}
                  </Link>
                  <p className="mt-2 text-base leading-relaxed text-plum">{s.line}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      {quote && (
        <section className="bg-cream-light">
          <figure className="mx-auto max-w-4xl px-6 py-20 text-center md:px-12">
            <blockquote className="display-headline display-headline-upright text-2xl leading-snug text-plum md:text-4xl">
              &ldquo;{quote.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-8 text-base font-semibold text-plum">
              {quote.author}{quote.org ? `, ${quote.org}` : ""}
            </figcaption>
          </figure>
        </section>
      )}

      {/* QUESTIONS */}
      <section className={quote ? "bg-cream" : "bg-cream-light"}>
        <div className="mx-auto max-w-4xl px-10 py-20">
          <h2 className="display-headline text-4xl text-plum md:text-5xl">
            <span className="not-italic">{page.city} </span>
            <em className="italic">questions</em>
          </h2>
          <div className="mt-10 divide-y divide-plum/20 border-y border-plum/20">
            {page.faqs.map((f) => (
              <details key={f.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-semibold text-plum marker:hidden">
                  <h3 style={SANS} className="font-semibold">{f.question}</h3>
                  <svg viewBox="0 0 20 20" className="mt-1 h-5 w-5 shrink-0 text-coral-dark transition-transform group-open:rotate-45" aria-hidden>
                    <path d="M10 3v14M3 10h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </summary>
                <div className="mt-4 space-y-3 text-base leading-relaxed text-plum">
                  {f.answer.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </details>
            ))}
          </div>
          <p className="mt-10 text-base text-plum">
            Also serving{" "}
            {otherCities.map((c, i) => (
              <span key={c.slug}>
                <Link href={`/texas-service-areas/${c.slug}`} className="font-semibold underline decoration-plum/30 underline-offset-4 hover:decoration-coral">
                  {c.city}
                </Link>
                {i < otherCities.length - 2 ? ", " : i === otherCities.length - 2 ? ", and " : ""}
              </span>
            ))}
            , plus{" "}
            <Link href="/texas-service-areas" className="font-semibold underline decoration-plum/30 underline-offset-4 hover:decoration-coral">
              all of Texas
            </Link>
            .
          </p>
          <div className="mt-10">
            <CalendlyButton variant="coral" />
          </div>
        </div>
      </section>
    </>
  );
}
