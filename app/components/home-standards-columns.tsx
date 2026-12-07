import Link from "next/link";

const standards = [
  {
    label: "01",
    title: "Source verification",
    body: "Every brief cites primary documents. We read the filings, budgets, and dockets ourselves before a single line is published.",
  },
  {
    label: "02",
    title: "Non-partisan analysis",
    body: "Written for analysts, founders, and researchers. We follow the evidence across energy, silicon, and transit without a partisan lens.",
  },
  {
    label: "03",
    title: "Data transparency",
    body: "Our policy trackers link to the underlying datasets, so you can check every figure against the source material.",
  },
];

export default function HomeStandardsColumns() {
  return (
    <section
      id="standards"
      className="wlr-bg-editorial-rules border-y border-border bg-[var(--surface-alt)] py-20 md:py-28"
      aria-labelledby="standards-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-mono text-sm uppercase tracking-widest text-foreground">
          Standards
        </p>
        <h2
          id="standards-heading"
          className="mt-3 font-serif text-3xl md:text-4xl text-ink text-balance"
        >
          Our Standards: How We Report
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 divide-y divide-border md:grid-cols-3 md:gap-8 md:divide-x md:divide-y-0">
          {standards.map((item) => (
            <div key={item.label} className="md:px-8 first:md:pl-0 last:md:pr-0">
              <p className="font-mono text-sm tabular-nums text-primary">
                {item.label}
              </p>
              <h3 className="mt-3 font-serif text-xl text-ink">{item.title}</h3>
              <p className="mt-3 font-sans text-base text-muted-foreground">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-foreground underline-offset-4 hover:text-primary hover:underline"
          >
            About our newsroom
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
