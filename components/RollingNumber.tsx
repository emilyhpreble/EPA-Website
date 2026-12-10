"use client";

import { useEffect, useRef, useState } from "react";

// A gas-pump style number: when it scrolls into view, every digit spins
// through 0 to 9 and lands on its place, right-hand digits last.
//
// The server sends the finished number as plain text, so search engines, AI
// crawlers and visitors without JavaScript all read the real figure. In the
// browser the digits are swapped for spinning reels only if the number is
// still below the screen. Visitors who ask their device for reduced motion
// never see it move.
export function RollingNumber({
  value,
  prefix = "",
  suffix = "",
  className = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  // "static": plain text. "ready": reels parked on zero, waiting to be
  // scrolled to. "rolling": reels spinning to the value.
  const [phase, setPhase] = useState<"static" | "ready" | "rolling">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    // Already on screen when the page loads: leave the finished number alone
    // so nothing jumps in front of the reader.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPhase("rolling");
          observer.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    const frame = requestAnimationFrame(() => {
      setPhase("ready");
      observer.observe(el);
    });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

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
              style={{
                transform: phase === "rolling" ? `translateY(-${travel}%)` : "translateY(0)",
                transition: `transform ${duration}s cubic-bezier(0.16, 1, 0.3, 1)`,
              }}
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
