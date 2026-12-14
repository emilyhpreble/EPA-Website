import { shareImage } from "@/lib/seo";
import type { Metadata } from "next";
import { Albert_Sans } from "next/font/google";
import localFont from "next/font/local";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SiteTracker } from "@/components/SiteTracker";
import { resultsClaims, site, services } from "@/lib/site";
import { reviews } from "@/lib/reviews";
import "./globals.css";

const sans = Albert_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans-body",
  display: "swap",
});

// Brand display face — see 01_ASSETS/00_Branding/Fonts/LouizeDisplay(-Italic)
const serif = localFont({
  src: [
    { path: "../public/fonts/LouizeDisplay-Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/LouizeDisplay-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-serif-display",
  display: "swap",
});

// Home page title and description match the Wix site's, which Google has
// ranked since 2025. Change them deliberately, not by accident.
const homeTitle = `${site.name} | Texas Benefit Auctioneer (Austin, Houston, San Antonio)`;
const homeDescription =
  "Benefit Auctioneer Specialist (BAS) serving Austin, Houston, San Antonio, and South Texas nonprofits. Live auctions, story-led paddle raises, and full-cycle gala strategy that raises more.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: homeTitle,
    template: `%s | ${site.name}`,
  },
  description: homeDescription,
  applicationName: site.name,
  authors: [{ name: "Emily Preble" }],
  creator: "Emily Preble",
  publisher: site.legalName,
  category: "Fundraising & Nonprofit Services",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: homeTitle,
    description: homeDescription,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: [shareImage.url],
  },
  // Carried over from the Wix site's <head>. Search Console and Bing
  // Webmaster Tools verify ownership with these tags; dropping them at
  // cutover would un-verify both properties.
  verification: {
    google: "QU6qUX7CimN_YirZQ6496iHwy11VisCR4GmuOX6lBwo",
    other: { "msvalidate.01": "87C224113D0D7670BE945C19A81BCEB6" },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${site.url}/#business`,
    name: site.name,
    description: site.description + " " + resultsClaims.lifetime + " " + resultsClaims.firstYear,
    url: site.url,
    image: `${site.url}/images/emily-headshot.jpg`,
    founder: {
      "@type": "Person",
      "@id": `${site.url}/#emily`,
      name: "Emily Preble",
      jobTitle: "Benefit Auctioneer Specialist (BAS)",
      award: "Benefit Auctioneer Specialist (BAS)",
      sameAs: [site.socials.instagram, site.socials.linkedin, site.profiles.naa],
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: site.country,
    },
    areaServed: site.serviceArea.map((s) => ({ "@type": "Place", name: s })),
    identifier: site.licenses.map((l) => l.label),
    // The Google Business Profile, NAA directory and The Bash are where
    // AI assistants find reviews and listings; sameAs ties them to this site.
    sameAs: [
      site.socials.instagram,
      site.socials.linkedin,
      site.profiles.googleBusiness,
      site.profiles.naa,
      site.profiles.theBash,
    ],
    hasMap: site.profiles.googleBusiness,
    // Every Google review is 5 stars and lives word for word in lib/reviews,
    // so this count stays honest as long as new reviews get added there.
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: 5,
      bestRating: 5,
      reviewCount: reviews.length,
    },
    makesOffer: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.blurb },
    })),
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    publisher: { "@id": `${site.url}/#business` },
    inLanguage: "en-US",
  };

  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <JsonLd data={[orgSchema, websiteSchema]} />
        {/* Visitors, pages, referrers (including ChatGPT, Perplexity and
            other AI tools), and real-world page speed. No cookies. */}
        <Analytics />
        <SpeedInsights />
        <SiteTracker />
      </body>
    </html>
  );
}
