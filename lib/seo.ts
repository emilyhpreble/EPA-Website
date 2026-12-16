import type { Metadata } from "next";
import { site } from "./site";

// Next merges metadata shallowly: a page that sets its own `openGraph`
// replaces the layout's, and the share image from app/opengraph-image.tsx
// goes with it. Every page builds its metadata here so links shared by
// text, email, LinkedIn, or Facebook always carry the branded image.
export const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Emily Preble Auctions: benefit auctioneer and fundraising consultant",
};

export function pageMetadata({
  path,
  title,
  description,
  absoluteTitle = false,
  type = "website",
}: {
  path: string;
  title: string;
  description: string;
  // true: use the title as written, without the "| Emily Preble Auctions" suffix.
  absoluteTitle?: boolean;
  type?: "website" | "article";
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: site.name,
      locale: site.locale,
      title: fullTitle,
      description,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [shareImage.url],
    },
  };
}
