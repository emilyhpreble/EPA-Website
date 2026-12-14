"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { getResourceGuide } from "@/lib/resourceGuides";
import { strategyCallUrl } from "@/lib/site";

// Only ever send people back into the library, never to an outside URL.
function safeNext(raw: string | null): string {
  return raw && /^\/resources(\/[a-z0-9-]+(\.html)?)?$/.test(raw) ? raw : "/resources";
}

// Next 24 months as "Month YYYY", plus a "not set yet" option. A plain select
// works the same in every browser (Safari has no month picker).
function galaDateOptions(): string[] {
  const now = new Date();
  const out: string[] = [];
  for (let i = 0; i < 24; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
    out.push(d.toLocaleString("en-US", { month: "long", year: "numeric" }));
  }
  return out;
}

const NOT_SET = "Date not set yet";

const inputClass =
  "w-full border-b border-cream/40 bg-transparent px-2 py-3 text-base text-cream placeholder:text-cream/70 focus:border-coral focus:outline-none";

function LeadForm() {
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
  const slug = next.match(/^\/resources\/([a-z0-9-]+)\.html$/)?.[1];
  const guideTitle = slug ? getResourceGuide(slug)?.title : undefined;
  const dates = useMemo(() => galaDateOptions(), []);

  const [form, setForm] = useState({ name: "", organization: "", galaDate: "", email: "", hpExtra: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [success, setSuccess] = useState(false);
  const [code, setCode] = useState("");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const complete = form.name && form.organization && form.galaDate && form.email;

  async function submitLead(e: React.FormEvent) {
    e.preventDefault();
    if (!complete) {
      setError("Please fill in all four fields so I can follow up.");
      return;
    }
    setLoading(true);
    setError("");
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, next }),
    }).catch(() => null);
    if (res?.ok) {
      // A request no longer unlocks anything. Emily follows up personally.
      setSuccess(true);
      setLoading(false);
      return;
    }
    const data = await res?.json().catch(() => null);
    setError(data?.error || "Something went sideways. Try once more?");
    setLoading(false);
  }

  async function submitCode(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/unlock", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    }).catch(() => null);
    if (res?.ok) {
      window.location.href = next;
      return;
    }
    const data = await res?.json().catch(() => null);
    setError(data?.error || "That code didn't work. Check it and try again.");
    setLoading(false);
  }

  return (
    <section className="bg-plum py-24 text-cream">
      <div className="mx-auto max-w-md px-10">
        <div className="text-center">
          <h1 className="display-headline text-4xl italic">
            {showCode && !success ? "Welcome back" : "The client library"}
          </h1>
          {!success && <p className="mt-4 text-base leading-relaxed text-cream/85">
            {showCode ? (
              <>Enter the access code I shared with you and every guide and tool opens.</>
            ) : guideTitle ? (
              <>
                <span className="font-semibold">{guideTitle}</span>{" "}and every other guide and tool in this
                library are reserved for the teams I partner with. Tell me about your gala and I&apos;ll reach
                out to set up a call.
              </>
            ) : (
              <>
                Every guide and tool in this library is reserved for the teams I partner with. Tell me about
                your gala and I&apos;ll reach out to set up a call.
              </>
            )}
          </p>}
        </div>

        {success ? (
          <div className="mt-10 text-center" role="status" aria-live="polite">
            <p className="display-headline text-3xl italic text-cream">Request received.</p>
            <p className="mt-3 text-base leading-relaxed text-cream/85">
              Thank you{form.name ? `, ${form.name.split(" ")[0]}` : ""}. I&apos;ll be in touch by email to find a
              time to talk about {form.organization || "your gala"}. Would you rather skip the back and forth?
              Grab fifteen minutes on my calendar now.
            </p>
            <a
              href={strategyCallUrl("library-request", "request-confirmation")}
              target="_blank"
              rel="noopener"
              className="btn-primary mt-8 w-full"
            >
              Book a call
            </a>
            <p className="mt-6 text-xs text-cream/75">
              <Link href="/resources" className="underline hover:text-coral">
                Back to the resource previews
              </Link>
            </p>
          </div>
        ) : !showCode ? (
          <form onSubmit={submitLead} className="mt-10 space-y-6">
            <label className="block">
              <span className="sr-only">Your name</span>
              <input required autoComplete="name" placeholder="Your name" value={form.name} onChange={set("name")} className={inputClass} />
            </label>
            <label className="block">
              <span className="sr-only">Organization</span>
              <input
                required
                autoComplete="organization"
                placeholder="Organization"
                value={form.organization}
                onChange={set("organization")}
                className={inputClass}
              />
            </label>
            <label className="block">
              <span className="sr-only">Gala date</span>
              <select
                required
                value={form.galaDate}
                onChange={set("galaDate")}
                className={`${inputClass} ${form.galaDate ? "" : "text-cream/70"}`}
              >
                <option value="" disabled className="text-plum">
                  When is your gala?
                </option>
                {dates.map((d) => (
                  <option key={d} value={d} className="text-plum">
                    {d}
                  </option>
                ))}
                <option value={NOT_SET} className="text-plum">
                  {NOT_SET}
                </option>
              </select>
            </label>
            <label className="block">
              <span className="sr-only">Email</span>
              <input
                required
                type="email"
                autoComplete="email"
                placeholder="Email"
                value={form.email}
                onChange={set("email")}
                className={inputClass}
              />
            </label>
            {/* Honeypot: hidden from people, irresistible to bots. */}
            <input
              type="text"
              name="hp_extra_field"
              tabIndex={-1}
              autoComplete="one-time-code"
              data-1p-ignore
              data-lpignore="true"
              aria-hidden="true"
              value={form.hpExtra}
              onChange={set("hpExtra")}
              className="absolute -left-[9999px] h-px w-px opacity-0"
            />
            {error && <p role="alert" className="text-base font-semibold text-cream">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary mt-2 w-full"
            >
              {loading ? "Sending…" : "Request access"}
            </button>
            <p className="text-center text-xs italic leading-relaxed text-cream/75">
              Your details remain confidential.
            </p>
            <p className="text-center text-xs text-cream/75">
              <button type="button" onClick={() => { setShowCode(true); setError(""); }} className="underline hover:text-coral">
                Already a client? Enter your access code
              </button>
            </p>
          </form>
        ) : (
          <form onSubmit={submitCode} className="mt-10 text-center">
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Access code"
              aria-label="Access code"
              autoFocus
              className={`${inputClass} text-center text-lg`}
            />
            {error && <p role="alert" className="mt-3 text-base font-semibold text-cream">{error}</p>}
            <button
              type="submit"
              disabled={loading || !code}
              className="btn-primary mt-8 w-full"
            >
              {loading ? "Checking…" : "Unlock"}
            </button>
            <p className="mt-6 text-xs text-cream/75">
              <button type="button" onClick={() => { setShowCode(false); setError(""); }} className="underline hover:text-coral">
                Request a code instead
              </button>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}

export default function UnlockPage() {
  return (
    <Suspense fallback={null}>
      <LeadForm />
    </Suspense>
  );
}
