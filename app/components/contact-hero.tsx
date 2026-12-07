import Link from "next/link";
import { Button } from "@/components/ui/button";

const keyPoints = [
  "Daily concise briefs and policy trackers",
  "Verified standards, dedicated reader care",
  "Serving Washington, DC",
];

export default function ContactHero() {
  return (
    <section
      id="contact-hero"
      className="wlr-bg-grid bg-background border-b border-border"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink/50">
            Newsroom Desk / Washington, DC
          </p>
          <h1 className="mt-4 text-balance font-serif text-5xl tracking-tight text-ink md:text-6xl">
            Contact The Signal Ledger
          </h1>
          <p className="mx-auto mt-6 max-w-xl font-sans text-lg text-ink/70">
            Reach the newsroom about briefings, corrections, partnerships, or
            tips on energy infrastructure, AI silicon, and urban transit.
          </p>
          <ul className="mx-auto mt-8 flex max-w-xl flex-col items-center gap-2 sm:flex-row sm:justify-center sm:gap-6">
            {keyPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 font-sans text-sm text-ink/70"
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Button asChild size="lg">
              <Link href="/blog">Read Today&apos;s Briefings</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
