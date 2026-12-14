import { Redis } from "@upstash/redis";

// Where the dashboard's numbers live: a free Upstash Redis database added
// from the Vercel Marketplace (Vercel > Storage > Upstash for Redis). Vercel
// injects KV_REST_API_URL / KV_REST_API_TOKEN (or the UPSTASH_ names) when
// the database is connected to this project.
//
// With no database connected, tracking silently does nothing, so the site
// works exactly the same. For local testing, ANALYTICS_MEMORY=1 keeps
// numbers in memory instead.

export interface Store {
  hincrby(key: string, field: string, by: number): Promise<unknown>;
  pfadd(key: string, member: string): Promise<unknown>;
  lpushCapped(key: string, value: string, max: number): Promise<unknown>;
  hgetallMany(keys: string[]): Promise<(Record<string, number> | null)[]>;
  pfcount(keys: string[]): Promise<number>;
  lrange(key: string, count: number): Promise<string[]>;
}

function redisStore(redis: Redis): Store {
  return {
    hincrby: (k, f, n) => redis.hincrby(k, f, n),
    pfadd: (k, m) => redis.pfadd(k, m),
    lpushCapped: async (k, v, max) => {
      const p = redis.pipeline();
      p.lpush(k, v);
      p.ltrim(k, 0, max - 1);
      return p.exec();
    },
    hgetallMany: async (keys) => {
      if (keys.length === 0) return [];
      const p = redis.pipeline();
      keys.forEach((k) => p.hgetall(k));
      const rows = (await p.exec()) as (Record<string, unknown> | null)[];
      return rows.map((r) =>
        r ? Object.fromEntries(Object.entries(r).map(([f, v]) => [f, Number(v) || 0])) : null,
      );
    },
    pfcount: async (keys) => (keys.length ? redis.pfcount(keys[0], ...keys.slice(1)) : 0),
    lrange: async (k, count) => {
      const rows = await redis.lrange<unknown>(k, 0, count - 1);
      // The client parses JSON values on read; hand back strings either way.
      return rows.map((r) => (typeof r === "string" ? r : JSON.stringify(r)));
    },
  };
}

type Mem = { h: Map<string, Map<string, number>>; s: Map<string, Set<string>>; l: Map<string, string[]> };

function memoryStore(): Store {
  const g = globalThis as unknown as { __epaMem?: Mem };
  const m = (g.__epaMem ??= { h: new Map(), s: new Map(), l: new Map() });
  return {
    hincrby: async (k, f, n) => {
      const h = m.h.get(k) ?? new Map<string, number>();
      h.set(f, (h.get(f) ?? 0) + n);
      m.h.set(k, h);
    },
    pfadd: async (k, v) => {
      const s = m.s.get(k) ?? new Set<string>();
      s.add(v);
      m.s.set(k, s);
    },
    lpushCapped: async (k, v, max) => {
      const l = m.l.get(k) ?? [];
      l.unshift(v);
      m.l.set(k, l.slice(0, max));
    },
    hgetallMany: async (keys) =>
      keys.map((k) => (m.h.has(k) ? Object.fromEntries(m.h.get(k)!) : null)),
    pfcount: async (keys) => {
      const u = new Set<string>();
      keys.forEach((k) => m.s.get(k)?.forEach((v: string) => u.add(v)));
      return u.size;
    },
    lrange: async (k, count) => (m.l.get(k) ?? []).slice(0, count),
  };
}

let cached: Store | null | undefined;

export function getStore(): Store | null {
  if (cached !== undefined) return cached;
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) cached = redisStore(new Redis({ url, token }));
  else if (process.env.ANALYTICS_MEMORY === "1") cached = memoryStore();
  else cached = null;
  return cached;
}
