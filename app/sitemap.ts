import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { resourceGuides } from "@/lib/resourceGuides";
import { servicePages } from "@/lib/servicePages";
import { cityPages } from "@/lib/cityPages";

// One sitemap for www.emilyprebleauctions.com: every public page plus the
// Resource Library previews. The gated full guides and the access-code page
// stay out on purpose; they are not meant to be indexed.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages: { path: string; priority: number; changeFrequency: "monthly" | "yearly" }[] = [
    { path: "", priority: 1, changeFrequency: "monthly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    ...servicePages.map((sp) => ({ path: `/services/${sp.slug}`, priority: 0.9, changeFrequency: "monthly" as const })),
    { path: "/services/event-reports", priority: 0.8, changeFrequency: "monthly" },
    { path: "/about", priority: 0.8, changeFrequency: "yearly" },
    { path: "/texas-service-areas", priority: 0.8, changeFrequency: "yearly" },
    ...cityPages.map((c) => ({ path: `/texas-service-areas/${c.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
    { path: "/faq", priority: 0.8, changeFrequency: "monthly" },
    { path: "/reviews", priority: 0.8, changeFrequency: "monthly" },
    { path: "/how-to-choose-a-benefit-auctioneer", priority: 0.8, changeFrequency: "yearly" },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
    { path: "/resources", priority: 0.8, changeFrequency: "monthly" },
    { path: "/accessibility", priority: 0.2, changeFrequency: "yearly" },
  ];

  const guidePages: MetadataRoute.Sitemap = resourceGuides.map((g) => ({
    url: `${site.url}/resources/${g.slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [
    ...pages.map((p) => ({
      url: `${site.url}${p.path}`,
      lastModified: now,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...guidePages,
  ];
}
