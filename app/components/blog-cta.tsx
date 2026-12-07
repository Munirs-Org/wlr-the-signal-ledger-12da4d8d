import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function BlogCta() {
  return (
    <section
      id="newsletter-cta-band"
      aria-labelledby="newsletter-cta-heading"
      className="wlr-bg-studio-glow w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto grid max-w-2xl grid-cols-1 justify-items-center gap-6 text-center">
          <h2
            id="newsletter-cta-heading"
            className="font-serif text-4xl text-[var(--accent-foreground)] md:text-5xl"
          >
            Daily Insights, Straight to Your Inbox
          </h2>
          <p className="font-sans text-lg text-[var(--accent-foreground)]/80">
            Concise. Authoritative. Essential.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-2 bg-[var(--primary)] text-[var(--primary-foreground)] transition-transform hover:translate-y-0.5 focus-visible:ring-2 focus-visible:ring-offset-2"
          >
            <Link href="/blog">Read Today&apos;s Briefings</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
