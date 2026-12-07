import Link from "next/link";
import { ArrowRight } from "lucide-react";

type RelatedCard = {
  category: string;
  title: string;
  excerpt: string;
  href: string;
  frameLabel: string;
};

const cards: RelatedCard[] = [
  {
    category: "AI Silicon",
    title: "AI Silicon Supply Chain",
    excerpt:
      "Semiconductor supply chain briefs: fab capacity, export controls, and the packaging bottleneck.",
    href: "/blog/ai-silicon-supply-chain",
    frameLabel: "AI Silicon",
  },
  {
    category: "Transit",
    title: "Urban Transit Outlook",
    excerpt:
      "Urban transit power and infrastructure: electrification timelines and grid interconnects.",
    href: "/blog/urban-transit-outlook",
    frameLabel: "Transit",
  },
  {
    category: "Policy",
    title: "Clean Energy Policy",
    excerpt:
      "DC renewable standards tracking: portfolio targets, procurement rules, and compliance dates.",
    href: "/blog/clean-energy-policy",
    frameLabel: "Policy",
  },
];

export default function WlrTemplatesBlogRelatedGrid() {
  return (
    <section
      id="related-articles"
      aria-labelledby="related-articles-heading"
      className="wlr-bg-editorial-rules border-t border-border bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/60">
              Related Coverage
            </p>
            <h2
              id="related-articles-heading"
              className="mt-3 font-serif text-3xl tracking-tight text-ink md:text-4xl"
            >
              More From the Ledger
            </h2>
            <p className="mt-3 font-sans text-sm text-ink/70">
              Adjacent briefs across energy, AI silicon, and transit.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex shrink-0 items-center gap-2 rounded-[8px] border border-primary px-5 py-2.5 font-sans text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-[var(--primary-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-alt)]"
          >
            All Briefs
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <article
              key={card.href}
              className="group relative flex min-w-0 flex-col overflow-hidden rounded-[12px] border border-border bg-[var(--surface)] transition-shadow focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 focus-within:ring-offset-[var(--surface-alt)] hover:shadow-sm"
            >
              <Link
                href={card.href}
                className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none"
                aria-label={card.title}
              >
                <span className="sr-only">{card.title}</span>
              </Link>
              <div className="flex flex-col p-6">
                <span className="mb-1.5 inline-flex max-w-full self-start truncate rounded-full border border-border bg-[var(--surface-alt)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/60">
                  {card.category}
                </span>
                <h3 className="font-serif text-xl tracking-tight text-ink group-hover:underline">
                  {card.title}
                </h3>
                <p className="mt-2 line-clamp-3 font-sans text-sm text-ink/70">
                  {card.excerpt}
                </p>
              </div>
              <div className="mt-auto px-6 pb-6">
                <div className="flex aspect-video w-full items-center justify-center overflow-hidden rounded-[10px] border border-border bg-[var(--surface-alt)]">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/40">
                    {card.frameLabel}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
