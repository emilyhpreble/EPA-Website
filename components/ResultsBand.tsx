"use client";

import { useState } from "react";
import { RollingNumber } from "@/components/RollingNumber";

// The home page results band: the lifetime-raised tracker on plum and the
// first-year multiple on EPA Green. On a wide screen the two halves sit side
// by side, and whichever one the visitor points at slides open to 80% while
// its figure grows. On a phone they simply stack.
//
// Colors: coral figure on plum (the one coral moment), white figure on green
// (large type only), plum sentence on green (5.1:1).
export function ResultsBand({ raised, multiple }: { raised: number; multiple: string }) {
  const [open, setOpen] = useState<"raised" | "multiple" | null>(null);
  const [replay, setReplay] = useState(0);

  const state = (panel: "raised" | "multiple") => (open === null ? "rest" : open === panel ? "open" : "shut");
  // "2X" is set as a large numeral with a smaller X.
  const [, numeral = multiple, unit = ""] = multiple.match(/^([\d.]+)(.*)$/) ?? [];

  return (
    <section className="results-band" aria-labelledby="results-heading">
      <div
        className="results-panel bg-plum text-cream"
        data-state={state("raised")}
        onMouseEnter={() => {
          setOpen("raised");
          setReplay((n) => n + 1);
        }}
        onMouseLeave={() => setOpen(null)}
      >
        <div className="results-inner">
          <h2 id="results-heading" className="results-fade display-headline text-3xl md:text-4xl">
            <span className="not-italic">Partners who </span>
            <em className="italic">raise more.</em>
          </h2>
          <p className="results-figure display-headline display-headline-upright mt-14 text-[2.6rem] text-coral sm:text-6xl md:text-5xl lg:text-6xl xl:text-7xl">
            <RollingNumber value={raised} prefix="$" suffix="+" replay={replay} />
          </p>
          <p className="results-fade results-copy mt-4 max-w-md text-lg">
            raised alongside nonprofit partners across the United States and abroad, and counting.
          </p>
        </div>
      </div>
      <div
        className="results-panel bg-olive"
        data-state={state("multiple")}
        onMouseEnter={() => setOpen("multiple")}
        onMouseLeave={() => setOpen(null)}
      >
        <div className="results-inner">
          <p className="results-figure display-headline display-headline-upright mb-[-0.18em] text-[7rem] leading-[0.78] text-white md:text-[9rem] xl:text-[11rem]">
            {numeral}
            <span className="text-[0.5em]">{unit}</span>
          </p>
          <p className="results-fade results-copy mt-2 max-w-md text-lg text-plum">
            what first-year clients raise, on average, compared with the previous year in live auction and/or paddle
            raise revenue.
          </p>
        </div>
      </div>
    </section>
  );
}
