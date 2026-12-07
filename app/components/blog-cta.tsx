import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BlogCta() {
  return (
    <section
      id="blog-cta-band"
      aria-labelledby="blog-cta-heading"
      className="wlr-bg-dots w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-foreground)]">
            Never Miss an Update
          </p>
          <h2
            id="blog-cta-heading"
            className="mt-4 font-serif text-3xl md:text-4xl tracking-tight text-[var(--accent-foreground)]"
          >
            Check Today&apos;s Full Brief
          </h2>
          <p className="mt-4 font-sans text-base text-[var(--accent-foreground)]/90">
            Critical policy moves on grid, silicon, and transit, summarized every morning.
          </p>
          <div className="mt-8 flex justify-center">
            <Button asChild size="lg">
              <Link href="/blog" className="inline-flex items-center gap-2">
                Read Today&apos;s Briefings
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
