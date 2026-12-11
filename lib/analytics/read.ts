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
