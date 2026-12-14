"use client";

import { useEffect, useState } from "react";

// How long each quote stays up before the next one slides in.
const AUTO_ADVANCE_MS = 7000;

export type Testimonial = { quote: string; author: string; org: string };

export function TestimonialSlider({
  items,
  variant = "split",
}: {
  items: Testimonial[];
  variant?: "split" | "centered";
}) {
  const [i, setI] = useState(0);
  const prev = () => setI((p) => (p - 1 + items.length) % items.length);
  const next = () => setI((p) => (p + 1) % items.length);

  // Auto-advance: the quotes change on their own every few seconds. It waits
  // while the visitor is pointing at or tabbing through the quote, stops for
  // good once they use the arrows, and never runs for visitors who ask their
  // device for reduced motion.
  const [paused, setPaused] = useState(false);
  const [manual, setManual] = useState(false);
  useEffect(() => {
    if (paused || manual || items.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!document.hidden) setI((p) => (p + 1) % items.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [paused, manual, items.length]);
  const hold = {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
  };
  const goPrev = () => {
    setManual(true);
    prev();
  };
  const goNext = () => {
    setManual(true);
    next();
  };

  // Every quote is laid out in the same spot and only the current one shows,
  // so the block is always as tall as the longest quote and the page below
  // never jumps when the quote changes.
  const stack = (render: (t: Testimonial) => React.ReactNode) => (
    <div className="grid">
      {items.map((t, idx) => (
        <div
          key={idx}
          aria-hidden={idx !== i}
          className={`col-start-1 row-start-1 transition-opacity duration-700 motion-reduce:transition-none ${
            idx === i ? "opacity-100" : "invisible opacity-0"
          }`}
        >
          {render(t)}
        </div>
      ))}
    </div>
  );

  if (variant === "centered") {
    // Cream italic quote on olive bg, with arrow buttons + dots
    return (
      <figure className="relative" {...hold}>
        <div className="flex items-center justify-center gap-8">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 shrink-0 items-center justify-center text-4xl leading-none text-plum hover:text-cream"
          >
            ‹
          </button>

          <div className="max-w-2xl" aria-live="off">
            {stack((t) => (
              <blockquote>
                <p className="display-headline display-headline-upright whitespace-pre-line text-2xl leading-snug text-plum md:text-3xl">
                  {t.quote}
                </p>
                <figcaption className="mt-8 text-sm text-plum">
                  {t.author}, {t.org}
                </figcaption>
              </blockquote>
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next testimonial"
            className="flex h-11 w-11 shrink-0 items-center justify-center text-4xl leading-none text-plum hover:text-cream"
          >
            ›
          </button>
        </div>

        <div className="mt-8 flex justify-center gap-2" aria-hidden>
          {items.map((_, idx) => (
            <span
              key={idx}
              className={`block h-2 w-2 rounded-full ${idx === i ? "bg-plum" : "bg-plum/30"}`}
            />
          ))}
        </div>
      </figure>
    );
  }

  // Split variant — used on homepage testimonials right column
  return (
    <figure className="relative" {...hold}>
      <span aria-hidden className="display-headline block text-7xl text-coral leading-none">&ldquo;</span>

      <div className="mt-4">
        {stack((t) => (
          <blockquote>
            <p className="display-headline display-headline-upright whitespace-pre-line text-2xl leading-snug text-plum md:text-3xl">{t.quote}</p>
            <figcaption className="mt-8 text-sm text-coral-text">
              {t.author}, {t.org}
            </figcaption>
          </blockquote>
        ))}
      </div>

      {items.length > 1 && (
        <div className="mt-10 -ml-3 flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center text-2xl text-coral-text hover:text-plum"
          >
            ‹
          </button>
          <span className="text-sm text-plum">
            {i + 1} / {items.length}
          </span>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center text-2xl text-coral-text hover:text-plum"
          >
            ›
          </button>
        </div>
      )}
    </figure>
  );
}
