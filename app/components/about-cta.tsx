import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutCta() {
  return (
    <section
      id="values-cta-band"
      aria-labelledby="values-cta-heading"
      className="wlr-bg-dots w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--accent-foreground)]/70">
              Our Commitment
            </p>
            <h2
              id="values-cta-heading"
              className="mt-4 font-serif text-3xl tracking-tight text-[var(--accent-foreground)] md:text-4xl"
            >
              Read Today&apos;s Briefings
            </h2>
            <p className="mt-4 max-w-md font-sans text-base leading-relaxed text-[var(--accent-foreground)]/80">
              Analysts, editors, and researchers dedicated to non-partisan
              reporting and clarity in complex policy landscapes.
            </p>
          </div>

          <Card className="border-[var(--accent-foreground)]/25 bg-transparent shadow-none">
            <CardContent className="p-8 md:p-10">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--accent-foreground)]/70">
                The Daily Ledger
              </p>
              <p className="mt-4 font-serif text-2xl leading-snug text-[var(--accent-foreground)] md:text-3xl">
                Concise briefs on energy infrastructure, AI silicon supply
                chains, and urban transit, published every morning.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-primary text-primary-foreground focus-visible:ring-2 focus-visible:ring-offset-2"
                >
                  <Link href="/blog">
                    Read Today&apos;s Briefings
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-[var(--accent-foreground)]/40 bg-transparent text-[var(--accent-foreground)] hover:bg-[var(--accent-foreground)]/10"
                >
                  <Link href="/contact">Contact the Desk</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
