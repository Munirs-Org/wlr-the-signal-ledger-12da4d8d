import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const keyPoints = [
  "Daily concise news briefs",
  "Deep-dive explainers",
  "Live policy trackers",
];

export default function BlogHero() {
  return (
    <section
      aria-labelledby="blog-hero-heading"
      className="wlr-bg-grid bg-background"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <p
            aria-live="polite"
            className="font-mono text-xs uppercase tracking-[0.2em] text-primary"
          >
            Daily Briefings · Washington, DC
          </p>
          <h1
            id="blog-hero-heading"
            className="mt-6 font-serif text-4xl tracking-tight text-ink md:text-6xl"
          >
            Energy &amp; AI News Briefs Blog
          </h1>
          <p className="mx-auto mt-6 max-w-xl font-sans text-lg text-muted-foreground">
            Concise daily briefs, deep-dive explainers, and policy trackers on
            energy infrastructure, AI silicon supply chains, and urban transit.
          </p>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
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
          <div className="mt-10">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:translate-y-px"
            >
              <Link href="/blog">
                Read Today&apos;s Briefings
                <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
        <hr className="mt-16 border-0 border-t border-border" />
      </div>
    </section>
  );
}
