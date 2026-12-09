import type { Metadata } from "next";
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

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-10">
          <HoneybookForm />
        </div>
      </section>
    </>
  );
}
