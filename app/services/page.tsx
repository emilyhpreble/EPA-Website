import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { HoneybookForm } from "@/components/HoneybookForm";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { JsonLd } from "@/components/JsonLd";
import { services, testimonials, site } from "@/lib/site";
import { servicePages } from "@/lib/servicePages";

const FLAGSHIP = new Set<string>([...servicePages.map((p) => p.slug), "event-reports"]);

export const metadata: Metadata = {
  title: "Services",
  description:
    "Live auctioneering, story-led paddle raises, and pre-event strategy for nonprofit galas across Austin, Houston, San Antonio, and South Texas. Austin, TX-based, serving events nationwide.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", title: "Services" },
};

export default async function Services() {

  const servicesSchema = services.map((s) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.blurb,
    ...("href" in s ? { url: `${site.url}${s.href}` } : FLAGSHIP.has(s.slug) ? { url: `${site.url}/services/${s.slug}` } : {}),
    provider: { "@id": `${site.url}/#business` },
    serviceType: "Fundraising / Benefit Auctioneering",
    areaServed: { "@type": "Country", name: "United States" },
  }));

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
    ],
  };

  return (
    <>
      <JsonLd data={[...servicesSchema, breadcrumb]} />

      {/* SERVICES LIST — cream bg, intro left, items right */}
      <section className="bg-cream py-24">
        <div className="mx-auto grid max-w-6xl gap-16 px-10 md:grid-cols-2 md:px-12">
          <div>
            <h1 className="display-headline display-headline-upright text-6xl text-plum md:text-7xl">
              Services
            </h1>
            <p className="display-headline mt-6 text-2xl text-coral italic md:text-3xl">
              Support that Goes Beyond the Stage
            </p>
            <p className="mt-8 text-base leading-relaxed text-plum">
              Your event deserves more than just a microphone moment. From messaging to momentum, I partner with you across the full scope of your event to build clarity, connection, and generosity from start to finish. Whether you&apos;re looking for a high-energy auctioneer, strategic storytelling support, or someone to help craft the perfect run-of-show, I&apos;m here to make your mission unforgettable.
            </p>
          </div>

          <ul className="space-y-10">
            {services.map((s) => {
              const href = "href" in s ? s.href : FLAGSHIP.has(s.slug) ? `/services/${s.slug}` : null;
              return (
              <li key={s.slug}>
                <h2 className="display-headline text-2xl text-coral italic md:text-3xl">
                  {href ? (
                    <Link href={href} className="underline decoration-coral/30 underline-offset-[6px] hover:decoration-coral">
                      {s.title}
                    </Link>
                  ) : (
                    s.title
                  )}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-plum">{s.blurb}</p>
              </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* TESTIMONIAL SLIDER — olive bg, centered */}
      <section className="bg-olive py-24">
        <div className="mx-auto max-w-4xl px-10 text-center">
          <TestimonialSlider items={[...testimonials]} variant="centered" />
        </div>
      </section>

      {/* CONTACT FORM — plum bg, photo left, form right */}
      <section className="bg-plum" id="contact">
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[720px] bg-forest">
            <Image
              src="/images/events/orchestra-stage.jpg"
              alt="Emily Preble at a clear podium on a concert hall stage, seen from behind, speaking to gala guests seated below the balconies"
              fill
              quality={85}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-[center_65%]"
            />
          </div>

          <div className="px-10 py-20 md:px-16 md:py-24">
            <h2 className="display-headline text-4xl text-coral italic md:text-5xl">
              Email me &amp; start telling your story.
            </h2>

            {/* Same HoneyBook inquiry form as the Contact page, so every
                inquiry lands in HoneyBook. Sits on a cream panel because
                the widget is styled in HoneyBook for a light background. */}
            <div className="mt-10 bg-cream p-6 md:p-8">
              <HoneybookForm />
            </div>

            <ul className="mt-10 flex gap-8 text-base text-cream">
              <li>
                <a href={site.socials.instagram} target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-coral">
                  Instagram
                </a>
              </li>
              <li>
                <a href={site.socials.linkedin} target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-coral">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
