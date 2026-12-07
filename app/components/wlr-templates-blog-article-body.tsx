import Link from "next/link";

const railNotes = [
  {
    label: "Interconnection Queue",
    value: "2,600 GW",
    note: "Proposed generation and storage waiting for grid connection review nationwide.",
  },
  {
    label: "Storage Duration Trend",
    value: "4h+",
    note: "Procurement rules increasingly favor duration over raw megawatts.",
  },
  {
    label: "Coverage Region",
    value: "Washington, DC",
    note: "The Signal Ledger tracks federal policy from the nation's capital.",
  },
];

const takeaways = [
  "Interconnection queues are the primary bottleneck for new storage capacity.",
  "Supply chain constraints on cells shape state-level project timelines.",
  "Procurement rules increasingly favor duration over raw megawatts.",
  "Federal permitting changes alter storage siting economics.",
];

export default function WlrTemplatesBlogArticleBody() {
  return (
    <section
      id="wlr-templates-blog-article-body"
      className="wlr-bg-grid bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="border-t border-border pt-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink/60">
            Explainer
          </p>
          <h2 className="mt-3 font-serif text-3xl tracking-tight text-ink md:text-4xl">
            Why Grid Storage Now
          </h2>
          <p className="mt-3 max-w-prose font-sans text-lg leading-relaxed text-ink/80">
            Battery buildout, interconnection queues, and the policy drivers
            reshaping the US grid.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-12 md:gap-8">
          <div className="min-w-0 md:col-span-8">
            <div className="max-w-prose font-sans text-lg leading-relaxed text-ink/80 first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-6xl first-letter:leading-none first-letter:text-primary">
              <p>
                The United States is adding battery storage faster than any
                other grid resource, yet the projects that matter most are
                stuck in line. Interconnection queues, not capital, now set the
                pace of the transition. Understanding how those queues work,
                and how policy is changing them, is the key to reading every
                storage headline this year.
              </p>
              <p className="mt-6">
                At the same time, cell supply remains tight. Manufacturers are
                scaling domestic capacity, but state-level project timelines
                still bend around component availability. Procurement rules
                are shifting in response: utilities and regulators increasingly
                specify duration targets rather than raw megawatt totals,
                rewarding projects that deliver power when the grid actually
                needs it.
              </p>
              <p className="mt-6">
                Federal permitting changes add a third variable. Siting
                economics for storage now depend as much on review timelines
                and transmission access as on equipment costs. For readers
                tracking the beat, the signal is in the queue data, the
                procurement language, and the fine print of each permitting
                rule.
              </p>
            </div>

            <div className="mt-10 border-l-4 border-primary bg-background p-6 md:p-8">
              <h3 className="font-serif text-xl tracking-tight text-ink md:text-2xl">
                Key Takeaways
              </h3>
              <ul className="mt-4">
                {takeaways.map((item) => (
                  <li
                    key={item}
                    className="border-b border-border py-3 font-sans text-base leading-relaxed text-ink/80 last:border-b-0"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-sans text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Request Coverage Tip
              </Link>
            </div>
          </div>

          <aside className="md:col-span-4">
            <div className="border-t border-border">
              {railNotes.map((note) => (
                <div
                  key={note.label}
                  className="border-b border-border py-5 first:pt-0"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink/60">
                    {note.label}
                  </p>
                  <p className="mt-2 font-serif text-2xl tabular-nums text-ink">
                    {note.value}
                  </p>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-ink/70">
                    {note.note}
                  </p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
