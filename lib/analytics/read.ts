import { getStore } from "./store";
import { dayKey, K } from "./record";

export type Row = { label: string; value: number };
export type LogEntry = { t: number; name?: string; bot?: string; kind?: string; path: string };

export type Report = {
  connected: boolean;
  days: string[];
  visitors: number;
  pageviews: number;
  visits: number;
  perDay: { day: string; visitors: number; pageviews: number; aiLive: number }[];
  totals: Record<string, number>;
  aiLog: LogEntry[];
  clickLog: LogEntry[];
};

export function lastDays(n: number): string[] {
  const out: string[] = [];
  const now = Date.now();
  for (let i = n - 1; i >= 0; i--) out.push(dayKey(new Date(now - i * 86_400_000)));
  return [...new Set(out)];
}

export async function loadReport(range: number): Promise<Report> {
  const days = lastDays(range);
  const store = getStore();
  const empty: Report = { connected: false, days, visitors: 0, pageviews: 0, visits: 0, perDay: [], totals: {}, aiLog: [], clickLog: [] };
  if (!store) return empty;

  const [hashes, visitors, dailyUv, aiLog, clickLog] = await Promise.all([
    store.hgetallMany(days.map(K.day)),
    store.pfcount(days.map(K.uv)),
    Promise.all(days.map((d) => store.pfcount([K.uv(d)]))),
    store.lrange(K.aiLog, 300),
    store.lrange(K.clickLog, 300),
  ]);

  const totals: Record<string, number> = {};
  const perDay = days.map((day, i) => {
    const h = hashes[i] ?? {};
    let aiLive = 0;
    for (const [f, v] of Object.entries(h)) {
      totals[f] = (totals[f] ?? 0) + v;
      if (f.startsWith("ai:live:")) aiLive += v;
    }
    return { day, visitors: dailyUv[i], pageviews: h.pv ?? 0, aiLive };
  });

  const since = new Date(`${days[0]}T00:00:00`).getTime() - 86_400_000;
  const parse = (rows: string[]) =>
    rows
      .map((r) => {
        try {
          return JSON.parse(r) as LogEntry;
        } catch {
          return null;
        }
      })
      .filter((e): e is LogEntry => !!e && e.t >= since);

  return {
    connected: true,
    days,
    visitors,
    pageviews: totals.pv ?? 0,
    visits: totals.visits ?? 0,
    perDay,
    totals,
    aiLog: parse(aiLog),
    clickLog: parse(clickLog),
  };
}

// All totals whose field starts with `prefix`, largest first.
export function group(totals: Record<string, number>, prefix: string): Row[] {
  return Object.entries(totals)
    .filter(([f]) => f.startsWith(prefix))
    .map(([f, value]) => ({ label: f.slice(prefix.length), value }))
    .sort((a, b) => b.value - a.value);
}

export function sum(totals: Record<string, number>, prefix: string): number {
  return group(totals, prefix).reduce((n, r) => n + r.value, 0);
}

// ---------- Visitor journeys ----------

export type Journey = { t: number; u: number; steps: string[] };
export type Journeys = {
  count: number;
  avgPages: number;
  onePage: number; // share of journeys that viewed a single page
  top: Row[]; // full paths, most common first (label = steps joined by "\u0000")
  next: { from: string; total: number; to: Row[] }[];
  exits: Row[];
  booked: Journey[]; // journeys that reached a booking action, newest first
  recent: Journey[];
};

export const BOOKING_ACTIONS = ["!strategy-call", "!inquiry-form-view", "!library-lead"];
const isPage = (s: string) => s.startsWith("/");

export async function loadJourneys(days: string[]): Promise<Journeys> {
  const store = getStore();
  const out: Journeys = { count: 0, avgPages: 0, onePage: 0, top: [], next: [], exits: [], booked: [], recent: [] };
  if (!store) return out;

  const rows = (await store.hvalsMany(days.map(K.trail))).flat();
  const all: Journey[] = [];
  for (const r of rows) {
    try {
      const j = JSON.parse(r) as { t: number; u?: number; s: string[] };
      if (Array.isArray(j.s) && j.s.length) all.push({ t: j.t, u: j.u ?? j.t, steps: j.s });
    } catch {
      /* skip */
    }
  }
  if (!all.length) return out;

  const tally = (m: Map<string, number>, k: string) => m.set(k, (m.get(k) ?? 0) + 1);
  const toRows = (m: Map<string, number>) =>
    [...m].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);

  const paths = new Map<string, number>();
  const exits = new Map<string, number>();
  const moves = new Map<string, Map<string, number>>();
  let pages = 0;
  let single = 0;
  for (const j of all) {
    const p = j.steps.filter(isPage);
    pages += p.length;
    if (p.length === 1) single++;
    tally(paths, j.steps.join("\u0000"));
    if (p.length) tally(exits, p[p.length - 1]);
    // Next page after each page (actions are skipped here).
    for (let i = 0; i < p.length; i++) {
      const m = moves.get(p[i]) ?? new Map<string, number>();
      tally(m, p[i + 1] ?? "(left the site)");
      moves.set(p[i], m);
    }
  }

  const byRecent = (a: Journey, b: Journey) => b.u - a.u;
  out.count = all.length;
  out.avgPages = pages / all.length;
  out.onePage = single / all.length;
  out.top = toRows(paths);
  out.exits = toRows(exits);
  out.next = [...moves]
    .map(([from, m]) => ({ from, total: [...m.values()].reduce((a, b) => a + b, 0), to: toRows(m) }))
    .sort((a, b) => b.total - a.total);
  out.booked = all.filter((j) => j.steps.some((s) => BOOKING_ACTIONS.includes(s))).sort(byRecent);
  out.recent = [...all].sort(byRecent);
  return out;
}
