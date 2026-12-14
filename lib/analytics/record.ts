import { getStore } from "./store";

// Every number is stored per day (Central time) in one Redis hash, so a
// year of history is a few hundred tiny keys. Field names:
//   pv, pv:<path>                 page views
//   visits, src:<type>:<name>     arrivals and where they came from
//   country:<cc>, device:<kind>   for arrivals
//   ai:<kind>:<name>              AI assistants and crawlers reading pages
//   click:<name>                  tracked clicks and actions
// Visitor journeys are one more hash per day (epa:trail:<day>): field = a
// random per-tab id, value = the pages that tab viewed, in order. The id
// lives only in the visitor's sessionStorage and is never linked to them.
// Unique visitors are a HyperLogLog per day (epa:uv:<day>), fed a salted
// hash: no IP address or identity is ever stored.

export const TZ = "America/Chicago";
export const K = {
  day: (d: string) => `epa:d:${d}`,
  uv: (d: string) => `epa:uv:${d}`,
  aiLog: "epa:log:ai",
  clickLog: "epa:log:click",
  trail: (d: string) => `epa:trail:${d}`,
};

const TRAIL_ID = /^[a-f0-9]{18}$/;
const TRAIL_STEP = /^(\/[\w\-./]{0,119}|![a-z0-9:_-]{1,40})$/;

// Saves the latest version of one tab's journey under the day it started.
// One Redis command per page view. Malformed trails are dropped.
export async function saveTrail(raw: unknown) {
  const store = getStore();
  if (!store || !raw || typeof raw !== "object") return;
  const { id, t, steps } = raw as { id?: unknown; t?: unknown; steps?: unknown };
  if (typeof id !== "string" || !TRAIL_ID.test(id) || typeof t !== "number" || !Array.isArray(steps)) return;
  const now = Date.now();
  if (t > now + 60_000 || t < now - 2 * 86_400_000) return;
  const clean = steps.slice(0, 30).filter((s): s is string => typeof s === "string" && TRAIL_STEP.test(s) && !isUntracked(s));
  if (!clean.length) return;
  try {
    await store.hset(K.trail(dayKey(new Date(t))), id, JSON.stringify({ t, s: clean, u: now }));
  } catch (e) {
    console.error("[analytics]", e);
  }
}

export function dayKey(date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
}

export async function bump(fields: Record<string, number>, extra?: { visitor?: string; log?: { key: string; entry: object } }) {
  const store = getStore();
  if (!store) return;
  const day = dayKey();
  try {
    await Promise.all([
      ...Object.entries(fields).map(([f, n]) => store.hincrby(K.day(day), f, n)),
      extra?.visitor ? store.pfadd(K.uv(day), extra.visitor) : null,
      extra?.log ? store.lpushCapped(extra.log.key, JSON.stringify(extra.log.entry), 300) : null,
    ]);
  } catch (e) {
    console.error("[analytics]", e);
  }
}

export async function visitorId(ip: string, ua: string): Promise<string> {
  const salt = process.env.ANALYTICS_SALT ?? "epa";
  const data = new TextEncoder().encode(`${salt}|${dayKey()}|${ip}|${ua}`);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash).slice(0, 12), (b) => b.toString(16).padStart(2, "0")).join("");
}

// Paths that are never counted as page views.
export function isUntracked(path: string): boolean {
  return path.startsWith("/dashboard") || path.startsWith("/api/");
}
