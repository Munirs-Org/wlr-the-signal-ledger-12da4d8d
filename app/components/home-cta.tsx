import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomeCta() {
  return (
    <section
      aria-labelledby="home-cta-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]/80">
            Subscriptions
          </p>
          <h2
            id="home-cta-heading"
            className="mt-4 font-serif text-3xl md:text-4xl text-[var(--accent-foreground)]"
          >
            Read Today&apos;s Briefings
          </h2>
          <p className="mt-4 font-sans text-base text-[var(--accent-foreground)]/90">
            One concise page on energy in Washington, every weekday morning.
          </p>
          <div className="mt-8 flex justify-center">
            <Button
              asChild
              size="lg"
              className="bg-[var(--primary-foreground)] text-[var(--accent)] hover:bg-[var(--primary-foreground)]/90 focus-visible:ring-2 focus-visible:ring-[var(--primary-foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              <Link href="/blog">Start Reading</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
