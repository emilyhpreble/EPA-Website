import { getStore } from "./store";

// Every number is stored per day (Central time) in one Redis hash, so a
// year of history is a few hundred tiny keys. Field names:
//   pv, pv:<path>                 page views
//   visits, src:<type>:<name>     arrivals and where they came from
//   country:<cc>, device:<kind>   for arrivals
//   ai:<kind>:<name>              AI assistants and crawlers reading pages
//   click:<name>                  tracked clicks and actions
// Unique visitors are a HyperLogLog per day (epa:uv:<day>), fed a salted
// hash: no IP address or identity is ever stored.

export const TZ = "America/Chicago";
export const K = {
  day: (d: string) => `epa:d:${d}`,
  uv: (d: string) => `epa:uv:${d}`,
  aiLog: "epa:log:ai",
  clickLog: "epa:log:click",
};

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
