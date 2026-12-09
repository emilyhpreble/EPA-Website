import { NextRequest, NextResponse } from "next/server";

// Next.js 16 renamed the `middleware` file convention to `proxy`.
//
// The only job left here is the Resource Library gate. Host redirects (bare
// domain to www, the old guides subdomain to /resources) live in
// next.config.ts, which runs before this file.

const COOKIE_NAME = "epa_resources_unlocked";

// The public preview pages (/resources, /resources/<slug>, /resources/unlock)
// stay open so they can be found and indexed. Only the raw interactive guide
// files require the access code.
const GATED_FILES = [
  "/resources/build-the-team.html",
  "/resources/table-host.html",
  "/resources/leading-the-charge.html",
  "/resources/live-auction-101.html",
  "/resources/online-auction-playbook.html",
  "/resources/underbid-recording.html",
  "/resources/gratitude-plan.html",
  "/resources/event-budget-calculator.html",
  "/resources/event-data-analyzer.html",
  "/resources/event-goal-builder.html",
];

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (!GATED_FILES.includes(pathname)) return NextResponse.next();

  const unlocked = req.cookies.get(COOKIE_NAME)?.value === "1";
  if (unlocked) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = "/resources/unlock";
  url.search = `?next=${encodeURIComponent(pathname)}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/resources/:path*"],
};
