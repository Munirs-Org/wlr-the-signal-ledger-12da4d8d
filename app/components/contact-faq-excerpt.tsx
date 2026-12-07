import Link from "next/link";
import { ArrowRight } from "lucide-react";

const faqs = [
  {
    question: "Is my communication secure?",
    answer:
      "Yes. Tips sent through our secure channels are encrypted and reviewed only by the editors on the relevant beat.",
  },
  {
    question: "How do I submit a correction?",
    answer:
      "Use the Corrections channel or the memo form and select Corrections as the subject. We review every submission within one business day.",
  },
  {
    question: "Are there specific formats for tips?",
    answer:
      "Short summaries with dates, locations, and sources review fastest. Attachments are welcome, but a clear summary helps us triage.",
  },
];

export default function ContactFaqExcerpt() {
  return (
    <section
      id="faq-excerpt"
      aria-labelledby="faq-excerpt-heading"
      className="w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink/50">
          Reader Questions
        </p>
        <h2
          id="faq-excerpt-heading"
          className="mt-3 font-serif text-4xl text-ink text-balance"
        >
          FAQ Excerpt: Ledger Questions
        </h2>
        <p className="mt-3 max-w-xl font-sans text-base text-ink/70">
          Quick answers before you write in.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group relative min-w-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:outline-none"
            >
              <summary className="cursor-pointer list-none font-sans text-lg font-medium text-ink text-balance marker:hidden [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-3">
                  <span>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="mt-1 shrink-0 font-mono text-sm text-ink/40 transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 font-sans text-base leading-relaxed text-ink/70">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-sans text-sm font-medium text-[var(--primary)] underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:outline-none"
          >
            View All Reader Questions
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
