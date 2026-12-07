import Link from "next/link";
import { Check } from "lucide-react";

const topics = [
  { label: "Energy", href: "/blog/grid-storage-briefs" },
  { label: "AI Silicon", href: "/blog/ai-silicon-supply" },
  { label: "Transit", href: "/blog/urban-transit-outlook" },
];

const keyPoints = [
  "217 entries in the ledger",
  "Updated daily by 6:00 AM ET",
  "Verified policy source links",
];

export default function BlogHero() {
  return (
    <section
      aria-labelledby="blog-hero-heading"
      className="wlr-bg-editorial-rules bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto grid max-w-3xl grid-cols-1 justify-items-center gap-6 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            The Ledger
          </p>

          <h1
            id="blog-hero-heading"
            className="font-serif text-5xl tracking-tight text-foreground md:text-7xl"
          >
            Energy &amp; AI News Briefs Blog
          </h1>

          <p className="max-w-2xl font-sans text-lg text-muted-foreground">
            Daily concise briefs, deep-dive explainers, and policy trackers on
            energy infrastructure, AI silicon supply chains, and urban transit,
            published from Washington, DC.
          </p>

          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {keyPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 font-sans text-sm text-foreground"
              >
                <Check aria-hidden="true" className="h-4 w-4 text-primary" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/blog"
            className="inline-flex items-center justify-center rounded-[8px] bg-primary px-6 py-3 font-sans text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Read Today&apos;s Briefings
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {topics.map((topic) => (
              <Link
                key={topic.label}
                href={topic.href}
                className="rounded-[6px] border border-border bg-surface px-4 py-2 font-mono text-sm text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                [ {topic.label} ]
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-12 h-px w-full bg-border" aria-hidden="true" />
      </div>
    </section>
  );
}
