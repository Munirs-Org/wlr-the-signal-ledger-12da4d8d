import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BlogFeaturedStory() {
  return (
    <section className="wlr-bg-grid bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-10 border border-border bg-card p-6 md:p-10 lg:grid-cols-2">
          {/* Left: hairline-framed documentary photo */}
          <div className="group relative min-w-0 overflow-hidden rounded-lg border border-border bg-surface-alt">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src="/assets/images/blog__features-2__card-image.webp"
                alt="Transmission towers silhouetted against a dusk sky over open farmland"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Right: copy column */}
          <div className="flex min-w-0 flex-col justify-center">
            <span className="mb-4 inline-flex w-fit items-center rounded-md bg-primary px-3 py-1 font-mono text-xs uppercase tracking-[0.2em] text-primary-foreground">
              Breaking
            </span>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Featured Lead Story
            </p>
            <h2 className="font-serif text-3xl tracking-tight text-ink md:text-4xl">
              Federal Funding for Grid Resilience Accelerates
            </h2>
            <p className="mt-4 max-w-prose font-sans text-base text-muted-foreground">
              New federal allocations direct $50M toward transmission hardening
              and substation upgrades, with Washington, DC utilities positioned
              among the first recipients.
            </p>
            <div className="mt-6">
              <Link
                href="/blog"
                className="relative z-10 inline-flex items-center gap-2 font-sans text-sm font-medium text-foreground underline-offset-4 hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Read Article
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
