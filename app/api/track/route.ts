import { NextRequest, NextResponse } from "next/server";
import { classifySource, deviceOf, isAnyBot } from "@/lib/analytics/classify";
import { bump, isUntracked, K, saveTrail, visitorId } from "@/lib/analytics/record";
import { DASH_COOKIE, isOwner } from "@/lib/analytics/auth";

// Receives page views and clicks from components/SiteTracker.tsx.
// Always answers 204 so tracking can never break a page.

const CLICK_NAME = /^[a-z0-9:_-]{1,60}$/;

export async function POST(req: NextRequest) {
  const done = new NextResponse(null, { status: 204 });
  const ua = req.headers.get("user-agent") ?? "";
  if (isAnyBot(ua)) return done;
  if (isOwner(req.cookies.get(DASH_COOKIE)?.value)) return done; // Emily browsing her own site

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return done;
  const path = typeof body.path === "string" ? body.path.slice(0, 120).split("?")[0] : "/";
  if (isUntracked(path)) return done;

  if (body.type === "pageview") {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
    const fields: Record<string, number> = { pv: 1, [`pv:${path}`]: 1 };

    // An arrival = the first page a tab loads. Only arrivals carry a source,
    // so a visitor reading five pages counts as one visit from Google, not five.
    if (body.entry) {
      const src = classifySource(String(body.referrer ?? ""), String(body.utmSource ?? ""), String(body.utmMedium ?? ""));
      if (src) {
        fields.visits = 1;
        fields[`src:${src.type}:${src.name}`] = 1;
        fields[`land:${path}`] = 1;
        fields[`device:${deviceOf(ua)}`] = 1;
        const cc = req.headers.get("x-vercel-ip-country");
        const city = req.headers.get("x-vercel-ip-city");
        const region = req.headers.get("x-vercel-ip-country-region");
        if (cc) fields[`country:${cc}`] = 1;
        if (city && cc === "US") fields[`city:${decodeURIComponent(city)}, ${region ?? ""}`] = 1;
      }
    }
    await Promise.all([bump(fields, { visitor: await visitorId(ip, ua) }), saveTrail(body.trail)]);
    return done;
  }

  if (body.type === "click" && typeof body.name === "string" && CLICK_NAME.test(body.name)) {
    await bump(
      { [`click:${body.name}`]: 1 },
      { log: { key: K.clickLog, entry: { t: Date.now(), name: body.name, path } } },
    );
    await saveTrail(body.trail);
  }
  return done;
}
