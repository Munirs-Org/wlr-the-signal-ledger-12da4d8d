import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AboutCtaBand() {
  return (
    <section
      aria-labelledby="about-closing-cta-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/60">
            // Daily Cadence
          </p>
          <h2
            id="about-closing-cta-heading"
            className="mt-4 font-serif text-3xl md:text-5xl text-[var(--accent-foreground)] text-balance"
          >
            A closing daily cadence of publication
          </h2>
          <p className="mt-5 font-sans text-base text-[var(--accent-foreground)]/70">
            Every briefing lands before the policy conversation begins. Join the
            readers who start their day with the Ledger.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              className="bg-primary text-primary-foreground focus-visible:ring-2 focus-visible:ring-offset-2"
            >
              <Link href="/blog">Read Today&apos;s Briefings</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-[var(--accent-foreground)]/40 bg-transparent text-[var(--accent-foreground)] hover:bg-[var(--accent-foreground)]/10"
            >
              <Link href="/contact">Contact the Desk</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
