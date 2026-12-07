import Link from "next/link";
import { Button } from "@/components/ui/button";

const keyPoints = [
  "Daily briefs by 6 AM ET",
  "Three dedicated desks",
  "Published from Washington, DC",
];

export default function AboutHero() {
  return (
    <section className="wlr-bg-grid bg-background">
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-20 md:py-28">
        <div className="mx-auto max-w-3xl grid grid-cols-1 gap-6 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Washington, DC
          </p>
          <h1 className="font-serif text-4xl md:text-6xl tracking-tight text-foreground text-balance">
            About The Signal Ledger
          </h1>
          <p className="font-sans text-base md:text-lg text-muted-foreground max-w-xl mx-auto">
            Concise daily briefs, deep-dive explainers, and policy trackers
            covering energy infrastructure, AI silicon supply chains, and urban
            transit.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button asChild>
              <Link
                href="/blog"
                className="focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Read Today&apos;s Briefings
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link
                href="/contact"
                className="focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Contact the Desk
              </Link>
            </Button>
          </div>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2">
            {keyPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 font-sans text-sm text-foreground"
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-primary"
                />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
