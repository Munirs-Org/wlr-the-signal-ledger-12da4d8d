import Link from "next/link";
import { ArrowRight } from "lucide-react";

type TrackerRow = {
  status: "NEW" | "UPDATED" | "TRACKING";
  content: string;
  href: string;
};

const rows: TrackerRow[] = [
  {
    status: "NEW",
    content: "Energy Dept. allocates $50M for grid resilience in the Northwest",
    href: "/blog/grid-storage-briefs",
  },
  {
    status: "UPDATED",
    content: "Semiconductor supply chain rules affecting Washington, DC",
    href: "/blog/ai-silicon-supply-chain",
  },
  {
    status: "TRACKING",
    content: "DC transit funding reauthorization developments",
    href: "/blog/urban-transit-outlook",
  },
  {
    status: "TRACKING",
    content: "Interconnection queue reform and permitting timelines",
    href: "/blog/clean-energy-policy",
  },
];

export default function HomePolicyTrackerTable() {
  return (
    <section
      aria-labelledby="policy-trackers-heading"
      className="w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Trackers
        </p>
        <h2
          id="policy-trackers-heading"
          className="mt-3 font-serif text-3xl md:text-4xl text-ink text-balance"
        >
          Policy Trackers: What We&apos;re Tracking
        </h2>
        <p className="mt-3 max-w-xl font-sans text-base text-foreground">
          Live status labels on the rules shaping energy in Washington.
        </p>

        <div className="mt-10 overflow-hidden rounded-xl border border-border bg-background">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-border">
                <th
                  scope="col"
                  className="w-[160px] px-5 py-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground tabular-nums"
                >
                  Status
                </th>
                <th
                  scope="col"
                  className="px-5 py-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground"
                >
                  Content
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.content}
                  className="border-b border-border last:border-b-0 transition-colors hover:bg-accent/50"
                >
                  <td className="px-5 py-5 align-top tabular-nums">
                    <span className="inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]"
                      />
                      <span className="font-mono text-xs uppercase tracking-[0.15em] text-foreground">
                        [{row.status}]
                        <span className="sr-only"> status</span>
                      </span>
                    </span>
                  </td>
                  <td className="px-5 py-5 align-top">
                    <Link
                      href={row.href}
                      className="group inline-flex min-w-0 items-start gap-2 font-sans text-base text-foreground after:absolute after:inset-0"
                    >
                      <span className="min-w-0 text-balance group-hover:underline">
                        {row.content}
                      </span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8">
          <Link
            href="/blog"
            className="relative z-10 inline-flex items-center gap-2 rounded-md border border-primary px-5 py-2.5 font-sans text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-[var(--primary-foreground)]"
          >
            See full trackers
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
