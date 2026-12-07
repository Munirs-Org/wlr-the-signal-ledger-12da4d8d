import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ContactCta() {
  return (
    <section
      id="briefing-cta"
      aria-label="Make It Part of Your Morning"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/60">
            // The Signal Ledger
          </p>
          <h2 className="mt-4 font-serif text-4xl tracking-tight text-[var(--accent-foreground)] md:text-5xl">
            Make It Part of Your Morning
          </h2>
          <p className="mt-5 font-sans text-base text-[var(--accent-foreground)]/70">
            Concise briefs and policy trackers on energy, silicon, and transit,
            published from Washington, DC.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              className="bg-[var(--primary)] text-[var(--primary-foreground)] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              <Link href="/blog">Read Today&apos;s Briefings</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-[var(--accent-foreground)]/40 bg-transparent text-[var(--accent-foreground)] hover:bg-[var(--accent-foreground)]/10 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              <Link href="/contact">Contact the Desk</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
