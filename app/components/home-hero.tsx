import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function HomeHero() {
  return (
    <section className="wlr-bg-editorial-rules bg-background">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-3xl border-x border-border py-20 md:py-28">
          <div className="grid grid-cols-1 gap-6 text-center">
            <p
              aria-live="polite"
              className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground"
            >
              Energy &amp; AI News Briefs
            </p>
            <h1 className="font-serif text-4xl md:text-6xl tracking-tight text-foreground text-balance">
              The Briefing That Beats the Noise
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto">
              Daily concise briefs, deep-dive explainers, and live policy
              trackers on energy, AI silicon, and transit, written for
              analysts, founders, and researchers.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button asChild>
                <Link href="/blog">Read Today&apos;s Briefings</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/blog">View Explainer Archive</Link>
              </Button>
            </div>
            <ul className="mx-auto mt-2 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {[
                "Daily briefs by 6:00 AM ET",
                "Policy trackers with status chips",
                "Published from Washington, DC",
              ].map((point) => (
                <li
                  key={point}
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
