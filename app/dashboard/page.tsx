import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { DASH_COOKIE, dashToken } from "@/lib/analytics/auth";
import { group, lastDays, loadJourneys, loadReport, sum, type Journey, type Journeys, type Row, type LogEntry } from "@/lib/analytics/read";
import { TZ } from "@/lib/analytics/record";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

const RANGES = [7, 30, 90, 365];

const CLICK_LABELS: Record<string, string> = {
  "strategy-call": "Strategy call (Calendly)",
  "inquiry-form-view": "Inquiry form seen",
  "library-lead": "Library sign-up",
  "video-play": "Home video played",
  email: "Email link",
  phone: "Phone link",
  "social:instagram": "Instagram",
  "social:linkedin": "LinkedIn",
};

const SOURCE_TYPES: Record<string, string> = {
  ai: "AI assistants",
  search: "Search engines",
  social: "Social",
  email: "Email",
  direct: "Direct or unknown",
  other: "Other websites",
};

const fmt = (n: number) => n.toLocaleString("en-US");
const when = (t: number) =>
  new Date(t).toLocaleString("en-US", { timeZone: TZ, month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
const pageName = (p: string) => (p === "/" ? "Home" : p);

// Plain names for journey steps: "/services/paddle-raise" reads "Paddle raise".
const STEP_ACTIONS: Record<string, string> = {
  "!strategy-call": "Clicked strategy call",
  "!inquiry-form-view": "Saw inquiry form",
  "!library-lead": "Signed up for library",
  "!email": "Clicked email",
  "!phone": "Clicked phone",
};
function stepName(s: string): string {
  if (s.startsWith("!")) return STEP_ACTIONS[s] ?? s.slice(1);
  if (s === "/") return "Home";
  if (s === "/resources") return "Resource Library";
  if (s === "/faq") return "FAQ";
  const words = (s.split("/").filter(Boolean).pop() ?? s).replace(/-/g, " ");
  const name = words.charAt(0).toUpperCase() + words.slice(1);
  return s.startsWith("/resources/") ? `Guide: ${name}` : name;
}

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ range?: string }> }) {
  const token = await dashToken();
  const jar = await cookies();
  if (!token || jar.get(DASH_COOKIE)?.value !== token) {
    return (
      <Shell>
        <h1 className="text-center text-4xl text-plum">Your dashboard</h1>
        {token ? (
          <LoginForm />
        ) : (
          <p className="mx-auto mt-6 max-w-md text-center text-muted">
            Add a <code>DASHBOARD_PASSWORD</code> in Vercel (Settings, Environment Variables), redeploy, and this page
            will ask for it.
          </p>
        )}
      </Shell>
    );
  }

  const { range: r } = await searchParams;
  const range = RANGES.includes(Number(r)) ? Number(r) : 30;
  const [rep, journeys] = await Promise.all([loadReport(range), loadJourneys(lastDays(range))]);
  const t = rep.totals;

  if (!rep.connected) {
    return (
      <Shell>
        <h1 className="text-4xl text-plum">Your dashboard</h1>
        <div className="mt-8 max-w-2xl rounded-2xl bg-cream p-8 text-plum">
          <p className="text-lg font-semibold">The database isn&apos;t connected yet.</p>
          <p className="mt-3">
            In Vercel, open this project, choose Storage, add <strong>Upstash for Redis</strong> (free plan), and connect
            it to the project. Redeploy, and numbers start counting from that moment.
          </p>
        </div>
      </Shell>
    );
  }

  const strategy = t["click:strategy-call"] ?? 0;
  const formViews = t["click:inquiry-form-view"] ?? 0;
  const leads = t["click:library-lead"] ?? 0;
  const guideOpens = sum(t, "guide:");
  const aiLive = sum(t, "ai:live:");
  const aiVisits = sum(t, "src:ai:");

  const sourceTypes = Object.entries(SOURCE_TYPES)
    .map(([k, label]) => ({ label, value: sum(t, `src:${k}:`) }))
    .filter((r) => r.value > 0)
    .sort((a, b) => b.value - a.value);
  const sourceNames = group(t, "src:").map((r) => {
    const [type, ...rest] = r.label.split(":");
    return { label: `${rest.join(":")}`, value: r.value, note: SOURCE_TYPES[type] };
  });

  const clicks = group(t, "click:").map((r) => ({ ...r, label: CLICK_LABELS[r.label] ?? r.label }));

  return (
    <Shell>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-sm font-semibold text-coral-dark">Emily Preble Auctions</p>
          <h1 className="mt-1 text-4xl text-plum md:text-5xl">Your dashboard</h1>
          <p className="mt-2 text-muted">
            {rep.days[0]} to {rep.days[rep.days.length - 1]} · Central time
          </p>
          <p className="mt-1 text-sm text-muted">Your own visits from this browser are not counted.</p>
        </div>
        <nav className="flex gap-2" aria-label="Date range">
          {RANGES.map((n) => (
            <Link
              key={n}
              href={`/dashboard?range=${n}`}
              className={`rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-wider ${
                n === range ? "bg-plum text-cream" : "bg-cream text-plum hover:bg-cream-light"
              }`}
            >
              {n === 365 ? "1 year" : `${n} days`}
            </Link>
          ))}
        </nav>
      </div>

      <section className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        <Kpi label="Visitors" value={rep.visitors} hint="Unique people" />
        <Kpi label="Page views" value={rep.pageviews} hint={`${fmt(rep.visits)} visits`} />
        <Kpi label="Strategy call clicks" value={strategy} hint="Calendly Quick Connect" accent />
        <Kpi label="Inquiry form seen" value={formViews} hint="Scrolled to HoneyBook form" />
        <Kpi label="Library sign-ups" value={leads} hint={`${fmt(guideOpens)} guide opens`} />
        <Kpi label="AI lookups" value={aiLive} hint="AI read a page to answer someone" accent />
        <Kpi label="Visits from AI" value={aiVisits} hint="People who clicked through" />
        <Kpi label="Visits from search" value={sum(t, "src:search:")} hint="Google, Bing and others" />
      </section>

      <Card title="Visitors by day" sub="Bars are unique visitors. The coral line is AI lookups.">
        <DailyChart data={rep.perDay} />
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="How people found you" sub="First page of each visit">
          <Bars rows={sourceTypes} />
          <h3 className="mt-8 text-sm font-semibold text-plum">By name</h3>
          <Bars rows={sourceNames} />
        </Card>
        <Card title="What people clicked" sub="The actions that turn into bookings">
          <Bars rows={clicks} />
          <Recent
            entries={rep.clickLog.slice(0, 12)}
            render={(e) => `${CLICK_LABELS[e.name ?? ""] ?? e.name} · ${pageName(e.path)}`}
          />
        </Card>
      </div>

      <JourneysCard j={journeys} />

      <Card
        title="AI search"
        sub="Every time an AI tool reads your site. Live lookups happen when someone asks ChatGPT, Claude, Perplexity and others a question and the AI opens your page to answer it."
      >
        <div className="grid gap-8 lg:grid-cols-3">
          <div>
            <h3 className="text-sm font-semibold text-plum">Live lookups</h3>
            <p className="text-xs text-muted">Someone asked an AI, and it read you</p>
            <Bars rows={group(t, "ai:live:")} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-plum">Search indexing</h3>
            <p className="text-xs text-muted">AI and search engines filing you away</p>
            <Bars rows={group(t, "ai:index:")} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-plum">Model training</h3>
            <p className="text-xs text-muted">Crawlers collecting text to train AI</p>
            <Bars rows={group(t, "ai:train:")} />
          </div>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold text-plum">Pages AI reads most</h3>
            <Bars rows={group(t, "aipage:").map((r) => ({ ...r, label: pageName(r.label) }))} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-plum">Latest AI lookups</h3>
            <Recent entries={rep.aiLog.slice(0, 15)} render={(e) => `${e.bot} · ${pageName(e.path)}`} />
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Top pages">
          <Bars rows={group(t, "pv:").map((r) => ({ ...r, label: pageName(r.label) }))} limit={15} />
        </Card>
        <Card title="Where visits start" sub="Landing pages">
          <Bars rows={group(t, "land:").map((r) => ({ ...r, label: pageName(r.label) }))} limit={15} />
        </Card>
        <Card title="Guides opened" sub="Resource Library, after sign-up">
          <Bars rows={group(t, "guide:")} />
        </Card>
        <Card title="Devices">
          <Bars rows={group(t, "device:")} />
        </Card>
        <Card title="Cities">
          <Bars rows={group(t, "city:")} limit={15} />
        </Card>
        <Card title="Countries">
          <Bars rows={group(t, "country:")} limit={10} />
        </Card>
      </div>

      <Card title="More tools" sub="Numbers this dashboard can't see on its own">
        <ul className="grid gap-4 md:grid-cols-2">
          <Tool href="https://bing.com/webmasters" name="Bing Webmaster Tools, AI Performance">
            How often Microsoft Copilot cites you, and the questions people asked.
          </Tool>
          <Tool href="https://search.google.com/search-console" name="Google Search Console">
            What people typed into Google before they found you.
          </Tool>
          <Tool href="https://vercel.com/dashboard" name="Vercel Analytics">
            A second count of visitors, plus page speed scores.
          </Tool>
          <Tool href="https://www.honeybook.com" name="HoneyBook">
            Who filled out the inquiry form.
          </Tool>
        </ul>
      </Card>
    </Shell>
  );
}

