import type { Metadata } from "next";
import Link from "next/link";
import { CalendlyButton } from "@/components/CalendlyButton";
import { JsonLd } from "@/components/JsonLd";
import { faqs } from "@/lib/faq";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about hiring a benefit auctioneer in Texas: cost, the BAS credential, fund-a-need paddle raises, licensing, event technology, and booking.",
  alternates: { canonical: "/faq" },
  openGraph: { url: "/faq", title: "FAQ" },
};

export default function Faq() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer.join(" ") },
    })),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "FAQ", item: `${site.url}/faq` },
    ],
  };

  return (
    <>
      <JsonLd data={[faqSchema, breadcrumb]} />

      <section className="bg-cream py-24">
        <div className="mx-auto max-w-3xl px-10">
          <h1 className="display-headline text-5xl text-plum md:text-6xl">
            <span className="not-italic">Frequently Asked </span>
            <em className="italic">Questions</em>
          </h1>

          <div className="mt-12 divide-y divide-plum/20 border-y border-plum/20">
            {faqs.map((f) => (
              <details key={f.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-semibold text-plum marker:hidden">
                  <h2>{f.question}</h2>
                  <span aria-hidden className="mt-1 text-coral transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="mt-4 space-y-3 text-base leading-relaxed text-plum">
                  {f.answer.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </details>
            ))}
          </div>

          <p className="mt-10 text-lg text-plum">
            Comparing auctioneers? Read{" "}
            <Link href="/how-to-choose-a-benefit-auctioneer" className="font-semibold text-coral-text underline underline-offset-4">
              how to choose a benefit auctioneer in Austin
            </Link>
            .
          </p>

          <div className="mt-16 flex flex-col gap-4 sm:flex-row sm:items-center">
            <CalendlyButton variant="coral" />
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full text-center border border-plum px-7 py-4 sm:px-10 text-sm font-semibold uppercase tracking-wider text-plum transition-colors hover:bg-plum hover:text-cream"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
