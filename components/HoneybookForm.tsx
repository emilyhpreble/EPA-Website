"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/components/SiteTracker";
import { site } from "@/lib/site";

// Same Honeybook "Website Placement" widget embedded on the live Wix site —
// pulled from https://emilyprebleauctions.com/contact
const HONEYBOOK_PID = "696e9c6bfc89090007cca755";
const HONEYBOOK_SCRIPT_ID = "hb-widget-script";
const HONEYBOOK_SCRIPT_SRC =
  "https://widget.honeybook.com/assets_users_production/websiteplacements/placement-controller.min.js";

export function HoneybookForm() {
  const ref = useRef<HTMLDivElement>(null);

  // Counts how many people scroll the inquiry form into view, for the
  // dashboard. Submissions themselves are counted in HoneyBook.
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        track("inquiry-form-view");
        io.disconnect();
      }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // HoneyBook's script fills every empty placement once, then marks itself
  // done on window._HB_. After a click from another page the form stayed
  // blank, so on every mount wipe that state and HoneyBook's scripts, then
  // load the script fresh so it scans this page's placement.
  useEffect(() => {
    document.querySelectorAll('script[src*="widget.honeybook.com"]').forEach((s) => s.remove());
    (window as unknown as { _HB_?: { pid?: string } })._HB_ = { pid: HONEYBOOK_PID };

    const script = document.createElement("script");
    script.id = HONEYBOOK_SCRIPT_ID;
    script.type = "text/javascript";
    script.async = true;
    script.src = HONEYBOOK_SCRIPT_SRC;
    document.body.appendChild(script);
  }, []);

  // If the form never appears (blocked script, slow network), say so and
  // give a way to reach Emily instead of an empty box. Hide the note again
  // if the form shows up late.
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mo = new MutationObserver(() => {
      if (el.childElementCount > 0) setFailed(false);
    });
    mo.observe(el, { childList: true });
    const t = setTimeout(() => {
      if (el.childElementCount === 0) setFailed(true);
    }, 10000);
    return () => {
      clearTimeout(t);
      mo.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={ref} className={`hb-p-${HONEYBOOK_PID}-1`} />
      {failed && (
        <p className="text-base text-plum">
          The form didn&apos;t load. Email me at{" "}
          <a href={`mailto:${site.email}`} className="font-semibold underline underline-offset-4">
            {site.email}
          </a>{" "}
          or{" "}
          <a href={site.strategyCall} target="_blank" rel="noopener" className="font-semibold underline underline-offset-4">
            book a free strategy call
          </a>
          .
        </p>
      )}
    </>
  );
}
