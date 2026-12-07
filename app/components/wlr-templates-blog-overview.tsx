import Link from "next/link";

const capabilities = [
  {
    title: "Daily news briefs",
    body: "Concise, same-morning briefs on energy infrastructure, AI silicon supply chains, and urban transit, written to be read in under five minutes.",
  },
  {
    title: "Deep-dive explainers",
    body: "Longer-form explainers that unpack how grid interconnection, chip fabrication, and transit funding actually work, with sources cited throughout.",
  },
  {
    title: "Policy trackers",
    body: "Standing trackers follow legislation, agency rulemaking, and federal funding programs so readers can see where each rule stands and what changed.",
  },
  {
    title: "Editorial discipline",
    body: "A single crimson accent, hairline-ruled columns, and a strict daily cadence keep the reading experience calm, credible, and fast.",
  },
];

const benefits = [
  "Signal over noise: every brief is filtered for what actually moves markets and policy.",
  "Coverage across Washington, DC grounded in verified, sourced reporting standards.",
  "A consistent morning rhythm so readers know exactly when to expect each briefing.",
  "Readable on any device with a clean, accessible editorial layout.",
];

const faqs = [
  {
    q: "What does The Signal Ledger cover?",
    a: "The Signal Ledger covers energy infrastructure, AI silicon supply chains, and urban transit through daily news briefs, deep-dive explainers, and standing policy trackers.",
  },
  {
    q: "How often is new reporting published?",
    a: "Briefings follow a daily cadence, with longer explainers and policy tracker updates published as the underlying news develops.",
  },
  {
    q: "How do I get in touch about the blog?",
    a: "Use the Get in Touch button on this page or visit the contact page to send an inquiry directly to the editorial team.",
  },
  {
    q: "Where does the reporting come from?",
    a: "Every brief and explainer is grounded in verified sources, including agency announcements, legislation, and public filings, with citations included in the copy.",
  },
];

export default function WlrTemplatesBlogOverview() {
  return (
    <div className="w-full bg-[#f7f5f0] text-[#141414]">
      {/* Section 1: Hero */}
      <section className="wlr-bg-editorial-rules border-b border-[#d8d4ca]">
        <div className="mx-auto max-w-6xl px-6 pb-20 pt-16 md:pb-24 md:pt-24">
          <p className="mb-4 inline-flex items-center gap-2 rounded-md border border-[#d8d4ca] bg-white px-3 py-1 text-xs font-medium uppercase tracking-widest text-[#c8102e]">
            The Signal Ledger
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            Wlr Templates/Blog | The Signal Ledger
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#141414]/80">
            The Signal Ledger publishes daily concise news briefs, deep-dive
            explainers, and policy trackers covering energy infrastructure, AI
            silicon supply chains, and urban transit. This overview explains
            what the blog delivers, how it is built, and how to reach the
            editorial team.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-[#c8102e] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#a80d26] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8102e]"
            >
              Get in Touch
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center justify-center rounded-lg border border-[#d8d4ca] bg-white px-6 py-3 text-sm font-semibold text-[#141414] transition-colors hover:border-[#141414] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8102e]"
            >
              Read the Blog
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2: Capabilities & Benefits */}
      <section className="border-b border-[#d8d4ca]">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl">
            Wlr Templates/Blog Capabilities &amp; Benefits
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#141414]/80">
            The blog is engineered as an editorial broadsheet: warm paper
            ground, serif display headlines, hairline-ruled columns, and a
            disciplined crimson accent reserved for actions and status.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {capabilities.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-[#d8d4ca] bg-white p-6"
              >
                <span
                  aria-hidden="true"
                  className="mb-3 block h-1 w-8 rounded-full bg-[#c8102e]"
                />
                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#141414]/80">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
          <ul className="mt-10 grid gap-3 rounded-xl border border-[#d8d4ca] bg-[#edeae2] p-6 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 text-sm leading-relaxed">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#c8102e]"
                />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 3: FAQ */}
      <section>
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl">
            Wlr Templates/Blog Frequently Asked Questions
          </h2>
          <div className="mt-10 divide-y divide-[#d8d4ca] rounded-xl border border-[#d8d4ca] bg-white">
            {faqs.map((faq) => (
              <div key={faq.q} className="p-6">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
                  {faq.q}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#141414]/80">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-[#c8102e] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#a80d26] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8102e]"
            >
              Get in Touch
            </Link>
            <p className="text-sm text-[#141414]/70">
              Serving readers with reliable signal ledger coverage across
              Washington, DC.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
