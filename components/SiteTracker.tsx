"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// First-party analytics for the EPA dashboard (/dashboard). Sends a page
// view on every navigation, and a click event for anything marked with
// data-track="name", plus every strategy call, email and social link.
// No cookies, no personal data; the server hashes and discards the IP.

let sentEntry = false;

function send(payload: object) {
  const body = JSON.stringify(payload);
  if (navigator.sendBeacon) navigator.sendBeacon("/api/track", new Blob([body], { type: "application/json" }));
  else fetch("/api/track", { method: "POST", body, keepalive: true, headers: { "Content-Type": "application/json" } });
}

export function track(name: string) {
  send({ type: "click", name, path: location.pathname });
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
    send({
      type: "pageview",
      path: pathname,
      entry: !sentEntry,
      referrer: sentEntry ? "" : document.referrer,
      utmSource: params.get("utm_source") ?? "",
      utmMedium: params.get("utm_medium") ?? "",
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
