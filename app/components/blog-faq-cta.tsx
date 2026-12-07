import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How are briefs verified?",
    a: "Every brief is checked against primary documents: filings, agency releases, and transcripts. We link the source so you can read the original before we summarize it.",
  },
  {
    q: "Where does policy data come from?",
    a: "Our trackers pull from public federal and DC agency datasets, docket records, and budget documents. Each tracker lists its sources and update cadence.",
  },
  {
    q: "How often are trackers updated?",
    a: "Trackers are refreshed as new filings and decisions land, with a weekly review pass. Material changes are flagged in the daily briefing.",
  },
  {
    q: "Do you cover anything beyond the three beats?",
    a: "Energy infrastructure, AI silicon supply chains, and urban transit are the core beats. We take on adjacent policy stories when they directly affect those systems.",
  },
];

export default function BlogFaqCta() {
  return (
    <section
      id="reader-questions"
      aria-labelledby="reader-questions-heading"
      className="w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[3fr_2fr]">
          {/* Left: FAQ accordion */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Reader Questions
            </p>
            <h2
              id="reader-questions-heading"
              className="mt-3 font-serif text-3xl tracking-tight text-ink md:text-4xl"
            >
              Questions From Readers
            </h2>
            <p className="mt-3 max-w-prose font-sans text-base text-muted-foreground">
              How we verify briefs, source policy data, and publish our trackers.
            </p>

            <div className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {faqs.map((item, i) => (
                <details key={item.q} className="group" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-sans text-base font-medium text-ink transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    <span className="text-balance">{item.q}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <p className="pb-5 pr-8 font-sans text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>

          {/* Right: conversion card */}
          <div className="lg:pt-14">
            <div className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 transition-colors hover:border-primary/40 md:p-10">
              <span
                aria-hidden="true"
                className="mb-6 inline-block h-1.5 w-10 rounded-full bg-primary"
              />
              <h3 className="font-serif text-2xl tracking-tight text-ink md:text-3xl">
                Read Today&apos;s Briefings
              </h3>
              <p className="mt-3 font-sans text-base leading-relaxed text-muted-foreground">
                Concise daily briefs on energy infrastructure, AI silicon supply
                chains, and urban transit, filed from Washington, DC.
              </p>
              <Link
                href="/blog"
                className="mt-8 inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-primary px-6 py-3 font-sans text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Read Today&apos;s Briefings
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
