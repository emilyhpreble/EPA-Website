import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { StrategyCallCta } from "@/components/StrategyCallCta";
import { getResourceGuide, resourceGuides } from "@/lib/resourceGuides";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return resourceGuides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getResourceGuide(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.blurb,
    alternates: { canonical: `${site.url}/resources/${guide.slug}` },
    openGraph: { url: `${site.url}/resources/${guide.slug}`, title: guide.title },
  };
}

export default async function GuidePreview({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getResourceGuide(slug);
  if (!guide) notFound();

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Resources", item: `${site.url}/resources` },
      { "@type": "ListItem", position: 2, name: guide.title, item: `${site.url}/resources/${guide.slug}` },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.blurb,
    author: { "@type": "Person", name: "Emily Preble" },
    publisher: { "@id": `${site.url}/#business` },
  };

  return (
    <>
      <JsonLd data={[breadcrumb, articleSchema]} />

      <section className="pattern-flood py-24 text-cream">
        <div className="mx-auto max-w-3xl px-10 md:px-12">
          <Link href="/resources" className="text-base text-cream/85 hover:text-cream">
            ← All resources
          </Link>
          <h1 className="display-headline mt-8 text-5xl italic md:text-6xl">{guide.title}</h1>
          <p className="mt-3 text-lg text-cream/85">{guide.subtitle}</p>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-cream/85">{guide.blurb}</p>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-3xl px-10 md:px-12">
          <h2 className="display-headline text-2xl text-plum italic">What&apos;s inside</h2>
          <div className="mt-8 space-y-8 border-t border-plum/15 pt-8">
            {guide.sections.map((s) => (
              <div key={s.title}>
                <h3 className="text-lg font-semibold text-plum">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-plum/80">{s.snippet}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-white px-6 py-10 text-center sm:p-10">
            <p className="text-lg text-plum">
              {guide.cta === "Open the tool"
                ? "The full interactive tool is reserved for EPA clients. Request access and I\u2019ll reach out to set up a call."
                : "The full guide, with worked examples and templates, is reserved for EPA clients. Request access and I\u2019ll reach out to set up a call."}
            </p>
            <Link
              href={`/resources/unlock?next=/resources/${guide.slug}.html`}
              className="btn-primary mt-6"
            >
              Request access
            </Link>
          </div>
        </div>
      </section>

      <StrategyCallCta
        kind={guide.cta === "Open the tool" ? "toolPreview" : "guidePreview"}
        campaign={guide.slug}
        content="preview-page"
      />
    </>
  );
}
