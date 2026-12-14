import { NextFetchEvent, NextRequest, NextResponse } from "next/server";
import { classifyBot } from "@/lib/analytics/classify";
import { bump, K } from "@/lib/analytics/record";
import { DASH_COOKIE, isOwner } from "@/lib/analytics/auth";
import { ACCESS_COOKIE, ACCESS_COOKIE_OPTIONS, hasAccess } from "@/lib/libraryAccess";

// Next.js 16 renamed the `middleware` file convention to `proxy`.
//
// Two jobs:
// 1. The Resource Library gate. Host redirects (bare domain to www, the old
//    guides subdomain to /resources) live in next.config.ts, which runs first.
// 2. Counting AI assistants and crawlers for the dashboard. They don't run
//    JavaScript, so the server is the only place to see them. Counting runs
//    after the response (waitUntil), so it never slows a page down.

// The public preview pages (/resources, /resources/<slug>, /resources/unlock)
// stay open so they can be found and indexed. Only the raw interactive guide
// files require a client access code (see lib/libraryAccess.ts).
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
  "/resources/impact-plan.html",
];

export async function proxy(req: NextRequest, event: NextFetchEvent) {
  const { pathname } = req.nextUrl;
  const ua = req.headers.get("user-agent") ?? "";

  const bot = classifyBot(ua);
  if (bot && !pathname.startsWith("/dashboard")) {
    event.waitUntil(
      bump(
        { [`ai:${bot.kind}:${bot.name}`]: 1, [`aipage:${pathname}`]: 1 },
        bot.kind === "live" || bot.kind === "index"
          ? { log: { key: K.aiLog, entry: { t: Date.now(), bot: bot.name, kind: bot.kind, path: pathname } } }
          : undefined,
      ),
    );
  }

  if (!GATED_FILES.includes(pathname)) return NextResponse.next();

  const accessCookie = req.cookies.get(ACCESS_COOKIE)?.value;
  const unlocked = await hasAccess(accessCookie);
  if (unlocked) {
    // Only count real page loads, not prefetches.
    if (!bot && !isOwner(req.cookies.get(DASH_COOKIE)?.value) && req.headers.get("sec-fetch-dest") !== "empty") {
      const slug = pathname.replace("/resources/", "").replace(".html", "");
      event.waitUntil(bump({ [`guide:${slug}`]: 1 }));
    }
    // Renew the year on every visit so active clients never re-enter the code.
    const res = NextResponse.next();
    res.cookies.set(ACCESS_COOKIE, accessCookie!, ACCESS_COOKIE_OPTIONS);
    return res;
  }

  const url = req.nextUrl.clone();
  url.pathname = "/resources/unlock";
  url.search = `?next=${encodeURIComponent(pathname)}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    // Every page, guide file, robots.txt, sitemap.xml and llms.txt; not
    // build assets, images or fonts.
    "/((?!_next/static|_next/image|images/|fonts/|favicon.ico|icon.png|apple-icon.png).*)",
  ],
};
