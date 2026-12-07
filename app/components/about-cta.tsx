import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutCta() {
  return (
    <section
      id="values-cta-band"
      aria-labelledby="values-cta-heading"
      className="wlr-bg-dots w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/70">
              Our Commitment
            </p>
            <h2
              id="values-cta-heading"
              className="mt-4 font-serif text-3xl tracking-tight text-white md:text-4xl"
            >
              Read Today&apos;s Briefings
            </h2>
            <p className="mt-4 max-w-md font-sans text-base leading-relaxed text-white/85">
              Analysts, editors, and researchers dedicated to non-partisan
              reporting and clarity in complex policy landscapes.
            </p>
          </div>

          <div className="min-w-0 rounded-xl border border-white/30 p-8 md:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/70">
              The Daily Ledger
            </p>
            <p className="mt-4 font-serif text-2xl leading-snug text-white md:text-3xl">
              Concise briefs on energy infrastructure, AI silicon supply
              chains, and urban transit, published every morning.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/blog"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[8px] bg-white px-6 py-3 font-sans text-sm font-semibold text-[#c8102e] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
              >
                Read Today&apos;s Briefings
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] border border-white/50 px-6 py-3 font-sans text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
              >
                Contact the Desk
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
