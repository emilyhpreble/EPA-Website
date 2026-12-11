import { NextRequest, NextResponse, after } from "next/server";
import { getResourceGuide } from "@/lib/resourceGuides";
import { bump, K } from "@/lib/analytics/record";
import { DASH_COOKIE, isOwner } from "@/lib/analytics/auth";

// Resource Library lead form. Visitors trade name, organization, gala date
// and email for immediate access to every guide (same 90-day cookie the old
// access code set). The cookie is set first and the lead email goes out in
// `after()`, so a slow or broken email provider never blocks the guide.
//
// Delivery: Resend's HTTP API (no SDK needed). Env vars, set in Vercel:
//   RESEND_API_KEY   required for email delivery
//   LEAD_TO_EMAIL    where leads are sent (Emily's inbox)
//   LEAD_FROM_EMAIL  optional; defaults to Resend's onboarding sender, which
//                    only delivers to the Resend account owner's own address
//                    until emilyprebleauctions.com is verified in Resend.
// Every lead is also written to the Vercel function log as a safety net, so
// nothing is lost even before the env vars are set.

const COOKIE_NAME = "epa_resources_unlocked";
const MAX_AGE = 60 * 60 * 24 * 90; // 90 days
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Best-effort rate limit. Serverless instances don't share memory, so this
// only slows down a single bot hammering one instance; the honeypot does
// most of the spam work.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 8;

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_HITS;
}

function clean(value: unknown, max = 200): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function guideTitleFor(next: string): string {
  const slug = next.match(/^\/resources\/([a-z0-9-]+)\.html$/)?.[1];
  return (slug && getResourceGuide(slug)?.title) || "The Resource Library";
}

type Lead = {
  name: string;
  organization: string;
  galaDate: string;
  email: string;
  guide: string;
  submittedAt: string;
  maybeBot?: boolean;
};

async function sendLeadEmail(lead: Lead) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO_EMAIL;
  if (!apiKey || !to) {
    console.warn("[lead] RESEND_API_KEY or LEAD_TO_EMAIL not set; lead only logged.");
    return;
  }
  const from = process.env.LEAD_FROM_EMAIL || "EPA Resource Library <onboarding@resend.dev>";
  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Organization", lead.organization],
    ["Gala date", lead.galaDate],
    ["Email", lead.email],
    ["Unlocked", lead.guide],
    ["Submitted", lead.submittedAt],
  ];
  const html =
    `<p style="font-family:Arial,sans-serif;color:#321426">New Resource Library lead. Reply to this email to write back to them directly.</p>` +
    `<table style="font-family:Arial,sans-serif;color:#321426;border-collapse:collapse">` +
    rows
      .map(
        ([k, v]) =>
          `<tr><td style="padding:4px 16px 4px 0;font-weight:bold">${k}</td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`,
      )
      .join("") +
    `</table>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: lead.email,
      subject: `${lead.maybeBot ? "[Possible spam] " : ""}Library lead: ${lead.organization} (${lead.galaDate})`,
      html,
      text,
    }),
  });
  if (!res.ok) {
    console.error("[lead] Resend failed", res.status, await res.text().catch(() => ""));
  }
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));

  // Honeypot: a hidden field people never see. Browser autofill can still
  // fill a hidden field (Safari filled the old "website" one and silently
  // dropped a real lead), so a filled honeypot never blocks anyone. The lead
  // still unlocks and still emails, just flagged for a second look.
  const maybeBot = Boolean(clean(body.hpExtra));

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many tries. Give it a few minutes." }, { status: 429 });
  }

  const lead: Lead = {
    name: clean(body.name, 120),
    organization: clean(body.organization, 160),
    galaDate: clean(body.galaDate, 40),
    email: clean(body.email, 200).toLowerCase(),
    guide: guideTitleFor(clean(body.next, 200)),
    submittedAt: new Date().toLocaleString("en-US", { timeZone: "America/Chicago" }) + " CT",
    maybeBot,
  };

  if (!lead.name || !lead.organization || !lead.galaDate || !EMAIL_RE.test(lead.email)) {
    return NextResponse.json({ ok: false, error: "Please fill in every field with a valid email." }, { status: 400 });
  }

  console.log("[lead]", JSON.stringify(lead));
  after(() => sendLeadEmail(lead).catch((e) => console.error("[lead] email error", e)));
  // Leads still email and log as usual; only the dashboard count skips Emily's own test submissions.
  if (!isOwner(req.cookies.get(DASH_COOKIE)?.value)) after(() =>
    bump(
      { "click:library-lead": 1 },
      { log: { key: K.clickLog, entry: { t: Date.now(), name: "library-lead", path: `/resources (${lead.organization})` } } },
    ),
  );

  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, "1", {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: MAX_AGE,
    path: "/",
  });
  return res;
}
