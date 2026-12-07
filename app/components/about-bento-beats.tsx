import Link from "next/link";
import { ArrowRight } from "lucide-react";

const beats = [
  {
    index: "01",
    label: "Daily Briefs",
    title: "Concise and readable daily briefs",
    body: "Daily alerts on critical developments in energy, infrastructure, and policy.",
    image: "/assets/images/about__features-2__card-image.webp",
    alt: "Grid-storage facility at dawn",
  },
  {
    index: "02",
    label: "Deep-Dive Explainers",
    title: "Deep-dive policy explainers",
    body: "Comprehensive analysis of regulatory changes and supply chain shifts.",
    image: "/assets/images/about__features-2__card-image-2.webp",
    alt: "Semiconductor fabrication facility at dusk",
  },
  {
    index: "03",
    label: "Newsroom Standards",
    title: "Authoritative newsroom standards",
    body: "Rigorous source verification and data transparency for researchers.",
    image: "/assets/images/about__features-2__card-image-3.webp",
    alt: "Metro platform at dawn",
  },
];

export default function AboutBentoBeats() {
  return (
    <section
      id="about-bento-beats"
      aria-labelledby="about-bento-beats-heading"
      className="wlr-bg-editorial-rules border-y border-border bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-ink/60">
            What We Publish
          </p>
          <h2
            id="about-bento-beats-heading"
            className="mt-3 font-serif text-3xl tracking-tight text-ink md:text-4xl"
          >
            Three beats, one standard of clarity
          </h2>
          <p className="mt-4 font-sans text-sm leading-relaxed text-ink/70 md:text-base">
            Every format is built to deliver signal without noise.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {beats.map((beat) => (
            <article
              key={beat.index}
              className="group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-background transition-colors hover:border-ink/40 focus-within:border-ink/40"
            >
              <div className="aspect-video w-full overflow-hidden border-b border-border">
                <img
                  src={beat.image}
                  alt={beat.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col p-6">
                <span className="mb-1.5 inline-flex max-w-full items-center gap-2 truncate font-mono text-xs uppercase tracking-[0.25em] text-ink/60">
                  <span className="text-primary">{beat.index}</span>
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-primary" />
                  {beat.label}
                </span>
                <h3 className="line-clamp-2 text-balance font-serif text-xl tracking-tight text-ink">
                  {beat.title}
                </h3>
                <p className="mt-2 min-w-0 font-sans text-sm leading-relaxed text-ink/70">
                  {beat.body}
                </p>
              </div>
              <Link
                href="/blog"
                aria-label={`Read more: ${beat.title}`}
                className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              />
            </article>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-primary px-6 py-3 font-sans text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Browse the Blog
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