function JourneysCard({ j }: { j: Journeys }) {
  return (
    <Card
      title="Visitor journeys"
      sub="The path each visit took through your site, in order, from the first page to the last. Coral steps are actions. Each visit is one browser tab, kept anonymous."
    >
      {j.count === 0 ? (
        <p className="text-sm text-muted">Journeys start counting with the next visit.</p>
      ) : (
        <>
          <dl className="flex flex-wrap gap-x-12 gap-y-4 text-plum">
            <Stat label="Journeys" value={fmt(j.count)} />
            <Stat label="Pages per visit" value={j.avgPages.toFixed(1)} />
            <Stat label="Left after one page" value={`${Math.round(j.onePage * 100)}%`} />
            <Stat label="Reached a booking action" value={fmt(j.booked.length)} />
          </dl>

          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-plum">Most common journeys</h3>
              <ol className="mt-4 divide-y divide-cream">
                {j.top.slice(0, 10).map((r) => (
                  <li key={r.label} className="flex justify-between gap-4 py-3">
                    <Path steps={r.label.split("\u0000")} />
                    <span className="shrink-0 text-sm font-semibold tabular-nums text-plum">{fmt(r.value)}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-plum">Where people go next</h3>
              <p className="text-xs text-muted">From your busiest pages, the next step people took</p>
              <div className="mt-4 space-y-8">
                {j.next.slice(0, 4).map((n) => (
                  <div key={n.from}>
                    <p className="mb-3 text-sm text-plum">
                      After <strong>{stepName(n.from)}</strong>
                      <span className="text-muted"> · {fmt(n.total)} views</span>
                    </p>
                    <Bars rows={n.to.map((r) => ({ ...r, label: stepName(r.label) }))} limit={4} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-plum">Journeys that reached a booking action</h3>
              <p className="text-xs text-muted">Strategy call click, inquiry form seen, or library sign-up</p>
              <JourneyLog entries={j.booked.slice(0, 10)} empty="None yet in this range." />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-plum">Latest journeys</h3>
              <JourneyLog entries={j.recent.slice(0, 10)} />
            </div>
          </div>

          <div className="mt-12 max-w-xl">
            <h3 className="text-sm font-semibold text-plum">Where visits end</h3>
            <p className="text-xs text-muted">The last page people saw before leaving</p>
            <div className="mt-4">
              <Bars rows={j.exits.map((r) => ({ ...r, label: stepName(r.label) }))} limit={8} />
            </div>
          </div>
        </>
      )}
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1 text-3xl font-semibold tabular-nums">{value}</dd>
    </div>
  );
}

function Path({ steps }: { steps: string[] }) {
  return (
    <p className="text-sm leading-relaxed text-plum">
      {steps.map((s, i) => (
        <span key={i}>
          {i > 0 && <span className="px-1.5 text-muted" aria-hidden="true">›</span>}
          <span className={s.startsWith("!") ? "font-semibold text-coral-text" : undefined}>{stepName(s)}</span>
        </span>
      ))}
    </p>
  );
}

function JourneyLog({ entries, empty }: { entries: Journey[]; empty?: string }) {
  if (!entries.length) return empty ? <p className="mt-4 text-sm text-muted">{empty}</p> : null;
  return (
    <ul className="mt-4 divide-y divide-cream">
      {entries.map((e, i) => (
        <li key={i} className="flex justify-between gap-4 py-3">
          <Path steps={e.steps} />
          <span className="shrink-0 text-sm text-muted">{when(e.t)}</span>
        </li>
      ))}
    </ul>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-cream-light px-5 py-16 md:px-10">
      <div className="mx-auto max-w-6xl">{children}</div>
    </main>
  );
}

function Kpi({ label, value, hint, accent }: { label: string; value: number; hint: string; accent?: boolean }) {
  return (
    <div className={`rounded-2xl p-5 ${accent ? "bg-plum text-cream" : "bg-white text-plum"}`}>
      <p className="text-sm font-semibold">{label}</p>
      <p className="mt-2 text-4xl font-semibold tabular-nums">{fmt(value)}</p>
      <p className={`mt-1 text-xs ${accent ? "text-cream/70" : "text-muted"}`}>{hint}</p>
    </div>
  );
}

function Card({ title, sub, children }: { title: string; sub?: string; children: React.ReactNode }) {
  return (
    <section className="mt-6 rounded-2xl bg-white p-6 md:p-8">
      <h2 className="text-2xl text-plum">{title}</h2>
      {sub && <p className="mt-1 max-w-3xl text-sm text-muted">{sub}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Bars({ rows, limit = 10 }: { rows: (Row & { note?: string })[]; limit?: number }) {
  if (!rows.length) return <p className="text-sm text-muted">Nothing yet.</p>;
  const shown = rows.slice(0, limit);
  const max = Math.max(...shown.map((r) => r.value), 1);
  return (
    <ul className="space-y-3">
      {shown.map((r) => (
        <li key={r.label + (r.note ?? "")}>
          <div className="flex justify-between gap-4 text-sm text-plum">
            <span className="truncate">
              {r.label}
              {r.note && <span className="text-muted"> · {r.note}</span>}
            </span>
            <span className="font-semibold tabular-nums">{fmt(r.value)}</span>
          </div>
          <div className="mt-1 h-2 rounded-full bg-cream">
            <div className="h-2 rounded-full bg-olive" style={{ width: `${(r.value / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function Recent({ entries, render }: { entries: LogEntry[]; render: (e: LogEntry) => string }) {
  if (!entries.length) return null;
  return (
    <ul className="mt-6 divide-y divide-cream text-sm">
      {entries.map((e, i) => (
        <li key={i} className="flex justify-between gap-4 py-2 text-plum">
          <span className="truncate">{render(e)}</span>
          <span className="shrink-0 text-muted">{when(e.t)}</span>
        </li>
      ))}
    </ul>
  );
}

function Tool({ href, name, children }: { href: string; name: string; children: React.ReactNode }) {
  return (
    <li>
      <a href={href} target="_blank" rel="noopener noreferrer" className="block rounded-xl bg-cream-light p-5 hover:bg-cream">
        <span className="font-semibold text-plum">{name}</span>
        <span className="mt-1 block text-sm text-muted">{children}</span>
      </a>
    </li>
  );
}

function DailyChart({ data }: { data: { day: string; visitors: number; aiLive: number }[] }) {
  const W = 1000;
  const H = 220;
  const pad = 24;
  const max = Math.max(...data.map((d) => Math.max(d.visitors, d.aiLive)), 1);
  const bw = (W - pad * 2) / data.length;
  const y = (v: number) => H - pad - (v / max) * (H - pad * 2);
  const line = data.map((d, i) => `${pad + i * bw + bw / 2},${y(d.aiLive)}`).join(" ");
  const step = Math.ceil(data.length / 8);
  return (
    <svg viewBox={`0 0 ${W} ${H + 20}`} className="w-full" role="img" aria-label="Daily visitors and AI lookups">
      <text x={pad} y={14} className="fill-muted text-[12px]">
        {fmt(max)}
      </text>
      <line x1={pad} x2={W - pad} y1={H - pad} y2={H - pad} className="stroke-cream" />
      {data.map((d, i) => (
        <g key={d.day}>
          <rect
            x={pad + i * bw + bw * 0.15}
            y={y(d.visitors)}
            width={bw * 0.7}
            height={H - pad - y(d.visitors)}
            rx={Math.min(3, bw * 0.2)}
            className="fill-plum"
          >
            <title>{`${d.day}: ${d.visitors} visitors, ${d.aiLive} AI lookups`}</title>
          </rect>
          {i % step === 0 && (
            <text x={pad + i * bw + bw / 2} y={H + 8} textAnchor="middle" className="fill-muted text-[12px]">
              {d.day.slice(5)}
            </text>
          )}
        </g>
      ))}
      <polyline points={line} fill="none" strokeWidth={2.5} className="stroke-coral" />
    </svg>
  );
}
