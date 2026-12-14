"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// A gas-pump style number: every digit spins through 0 to 9 and lands on its
// place, right-hand digits last. It plays each time the number scrolls into
// view, and again whenever `replay` changes (the results band bumps it when
// a visitor opens the panel).
//
// The server sends the finished number as plain text, so search engines, AI
// crawlers and visitors without JavaScript all read the real figure.
// Visitors who ask their device for reduced motion never see it move.
export function RollingNumber({
  value,
  prefix = "",
  suffix = "",
  replay = 0,
  className = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  replay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const frames = useRef<number[]>([]);
  // "static": plain text. "ready": reels parked on zero. "rolling": reels
  // spinning to the value.
  const [phase, setPhase] = useState<"static" | "ready" | "rolling">("static");

  const roll = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    frames.current.forEach(cancelAnimationFrame);
    // Park on zero for a beat, then let go.
    frames.current = [
      requestAnimationFrame(() => {
        setPhase("ready");
        frames.current.push(
          requestAnimationFrame(() => {
            frames.current.push(requestAnimationFrame(() => setPhase("rolling")));
          }),
        );
      }),
    ];
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    let wasVisible = false;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        if (visible && !wasVisible) roll();
        wasVisible = visible;
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      frames.current.forEach(cancelAnimationFrame);
    };
  }, [roll]);

  const firstReplay = useRef(replay);
  useEffect(() => {
    if (replay !== firstReplay.current) roll();
  }, [replay, roll]);

  const text = value.toLocaleString("en-US");
  const full = `${prefix}${text}${suffix}`;

  if (phase === "static") {
    return (
      <span ref={ref} className={`rolling-number ${className}`}>
        {full}
      </span>
    );
  }

  const chars = text.split("");
  const digitCount = chars.filter((c) => /\d/.test(c)).length;
  let order = 0;

  return (
    <span ref={ref} className={`rolling-number ${className}`} role="img" aria-label={full}>
      <span aria-hidden="true">{prefix}</span>
      {chars.map((c, i) => {
        if (!/\d/.test(c)) {
          return (
            <span key={i} aria-hidden="true">
              {c}
            </span>
          );
        }
        // Each reel runs 0 to 9 one or more full turns, then on to its digit.
        // Reels further right turn more and take longer, like a pump's cents.
        const position = order++;
        const turns = 1 + Math.min(position, 2);
        const cells: number[] = [];
        for (let n = 0; n <= turns * 10 + Number(c); n++) cells.push(n % 10);
        const duration = 1.4 + (position / Math.max(digitCount - 1, 1)) * 1.4;
        const travel = ((cells.length - 1) / cells.length) * 100;
        return (
          <span key={i} aria-hidden="true" className="rolling-digit">
            <span
              className="rolling-strip"
              style={
                phase === "rolling"
                  ? {
                      transform: `translateY(-${travel}%)`,
                      transition: `transform ${duration}s cubic-bezier(0.16, 1, 0.3, 1)`,
                    }
                  : { transform: "translateY(0)", transition: "none" }
              }
            >
              {cells.map((n, j) => (
                <span key={j} className="rolling-cell">
                  {n}
                </span>
              ))}
            </span>
          </span>
        );
      })}
      <span aria-hidden="true">{suffix}</span>
    </span>
  );
}
