import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { CalendlyButton } from "@/components/CalendlyButton";
import { JsonLd } from "@/components/JsonLd";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { YouTubeLite } from "@/components/YouTubeLite";
import { lifetimeRaisedLabel, pillars, testimonials, site } from "@/lib/site";

export default async function Home() {

  const reviewSchemas = testimonials.map((t) => ({
    "@context": "https://schema.org",
    "@type": "Review",
    itemReviewed: { "@id": `${site.url}/#business` },
    reviewBody: t.quote,
    author: { "@type": "Person", name: t.author },
    publisher: { "@type": "Organization", name: t.org },
  }));

  return (
    <>
      <JsonLd data={reviewSchemas} />

      {/* HERO — coral left + photo right on dark forest */}
      <section className="bg-plum">
        <div className="grid md:grid-cols-2">
          <div className="bg-coral px-10 py-24 md:px-20 md:py-32 text-cream">
            <h1 className="display-headline hero-headline text-6xl md:text-7xl lg:text-8xl">
              <em className="not-italic-no italic">Energizing</em>
              <br />
              <span className="not-italic">Your Cause.</span>
              <br />
              <span className="block mt-6">
                <em className="italic">Elevating</em>
                <br />
                <span className="not-italic">Your Impact.</span>
              </span>
            </h1>
            <p className="mt-10 max-w-md text-lg text-plum-deep">
              Helping nonprofits <strong className="font-semibold">raise more</strong> through charisma, strategy, and heart.
            </p>
            <div className="mt-10">
              <CalendlyButton variant="cream">Let&apos;s Tell Your Story</CalendlyButton>
            </div>
          </div>

          <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[700px] bg-forest">
            <Image
              src="/images/emily-headshot.jpg"
              alt="Emily Preble smiling, seated in a wooden chair"
              fill
              priority
              quality={85}
              // The frame is taller than it is wide, so this landscape photo
              // is scaled by height and shows wider than half the screen.
              // A 50vw hint made the browser fetch too small a file: blurry.
              sizes="(max-width: 768px) 100vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* VIDEO — under hero */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-10">
          <div className="aspect-video overflow-hidden rounded-lg">
            <YouTubeLite id="Rg4m4AawJKQ" title="Emily Preble Auctions" />
          </div>
        </div>
      </section>

      {/* RESULTS: the lifetime-raised tracker and the first-year multiple.
          Both figures come from site.results in lib/site.ts. On EPA Green the big
          type is white (3.3:1, passes for large text only) and the sentences are
          plum (5.1:1). Coral fails on this green, and white fails at body size. */}
      <section className="bg-olive py-20 md:py-28" aria-labelledby="results-heading">
        <div className="mx-auto max-w-4xl px-10">
          <h2 id="results-heading" className="display-headline text-4xl text-white md:text-5xl">
            <span className="not-italic">Partners who </span>
            <em className="italic">raise more.</em>
          </h2>
          <div className="mt-14">
            <div className="grid items-baseline gap-x-12 gap-y-3 border-t border-plum/30 py-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
              <p className="display-headline display-headline-upright text-6xl text-white md:text-7xl">
                {lifetimeRaisedLabel()}
              </p>
              <p className="max-w-md text-lg text-plum">
                raised alongside nonprofit partners across the United States and abroad, and counting.
              </p>
            </div>
            <div className="grid items-baseline gap-x-12 gap-y-3 border-t border-plum/30 py-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
              <p className="display-headline display-headline-upright text-6xl text-white md:text-7xl">
                {site.results.firstYearMultiple}
              </p>
              <p className="max-w-md text-lg text-plum">
                what first-year clients raise, on average, compared with the previous year in live auction and/or paddle raise revenue.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STORYTELLING — mic photo left + headline & 4 pillars right, on plum bg */}
      <section className="bg-plum text-cream" aria-labelledby="story-heading">
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[1000px] bg-forest">
            <Image
              src="/images/emily-microphone.jpg"
              alt="Emily Preble speaking into a microphone at a nonprofit gala"
              fill
              quality={85}
              sizes="(max-width: 768px) 100vw, 80vw"
              className="object-cover object-[22%_center]"
            />
          </div>

          <div className="px-10 py-24 md:px-20 md:py-32">
            <h2 id="story-heading" className="display-headline text-5xl text-cream md:text-6xl">
              <span className="not-italic">Storytelling that drives </span>
              <em className="italic">generosity.</em>
            </h2>

            <div className="mt-16 space-y-12">
              {pillars.map((p) => (
                <article key={p.tag}>
                  <p className="font-serif text-lg not-italic text-cream">{p.tag}</p>
                  <p className="display-headline mt-1 text-2xl text-coral">{p.title}</p>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-cream/95">{p.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS — olive left + cream right */}
      <section className="bg-olive" aria-labelledby="testimonials-heading">
        <div className="grid md:grid-cols-2">
          <div className="px-10 py-20 md:px-20 md:py-28">
            <h2 id="testimonials-heading" className="display-headline display-headline-upright text-5xl text-plum md:text-6xl">
              Testimonials
            </h2>
            <p className="mt-8 max-w-md text-lg text-plum">
              Great partnerships start with shared purpose; when your auctioneer cares as much about your cause as you do, good things are bound to happen!
            </p>
          </div>

          <div className="bg-cream px-10 py-20 md:px-16 md:py-28">
            <TestimonialSlider items={[...testimonials]} />
          </div>
        </div>
      </section>

      {/* LIVE GOOGLE REVIEWS — cream bg, Elfsight widget pulling directly from Business Profile */}
      <section className="bg-cream py-20 md:py-28" aria-labelledby="google-reviews-heading">
        <div className="mx-auto max-w-4xl px-10 text-center">
          <h2 id="google-reviews-heading" className="display-headline text-4xl text-plum italic md:text-5xl">
            Straight from Google
          </h2>
          <div className="mt-10">
            <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" async />
            <div className="elfsight-app-d15151f0-15d4-4ad5-9b7f-7d58d479e278" data-elfsight-app-lazy></div>
          </div>
          <p className="mt-8">
            <Link href="/reviews" className="font-semibold text-coral-text underline underline-offset-4">
              Read every review in full
            </Link>
          </p>
        </div>
      </section>

      {/* CLOSING CALL TO ACTION: the room at full glow, one clear next step */}
      <section className="relative isolate overflow-hidden bg-plum" aria-labelledby="closing-heading">
        {/* Phones: photo on top, words below, so no text sits on a face.
            Wider screens: full-bleed photo with the words over the dark left side. */}
        <div className="relative aspect-square md:absolute md:inset-0 md:-z-10 md:aspect-auto">
          <Image
            src="/images/events/luminarium-tent-stage.jpg"
            alt="Emily Preble in a cowboy hat calling the live auction from the stage of a glowing gala tent full of guests"
            fill
            quality={85}
            sizes="100vw"
            className="object-cover object-[58%_center]"
          />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-plum to-plum/0 md:hidden" />
          <div aria-hidden className="absolute inset-0 hidden bg-[linear-gradient(90deg,var(--color-plum)_0%,color-mix(in_srgb,var(--color-plum)_80%,transparent)_30%,transparent_58%)] md:block" />
        </div>
        <div className="mx-auto flex max-w-7xl px-10 pt-6 pb-20 md:min-h-[720px] md:items-center md:px-20 md:py-28">
          <div className="max-w-xl text-cream">
            <h2 id="closing-heading" className="display-headline text-5xl md:text-6xl">
              <span className="not-italic">Ready for your </span>
              <em className="italic">best night</em>
              <span className="not-italic"> yet?</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-cream/90">
              Bring me your goal and your mission. I&apos;ll bring the strategy, the energy, and a room full of raised paddles.
            </p>
            <div className="mt-10">
              <CalendlyButton variant="coral">Book a Free Strategy Call</CalendlyButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
