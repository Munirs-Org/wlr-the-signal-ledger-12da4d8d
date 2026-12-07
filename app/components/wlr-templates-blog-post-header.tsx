import Link from "next/link";
import { Badge } from "@/components/ui/badge";

const metadata = ["WASHINGTON, DC", "SEPTEMBER 21, 2024", "15 MINUTE READ"];

export default function WlrTemplatesBlogPostHeader() {
  return (
    <section className="wlr-bg-grid bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Centered editorial masthead */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex items-center justify-center gap-4">
            <span aria-hidden="true" className="h-px w-16 flex-1 bg-border md:w-24" />
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink/60">
              Today&apos;s Ledger
            </p>
            <span aria-hidden="true" className="h-px w-16 flex-1 bg-border md:w-24" />
          </div>

          <h1 className="mt-6 font-serif text-4xl tracking-tight text-ink text-balance md:text-6xl">
            Grid Storage Briefs
          </h1>

          <p className="mx-auto mt-5 max-w-2xl font-sans text-base text-ink/70">
            Daily concise briefs and deep-dive explainers on energy infrastructure
            from Washington, DC.
          </p>

          <div className="mt-8">
            <Link
              href="/blog"
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 font-sans text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Read Today&apos;s Briefings
            </Link>
          </div>
        </div>

        {/* Hairline-ruled mono metadata row */}
        <div className="mx-auto mt-12 max-w-4xl border-y border-border">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 py-3">
            {metadata.map((item, i) => (
              <span key={item} className="flex items-center gap-6">
                {i > 0 && (
                  <span aria-hidden="true" className="hidden h-3 w-px bg-border md:block" />
                )}
                <span className="font-mono text-xs uppercase tracking-[0.15em] text-ink/60 tabular-nums">
                  {item}
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Category badge and article title block, left-aligned */}
        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6">
          <div>
            <Badge
              variant="secondary"
              className="mb-4 inline-flex max-w-full truncate rounded-sm px-3 py-1 font-mono text-xs uppercase tracking-[0.15em] focus-visible:ring-2 focus-visible:ring-primary"
            >
              Energy
            </Badge>
            <h2 className="font-serif text-3xl tracking-tight text-ink text-balance md:text-4xl">
              Grid Storage Briefs
            </h2>
            <p className="mt-3 max-w-2xl font-sans text-base text-ink/70">
              Policy drivers, supply chain bottlenecks, and deployment signals
              across the US grid storage market, tracked daily from Washington, DC.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
