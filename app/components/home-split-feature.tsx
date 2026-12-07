import Link from "next/link";
import { ArrowRight } from "lucide-react";

const keyPoints = [
  "Field-reported, dawn and dusk photography",
  "Every claim linked to a primary source",
  "One deep dive per week, no filler",
];

export default function HomeSplitFeature() {
  return (
    <section className="wlr-bg-grid bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-12 md:items-center">
          <figure className="border border-[var(--color-border)] bg-white p-2">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                src="/assets/images/home__features-4__card-image.webp"
                alt="Transmission towers silhouetted at dusk"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Transmission corridor, field reporting
            </figcaption>
          </figure>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Deep Dives
            </p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl text-ink">
              Beyond the Brief
            </h2>
            <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground md:first-letter:font-serif md:first-letter:text-5xl md:first-letter:float-left md:first-letter:mr-2">
              Long-form explainers shot and reported in the field: transmission
              buildouts, storage siting, and the permitting fights that decide
              what gets built.
            </p>
            <ul className="mt-6 space-y-2">
              {keyPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 font-sans text-sm text-ink"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]"
                  />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-[8px] bg-[var(--color-primary)] px-5 py-2.5 font-sans text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2"
              >
                Read the latest deep dive
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
