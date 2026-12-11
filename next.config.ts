import type { NextConfig } from "next";
import path from "node:path";

const WWW = "https://www.emilyprebleauctions.com";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },

  // 75 is the default; 85 keeps the large hero and stage photos crisp.
  images: {
    qualities: [75, 85],
  },

  // Old Wix URLs and old hosts, sent permanently (308) to their new home so
  // bookmarks, printed links and Google results never land on a 404.
  // Redirects run before proxy.ts, so these win over the access-code gate.
  async redirects() {
    return [
      // Bare domain to www, the canonical host Wix used and Google indexed.
      {
        source: "/:path*",
        has: [{ type: "host", value: "emilyprebleauctions.com" }],
        destination: `${WWW}/:path*`,
        permanent: true,
      },

      // The library used to live on its own subdomain. Every guides link
      // already shared (emails, PDFs, social) keeps working.
      {
        source: "/resources/:path*",
        has: [{ type: "host", value: "guides.emilyprebleauctions.com" }],
        destination: `${WWW}/resources/:path*`,
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "guides.emilyprebleauctions.com" }],
        destination: `${WWW}/resources`,
        permanent: true,
      },

      // Wix page slugs that changed.
      { source: "/blank-1", destination: "/accessibility", permanent: true },
      { source: "/inquiry-services-page", destination: "/services", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/index", destination: "/", permanent: true },
      // Fund-a-Need Coaching was renamed Signature Paddle Raise.
      { source: "/services/fund-a-need-coaching", destination: "/services/paddle-raise", permanent: true },
    ];
  },
};

export default nextConfig;
