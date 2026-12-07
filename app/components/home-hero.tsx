"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const keyPoints = [
  "Daily briefs, one page each",
  "Policy trackers with status labels",
  "Written for analysts and founders",
];

export default function HomeHero() {
  return (
    <section className="wlr-bg-grid bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-3xl text-center">
          {/* Eyebrow between hairline rules */}
          <div className="flex items-center gap-4">
            <span className="h-px flex-1 bg-border" aria-hidden="true" />
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Today&rsquo;s Ledger
            </p>
            <span className="h-px flex-1 bg-border" aria-hidden="true" />
          </div>

          {/* Serif masthead H1 */}
          <h1 className="mt-6 font-serif text-4xl md:text-6xl tracking-tight text-foreground">
            Energy in Washington
          </h1>

          {/* Mono dateline */}
          <div className="mt-6 border-y border-border py-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground tabular-nums">
              Washington, DC | Daily Energy &amp; Infrastructure Policy
            </p>
          </div>

          {/* Serif headline */}
          <p className="mt-8 font-serif text-2xl md:text-3xl tracking-tight text-foreground">
            Energy in Washington, Read Daily
          </p>

          {/* Sans subheading */}
          <p className="mx-auto mt-4 max-w-xl font-sans text-lg text-muted-foreground">
            Concise daily briefs, deep-dive explainers, and policy trackers on
            energy infrastructure, AI silicon, and urban transit.
          </p>

          {/* Key points with check icons */}
          <ul className="mx-auto mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {keyPoints.map((point) => (
              <li
                key={point}
                className="inline-flex items-center gap-2 font-sans text-sm text-foreground"
              >
                <Check
                  className="h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                {point}
              </li>
            ))}
          </ul>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild>
              <Link href="/blog">Read Today&rsquo;s Briefings</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/blog">Explore Topics</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
