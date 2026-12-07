import Link from "next/link";

export default function ContactCtaBand() {
  return (
    <section
      id="briefings-cta"
      aria-labelledby="briefings-cta-heading"
      className="wlr-bg-studio-glow w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/70">
            Daily Briefings
          </p>
          <h2
            id="briefings-cta-heading"
            className="mt-4 font-serif text-4xl md:text-5xl text-[var(--accent-foreground)]"
          >
            Stay Informed with Daily DC Policy Insights.
          </h2>
          <p className="mt-5 font-sans text-lg text-[var(--accent-foreground)]/80">
            Concise briefs and policy trackers on energy, silicon, and transit,
            filed every weekday from Washington.
          </p>
          <div className="mt-8">
            <Link
              href="/blog"
              className="inline-flex items-center justify-center rounded-[8px] bg-[var(--primary)] px-8 py-3 font-sans text-base font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Read Today&apos;s Briefings
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
