"use client";

import { useEffect, useRef, useState } from "react";
import { RollingNumber } from "@/components/RollingNumber";

// The home page results band: the lifetime-raised tracker on cream and the
// first-year multiple on EPA Green. On a wide screen the two halves sit side
// by side, and when the visitor rests the pointer on one it slides open to
// 65% while its figure grows. A short pause before it opens means a pointer
// that is only passing through moves nothing. On a phone they simply stack.
//
// Colors: coral figure on cream (large type only, 3.2:1), plum text on
// cream, white figure on green (large type only), plum sentence on green
// (5.1:1).
export function ResultsBand({ raised, multiple }: { raised: number; multiple: string }) {
  const [open, setOpen] = useState<"raised" | "multiple" | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);
  const rest = (panel: "raised" | "multiple" | null) => {
    if (timer.current) clearTimeout(timer.current);
    if (panel === null) setOpen(null);
    else timer.current = setTimeout(() => setOpen(panel), 200);
  };

  const state = (panel: "raised" | "multiple") => (open === null ? "rest" : open === panel ? "open" : "shut");
  // "2X" is set as a large numeral with a smaller X.
  const [, numeral = multiple, unit = ""] = multiple.match(/^([\d.]+)(.*)$/) ?? [];

  return (
    <section className="results-band" aria-labelledby="results-heading">
      <div
        className="results-panel bg-cream text-plum"
        data-state={state("raised")}
        onMouseEnter={() => rest("raised")}
        onMouseLeave={() => rest(null)}
      >
        <div className="results-inner">
          <h2 id="results-heading" className="display-headline text-3xl md:text-4xl">
            <span className="not-italic">Partners who </span>
            <em className="italic">raise more.</em>
          </h2>
          <p className="results-figure display-headline display-headline-upright mt-14 text-[2.6rem] text-coral sm:text-6xl md:text-5xl lg:text-6xl xl:text-7xl">
            <RollingNumber value={raised} prefix="$" suffix="+" />
          </p>
          <p className="results-copy mt-4 max-w-md text-lg">
            raised alongside nonprofit partners across the United States and abroad, and counting.
          </p>
        </div>
      </div>
      <div
        className="results-panel bg-olive"
        data-state={state("multiple")}
        onMouseEnter={() => rest("multiple")}
        onMouseLeave={() => rest(null)}
      >
        <div className="results-inner">
          <p className="results-figure display-headline display-headline-upright mb-[-0.18em] text-[7rem] leading-[0.78] text-white md:text-[9rem] xl:text-[11rem]">
            {numeral}
            <span className="text-[0.5em]">{unit}</span>
          </p>
          <p className="results-copy mt-2 max-w-md text-lg text-plum">
            what first-year clients raise, on average, compared with the previous year in live auction and/or paddle
            raise revenue.
          </p>
        </div>
      </div>
    </section>
  );
}
