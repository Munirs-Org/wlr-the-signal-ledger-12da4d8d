import Link from "next/link";
import { Badge } from "@/components/ui/badge";

type TrackerRow = {
  status: "Updated" | "Pending" | "Active";
  title: string;
  updated: string;
  href: string;
};

const rows: TrackerRow[] = [
  {
    status: "Updated",
    title: "H.R. 1374, Energy Permitting Reform Act of 2023",
    updated: "Oct 25, 2024",
    href: "/blog/clean-energy-policy",
  },
  {
    status: "Pending",
    title: "CHIPs Act Notice of Funding Opportunity, Commercial Fabrication Facilities",
    updated: "Oct 18, 2024",
    href: "/blog/ai-silicon-supply",
  },
  {
    status: "Active",
    title: "USDOT Federal Transit Administration Notice of Funding Opportunity",
    updated: "Oct 22, 2024",
    href: "/blog/urban-transit-outlook",
  },
];

const statusStyles: Record<TrackerRow["status"], string> = {
  Updated: "border-primary/40 bg-primary/10 text-primary",
  Pending: "border-border bg-surface-alt text-foreground",
  Active: "border-primary/40 bg-primary text-primary-foreground",
};

export default function HomeTrackerTable() {
  return (
    <section className="w-full bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Policy Trackers
              </p>
              <h2 className="mt-4 font-serif text-3xl tracking-tight text-foreground md:text-4xl">
                Track the Rules That Move Markets
              </h2>
              <p className="mt-4 max-w-sm text-sm text-muted-foreground">
                Live status on the funding notices and bills shaping energy,
                silicon, and transit.
              </p>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-8">
            <div className="overflow-hidden rounded-xl border border-border bg-surface">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <caption className="sr-only">
                  Policy tracker: status of funding notices and bills
                </caption>
                <thead>
                  <tr className="border-b border-border bg-surface-alt/60">
                    <th
                      scope="col"
                      className="px-5 py-3 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground"
                    >
                      Status
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-3 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground"
                    >
                      Notice
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-3 text-right font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground"
                    >
                      Last Updated
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr
                      key={row.title}
                      className="border-b border-border last:border-b-0 transition-colors hover:bg-muted/50"
                    >
                      <td className="px-5 py-4 align-top">
                        <Badge
                          variant="outline"
                          className={`inline-flex max-w-full truncate whitespace-nowrap rounded-md border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider ${statusStyles[row.status]}`}
                        >
                          {row.status}
                        </Badge>
                      </td>
                      <td className="min-w-0 px-5 py-4 align-top">
                        <Link
                          href={row.href}
                          className="after:absolute after:inset-0 line-clamp-2 text-balance text-sm font-medium text-foreground hover:text-primary"
                        >
                          {row.title}
                        </Link>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right align-top font-mono text-sm tabular-nums text-muted-foreground">
                        {row.updated}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 font-mono text-xs text-muted-foreground">
              Statuses reviewed daily. Full tracker coverage in{" "}
              <Link
                href="/blog"
                className="relative z-10 underline underline-offset-4 hover:text-primary"
              >
                the briefing archive
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
