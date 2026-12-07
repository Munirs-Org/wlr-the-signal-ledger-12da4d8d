import Link from "next/link";

const beats = [
  { label: "Grid Storage", href: "/blog/grid-storage-briefs" },
  { label: "AI Silicon", href: "/blog/ai-silicon-supply-chain" },
  { label: "Transit", href: "/blog/urban-transit-outlook" },
  { label: "Analysis", href: "/blog/clean-energy-policy" },
];

export default function BlogFilterBar() {
  return (
    <section
      id="beat-filter-bar"
      aria-labelledby="beat-filter-bar-heading"
      className="wlr-bg-grid bg-[var(--surface)] py-10 md:py-14"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2 id="beat-filter-bar-heading" className="sr-only">
          Browse by beat
        </h2>

        {/* Dateline row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] py-3">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--muted-foreground,#6b675e)]">
            September 21, 2024
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--muted-foreground,#6b675e)]">
            Washington, DC
          </p>
        </div>

        {/* Beat filter row */}
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] py-3">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--muted-foreground,#6b675e)]">
            Filter briefs by coverage beat.
          </p>
          <nav aria-label="Browse by beat" className="flex min-w-0 flex-wrap items-center gap-4">
            {beats.map((beat) => (
              <Link
                key={beat.label}
                href={beat.href}
                className="whitespace-nowrap font-mono text-sm text-[var(--foreground)] underline-offset-4 transition-opacity hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
              >
                {beat.label}
              </Link>
            ))}
            <Link
              href="/blog"
              className="whitespace-nowrap font-mono text-sm text-[var(--primary)] underline decoration-2 underline-offset-4 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              All Stories
            </Link>
          </nav>
        </div>
      </div>
    </section>
  );
}
