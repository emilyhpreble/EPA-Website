import { strategyCallUrl } from "@/lib/site";

// "Book a Strategy Call" band for the Resource Library. The standalone guide
// and tool files in public/resources get the same block from
// public/resources/strategy-call.js; keep the copy in step.
export const strategyCallCopy = {
  guide: {
    headline: "Your playbook is ready. Let’s walk through it.",
    body: "A guide can show you the way. A partner helps you get there. In fifteen minutes, we’ll talk through your event, your goal, and the moments where your room is ready to give more.",
  },
  tool: {
    headline: "You have the numbers. Let’s build the night.",
    body: "This tool gives you the math. A strategy call turns it into a plan. In fifteen minutes, we’ll talk through your goal and the moments that move a room from good to unforgettable.",
  },
  library: {
    headline: "Not sure where to start? Let\u2019s chat.",
    body: "Every event has its own story and its own room. Book fifteen minutes and we’ll find the guide, the strategy, and the next step that fits yours.",
  },
} as const;

export function StrategyCallCta({
  kind,
  campaign,
  content,
}: {
  kind: keyof typeof strategyCallCopy;
  campaign: string;
  content: string;
}) {
  const copy = strategyCallCopy[kind];
  return (
    <section className="pattern-flood py-20 text-cream">
      <div className="mx-auto max-w-3xl px-10 text-center md:px-12">
        <h2 className="display-headline text-4xl italic md:text-5xl">{copy.headline}</h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-cream/85">{copy.body}</p>
        <a
          href={strategyCallUrl(campaign, content)}
          target="_blank"
          rel="noopener"
          className="mt-10 inline-block rounded-full bg-coral px-10 py-4 text-sm font-semibold uppercase tracking-wide text-cream transition-colors hover:bg-cream hover:text-plum"
        >
          Book a Strategy Call
        </a>
        <p className="mt-4 text-sm text-cream/70">A free, 15-minute call with Emily.</p>
      </div>
    </section>
  );
}
