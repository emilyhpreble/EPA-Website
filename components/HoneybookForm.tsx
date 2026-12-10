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

  // HoneyBook's script fills every empty placement once, when it runs. After
  // a click from another page the script is already there and never runs
  // again, so the form stayed blank. Re-add it on every mount to re-scan.
  useEffect(() => {
    const w = window as unknown as { _HB_?: { pid?: string } };
    w._HB_ = w._HB_ || {};
    w._HB_.pid = HONEYBOOK_PID;

    document.getElementById(HONEYBOOK_SCRIPT_ID)?.remove();
    const script = document.createElement("script");
    script.id = HONEYBOOK_SCRIPT_ID;
    script.type = "text/javascript";
    script.async = true;
    script.src = HONEYBOOK_SCRIPT_SRC;
    document.body.appendChild(script);
  }, []);

  // If the form never appears (blocked script, slow network), say so and
  // give a way to reach Emily instead of an empty box.
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => {
      if (ref.current && ref.current.childElementCount === 0) setFailed(true);
    }, 6000);
    return () => clearTimeout(t);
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
