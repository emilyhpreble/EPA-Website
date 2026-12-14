import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE, ACCESS_MAX_AGE, accessToken, normalizeCode } from "@/lib/libraryAccess";

// Checks the client access code Emily shares after a call, and sets the
// library cookie. See lib/libraryAccess.ts.

// Best-effort brake on guessing. Serverless instances don't share memory,
// so this only slows a single bot on a single instance.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 10;

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_HITS;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many tries. Give it a few minutes." }, { status: 429 });
  }

  const { code } = await req.json().catch(() => ({ code: "" }));
  const expected = process.env.RESOURCES_ACCESS_CODE;

  if (!expected) {
    // Misconfiguration: fail closed, but don't leak why to the client.
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  if (typeof code !== "string" || normalizeCode(code) !== normalizeCode(expected)) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(ACCESS_COOKIE, await accessToken(expected), {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: ACCESS_MAX_AGE,
    path: "/",
  });
  return res;
}
