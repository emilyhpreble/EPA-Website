import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HoneybookForm } from "@/components/HoneybookForm";
import { JsonLd } from "@/components/JsonLd";
import { getResourceGuide } from "@/lib/resourceGuides";
import { getServicePage, servicePages } from "@/lib/servicePages";
import { site } from "@/lib/site";
import { reviewExcerpt } from "@/lib/reviews";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getServicePage((await params).slug);
  if (!page) return {};
  const path = `/services/${page.slug}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: path },
    openGraph: { url: path, title: page.metaTitle, description: page.metaDescription },
  };
}

// Globals set every h1-h4 in Louize italic (unlayered, so utilities lose).
// Small step and question headings read better in Albert Sans.
const SANS = { fontFamily: "var(--font-sans), Albert Sans, sans-serif", fontStyle: "normal" } as const;

// Emily marks italics in copy with [square brackets]. Bracketed words are
// italic; everything else stays upright, even inside italic display type.
// Nothing outside brackets is ever italic (Emily, 2026-12-09).
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\])/).map((part, i) =>
        part.startsWith("[") && part.endsWith("]") ? (
          <em key={i} className="italic">
            {part.slice(1, -1)}
          </em>
        ) : (
          <span key={i} className="not-italic">
            {part}
          </span>
        ),
      )}
    </>
  );
}

const plain = (text: string) => text.replace(/\[([^\]]+)\]/g, "$1");

const CITIES = ["Austin", "Houston", "Dallas", "San Antonio", "South Texas"];

export default async function ServicePage({ params }: Props) {
  const page = getServicePage((await params).slug);
  if (!page) notFound();

  const url = `${site.url}/services/${page.slug}`;
  const quote = reviewExcerpt(page.testimonial.author, page.testimonial.excerpt);
  const quoteText = quote.quote;
  const voices = (page.voices ?? []).map((v) => reviewExcerpt(v.author, v.excerpt));
  const guides = page.guides.map(getResourceGuide).filter((g) => !!g);
  const others = servicePages.filter((p) => p.slug !== page.slug);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: page.title,
      serviceType: page.serviceType,
      description: plain(page.lead),
      url,
      provider: { "@id": `${site.url}/#business` },
      areaServed: [
        ...CITIES.map((name) => ({ "@type": "Place", name })),
        { "@type": "Country", name: "United States" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${page.title}: what's included`,
        itemListElement: page.included.map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: plain(f.answer.join(" ")) },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
        { "@type": "ListItem", position: 3, name: page.title, item: url },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={schema} />

      {/* HERO: the promise, the person, one coral action */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-[1.1fr_0.9fr] md:gap-16 md:px-12 md:py-24">
          <div>
            <h1 className="display-headline text-5xl text-plum md:text-7xl">
              <Rich text={page.title} />
            </h1>
            <p className="display-headline mt-5 text-2xl text-coral-dark md:text-3xl">
              <Rich text={page.tagline} />
            </p>
            <p className="mt-8 max-w-[60ch] text-lg leading-relaxed text-plum text-pretty">
              <Rich text={page.lead} />
            </p>
            <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center">
              <a
                href={site.strategyCall}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center rounded-full text-center bg-coral-button px-7 py-4 sm:px-10 text-sm font-semibold uppercase tracking-wider text-white transition hover:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-plum"
              >
                Book a free strategy call
              </a>
              <a
                href="#inquire"
                className="text-base font-semibold text-plum underline decoration-plum/30 underline-offset-[6px] hover:decoration-plum"
              >
                Or send me your event details
              </a>
            </div>
          </div>
          <div className={`relative ${page.inset ? "mb-10 ml-10 md:mb-12 md:ml-0" : ""}`}>
            <div className="relative aspect-[4/5] overflow-hidden bg-plum">
              <Image
                src={page.image.src}
                alt={page.image.alt}
                fill
                priority
                quality={85}
                sizes="(max-width: 768px) 100vw, 45vw"
                className={`object-cover ${page.image.position}`}
              />
            </div>
            {page.inset && (
              <div className="absolute -bottom-10 -left-10 aspect-square w-[44%] overflow-hidden border-[6px] border-cream bg-plum md:-bottom-12 md:-left-16 md:border-8">
                <Image
                  src={page.inset.src}
                  alt={page.inset.alt}
                  fill
                  quality={85}
                  sizes="(max-width: 768px) 45vw, 20vw"
                  className={`object-cover ${page.inset.position}`}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* RESULTS: headline figures, one coral lead, the rest in plum */}
      {page.stats && page.stats.length > 0 && (
        <section className="border-y border-rule bg-cream-light" aria-labelledby="stats-heading">
          <div className="mx-auto max-w-7xl px-6 py-16 md:px-12 md:py-20">
            <h2 id="stats-heading" className="display-headline text-4xl text-plum text-balance md:text-5xl">
              <Rich text={page.statsTitle ?? "By the numbers"} />
            </h2>
            {page.statsIntro && (
              <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-plum text-pretty">
                <Rich text={page.statsIntro} />
              </p>
            )}
            <dl className={`mt-10 grid grid-cols-1 divide-y divide-rule border-y border-rule ${page.stats.length === 3 ? "md:grid-cols-3 md:divide-x md:divide-y-0" : "sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"}`}>
              {page.stats.map((s, i) => (
                <div
                  key={s.value}
                  className={`flex flex-col-reverse justify-end gap-3 py-8 sm:px-6 lg:py-10 ${page.stats!.length === 4 && i % 2 === 1 ? "sm:border-l sm:border-rule lg:border-l-0" : ""} ${page.stats!.length === 4 && i > 1 ? "sm:border-t sm:border-rule lg:border-t-0" : ""} ${i === 0 ? "sm:pl-0" : ""}`}
                >
                  <dt className="max-w-[28ch] text-base leading-snug text-plum text-pretty">{s.label}</dt>
                  <dd
                    className={`display-headline display-headline-upright text-6xl leading-none md:text-7xl ${i === 0 ? "text-coral" : "text-plum"}`}
                  >
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
            {page.statsNote && <p className="mt-6 text-sm text-muted">{page.statsNote}</p>}
          </div>
        </section>
      )}

      {/* PROMISE: the one dark moment */}
      <section className="pattern-flood text-cream">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center md:px-12 md:py-32">
          <h2 className="display-headline text-4xl md:text-6xl">
            <Rich text={page.promise.headline} />
          </h2>
          <p className="mx-auto mt-8 max-w-[62ch] text-lg leading-relaxed text-cream/90 text-pretty">
            <Rich text={page.promise.body} />
          </p>
        </div>
      </section>

      {/* PROCESS: an ordered sequence, so the numbers carry meaning */}
      <section className="bg-cream-light">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[0.8fr_1.2fr] md:gap-20 md:px-12 md:py-28">
          <h2 className="display-headline text-4xl text-plum md:sticky md:top-28 md:self-start md:text-5xl">
            <Rich text={page.stepsTitle} />
          </h2>
          <ol className="divide-y divide-rule border-y border-rule">
            {page.steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-4 py-8 md:grid-cols-[4rem_1fr]">
                <span className="display-headline display-headline-upright text-3xl text-coral md:text-4xl" aria-hidden>
                  {i + 1}
                </span>
                <div>
                  <h3 style={SANS} className="text-xl font-semibold text-plum">{s.title}</h3>
                  <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-plum text-pretty">
                    <Rich text={s.body} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* INCLUDED + GUIDES */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 py-20 md:grid-cols-2 md:gap-20 md:px-12 md:py-28">
          <div>
            <h2 className="display-headline text-4xl text-plum md:text-5xl">
              <Rich text="What’s included" />
            </h2>
            <ul className="mt-10 divide-y divide-rule border-y border-rule">
              {page.included.map((item) => (
                <li key={item} className="flex gap-4 py-4 text-lg text-plum">
                  <svg viewBox="0 0 20 20" className="mt-1.5 h-4 w-4 shrink-0 text-olive" aria-hidden>
                    <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="display-headline text-4xl text-plum md:text-5xl">
              <Rich text="Start with a free guide" />
            </h2>
            <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-plum">
              Planning on your own for now? Check out these guides to get you started.
            </p>
            <ul className="mt-8 space-y-6">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/resources/${g.slug}`} className="group block">
                    <span className="text-lg font-semibold text-plum underline decoration-plum/30 underline-offset-[6px] group-hover:decoration-coral">
                      {g.title}
                    </span>
                    <span className="mt-1 block text-base text-muted">{g.blurb}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PROOF */}
      {quoteText && quote && (
        <section className="bg-olive">
          <figure className="mx-auto max-w-4xl px-6 py-20 text-center md:px-12 md:py-28">
            <blockquote className={`display-headline display-headline-upright leading-snug text-plum ${quoteText.length > 400 ? "text-xl md:text-3xl" : "text-2xl md:text-4xl"}`}>
              &ldquo;{quoteText}&rdquo;
            </blockquote>
            <figcaption className="mt-8 text-base font-semibold text-plum">
              {quote.author}{quote.org ? `, ${quote.org}` : ""}
            </figcaption>
          </figure>
          {voices.length > 0 && (
            <div className="mx-auto max-w-6xl px-6 pb-20 md:px-12 md:pb-28">
              <ul className="grid gap-x-16 gap-y-12 md:grid-cols-2">
                {voices.map((v) => (
                  <li key={v.author} className="border-t border-plum/30 pt-6">
                    <figure>
                      <blockquote className="text-lg leading-relaxed text-plum text-pretty">&ldquo;{v.quote}&rdquo;</blockquote>
                      <figcaption className="mt-4 text-base font-semibold text-plum">
                        {v.author}{v.org ? `, ${v.org}` : ""}
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* QUESTIONS */}
      <section className="bg-cream-light">
        <div className="mx-auto max-w-3xl px-6 py-20 md:px-12 md:py-28">
          <h2 className="display-headline text-4xl text-plum md:text-5xl">
            <Rich text="Questions planners ask" />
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
                    <p key={p}>
                      <Rich text={p} />
                    </p>
                  ))}
                </div>
              </details>
            ))}
          </div>
          <p className="mt-10 text-base text-plum">
            Also part of a full partnership:{" "}
            {others.map((o, i) => (
              <span key={o.slug}>
                <Link href={`/services/${o.slug}`} className="font-semibold underline decoration-plum/30 underline-offset-4 hover:decoration-coral">
                  {o.title}
                </Link>
                {i === 0 ? " and " : "."}
              </span>
            ))}{" "}
            <Link href="/services" className="underline decoration-plum/30 underline-offset-4 hover:decoration-coral">
              See every service
            </Link>
            .
          </p>
        </div>
      </section>

      {/* INQUIRY */}
      <section id="inquire" className="scroll-mt-24 bg-plum">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:px-12 md:py-24">
          <div>
            <h2 className="display-headline text-4xl text-cream md:text-5xl">
              <Rich text="Tell me about your event." />
            </h2>
            <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-cream/85">
              Share your date, your goal, and what you&apos;d like the night to feel like. I&apos;ll reach out to find a time to talk.
            </p>
          </div>
          <div className="bg-cream p-6 md:p-8">
            <HoneybookForm />
          </div>
        </div>
      </section>
    </>
  );
}
