import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function BlogSplit() {
  return (
    <section
      id="deep-dive-feature"
      className="w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-12 md:items-center">
          {/* Left column: copy */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--primary)]">
              Deep-Dive
            </p>
            <h3 className="mt-4 font-serif text-4xl md:text-5xl tracking-tight text-[var(--foreground)]">
              The Geopolitics of Global Chip Manufacturing
            </h3>
            <p className="mt-5 font-sans text-base text-[var(--muted-foreground,#5a564e)]">
              How fab siting, export controls, and substrate supply shape
              semiconductor power. The supply chain is not merely a logistical
              challenge; it is the new landscape of global competition.
            </p>
            <blockquote className="mt-8 border-l-2 border-[var(--primary)] pl-6">
              <span
                aria-hidden="true"
                className="block font-serif text-6xl leading-none text-[var(--primary)]"
              >
                &ldquo;
              </span>
              <p className="mt-2 font-serif text-xl md:text-2xl leading-snug text-[var(--foreground)]">
                The supply chain is not merely a logistical challenge; it is
                the new landscape of global power.
              </p>
            </blockquote>
            <div className="mt-8">
              <Button asChild>
                <Link href="/blog">Read the Deep Dive</Link>
              </Button>
            </div>
          </div>

          {/* Right column: 4:3 cleanroom photograph */}
          <div className="overflow-hidden rounded-xl border border-[var(--border,#d8d4ca)] bg-[var(--surface,#ffffff)]">
            <img
              src="/assets/images/blog__features-2__card-image.webp"
              alt="Wide interior of a semiconductor cleanroom fabrication facility"
              loading="eager"
              decoding="sync"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
