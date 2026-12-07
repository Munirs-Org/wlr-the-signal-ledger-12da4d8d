import Link from "next/link";

const keyPoints = [
  "Daily concise news briefs",
  "Deep-dive policy explainers",
  "Live policy trackers",
];

export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="wlr-bg-grid relative w-full bg-background"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 text-center">
          {/* Eyebrow kicker between hairline rules */}
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="h-px flex-1 bg-border" />
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-ink/60">
              Today&rsquo;s Ledger
            </p>
            <span aria-hidden="true" className="h-px flex-1 bg-border" />
          </div>

          <h1
            id="about-hero-heading"
            className="font-serif text-5xl tracking-tight text-ink tabular-nums md:text-7xl"
          >
            About The Signal Ledger
          </h1>

          {/* Mono dateline rule */}
          <div className="border-y border-border py-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink/60 tabular-nums min-w-0">
              Washington, DC
            </p>
          </div>

          <p className="font-sans text-base leading-relaxed text-ink/70 md:text-lg">
            Concise daily briefs, deep-dive explainers, and policy trackers on
            energy infrastructure, AI silicon supply chains, and urban transit,
            published from Washington, DC.
          </p>

          {/* Key points with neutral markers (accent budget reserved for CTA) */}
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {keyPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 font-sans text-sm text-ink/80"
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-ink/40"
                />
                {point}
              </li>
            ))}
          </ul>

          <div className="flex justify-center pt-2">
            <Link
              href="/blog"
              className="inline-flex items-center justify-center rounded-[8px] bg-primary px-6 py-3 font-sans text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Read Today&rsquo;s Briefings
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
