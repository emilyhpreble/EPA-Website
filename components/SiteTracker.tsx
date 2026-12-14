"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// First-party analytics for the EPA dashboard (/dashboard). Sends a page
// view on every navigation, and a click event for anything marked with
// data-track="name", plus every strategy call, email and social link.
// No cookies, no personal data; the server hashes and discards the IP.
//
// Visitor journeys: each browser tab keeps a random id and the list of pages
// it has viewed (plus key actions) in sessionStorage, which the browser wipes
// when the tab closes. The trail is sent with each step so the dashboard can
// show the order people move through the site. Nothing ties it to a person.

let sentEntry = false;

const TRAIL_KEY = "epa-trail";
const MAX_STEPS = 30;
type Trail = { id: string; t: number; steps: string[] };

function addStep(step: string): Trail | null {
  try {
    let trail = JSON.parse(sessionStorage.getItem(TRAIL_KEY) ?? "null") as Trail | null;
    if (!trail || typeof trail.id !== "string" || !Array.isArray(trail.steps)) {
      const id = Array.from(crypto.getRandomValues(new Uint8Array(9)), (b) => b.toString(16).padStart(2, "0")).join("");
      trail = { id, t: Date.now(), steps: [] };
    }
    // A refresh isn't a new step, and each action counts once per journey.
    const repeat = step.startsWith("!") ? trail.steps.includes(step) : trail.steps[trail.steps.length - 1] === step;
    if (repeat || trail.steps.length >= MAX_STEPS) return null;
    trail.steps.push(step);
    sessionStorage.setItem(TRAIL_KEY, JSON.stringify(trail));
    return trail;
  } catch {
    return null; // private mode or storage blocked: skip journeys, keep everything else
  }
}

// Actions worth seeing inside a journey (the rest only count as clicks).
const JOURNEY_ACTIONS = new Set(["strategy-call", "inquiry-form-view", "library-lead", "email", "phone"]);

function send(payload: object) {
  const body = JSON.stringify(payload);
  if (navigator.sendBeacon) navigator.sendBeacon("/api/track", new Blob([body], { type: "application/json" }));
  else fetch("/api/track", { method: "POST", body, keepalive: true, headers: { "Content-Type": "application/json" } });
}

export function track(name: string) {
  const trail = JOURNEY_ACTIONS.has(name) ? addStep(`!${name}`) : null;
  send({ type: "click", name, path: location.pathname, ...(trail && { trail }) });
}

function clickName(el: Element): string | null {
  const tagged = el.closest("[data-track]");
  if (tagged) return tagged.getAttribute("data-track");
  const a = el.closest("a");
  const href = a?.getAttribute("href") ?? "";
  if (/calendly\.com/.test(href)) return "strategy-call";
  if (href.startsWith("mailto:")) return "email";
  if (href.startsWith("tel:")) return "phone";
  if (/instagram\.com/.test(href)) return "social:instagram";
  if (/linkedin\.com/.test(href)) return "social:linkedin";
  return null;
}

export function SiteTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith("/dashboard")) return;
    const params = new URLSearchParams(location.search);
    const trail = addStep(pathname);
    send({
      type: "pageview",
      path: pathname,
      entry: !sentEntry,
      referrer: sentEntry ? "" : document.referrer,
      utmSource: params.get("utm_source") ?? "",
      utmMedium: params.get("utm_medium") ?? "",
      ...(trail && { trail }),
    });
    sentEntry = true;
  }, [pathname]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (!(e.target instanceof Element) || location.pathname.startsWith("/dashboard")) return;
      const name = clickName(e.target);
      if (name) track(name);
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
