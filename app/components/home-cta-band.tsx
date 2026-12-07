import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomeCtaBand() {
  return (
    <section
      aria-labelledby="morning-cta-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-6 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/80">
            {"// The Signal Ledger"}
          </p>
          <h2
            id="morning-cta-heading"
            className="font-serif text-3xl tracking-tight text-white md:text-5xl"
          >
            Make It Part of Your Morning
          </h2>
          <div
            aria-hidden="true"
            className="mx-auto h-0.5 w-16 bg-white/90"
          />
          <p className="text-sm text-white/80">
            One concise briefing across energy, AI silicon, and transit, filed
            daily from Washington, DC.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/blog">Read Today&apos;s Briefings</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/60 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/contact">Contact the Desk</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
