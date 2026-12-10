import type { Metadata } from "next";
import { CalendlyButton } from "@/components/CalendlyButton";
import { HoneybookForm } from "@/components/HoneybookForm";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Ready to book a Texas benefit auctioneer for your next fundraising gala in Austin, Houston, San Antonio, or South Texas? Send a message and Emily will get back to you soon.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact" },
};

export default function Contact() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Contact", item: `${site.url}/contact` },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumb} />

      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6 sm:px-10">
          <h1 className="display-headline text-5xl text-plum md:text-6xl">
            <span className="not-italic">Tell me about </span>
            <em className="italic">your event.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-plum">
            Share a few details below and I&apos;ll be in touch soon. Every gala has its own story,
            and I can&apos;t wait to hear yours.
          </p>

          <div className="mt-8 flex flex-col items-start gap-4">
            <CalendlyButton variant="coral" />
            <p className="text-base text-plum">
              A free, 15-minute call. Or email{" "}
              <a href={`mailto:${site.email}`} className="text-coral-text underline underline-offset-4 hover:text-plum">
                {site.email}
              </a>
              .
            </p>
          </div>

          {/* HoneyBook styles its widget for a light background, so it sits
              on a white panel. */}
          <div className="mt-12 bg-white p-6 md:p-10">
            <HoneybookForm />
          </div>
        </div>
      </section>
    </>
  );
}
