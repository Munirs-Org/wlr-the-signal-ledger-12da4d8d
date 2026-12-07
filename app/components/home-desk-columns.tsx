import Link from "next/link";

type Brief = { title: string; href: string };

type Desk = {
  name: string;
  charter: string;
  briefs: Brief[];
};

const desks: Desk[] = [
  {
    name: "Energy Infrastructure",
    charter: "Grid buildout, permitting, and interconnection queues.",
    briefs: [
      { title: "DOE announces $7B for hydrogen hubs", href: "/blog/grid-storage-briefs" },
      { title: "Policy Shifts Explained", href: "/blog/grid-storage-briefs-policy-shifts-explained" },
      { title: "How Teams Evaluate Grid Storage Briefs", href: "/blog/how-teams-evaluate-grid-storage-briefs" },
    ],
  },
  {
    name: "AI Silicon Supply",
    charter: "Fabs, export controls, and chip supply chains.",
    briefs: [
      { title: "Cost Drivers in 2026", href: "/blog/ai-silicon-supply-cost-drivers-in-2026" },
      { title: "5 Signals Shaping AI Silicon Supply", href: "/blog/5-signals-shaping-ai-silicon-supply" },
      { title: "The Geopolitics of Global Chip Manufacturing", href: "/blog/ai-silicon-supply" },
    ],
  },
  {
    name: "Urban Transit",
    charter: "WMATA budgets, funding notices, and service planning.",
    briefs: [
      { title: "What Drives Urban Transit Outlook", href: "/blog/what-drives-urban-transit-outlook" },
      { title: "Clean Energy Policy vs Legacy Infrastructure", href: "/blog/clean-energy-policy-vs-legacy-infrastructure" },
      { title: "Clean Energy Policy Tracker", href: "/blog/clean-energy-policy" },
    ],
  },
];

export default function HomeDeskColumns() {
  return (
    <section
      id="three-desks"
      className="wlr-bg-editorial-rules bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          // Energy Desk
        </p>
        <h2 className="mt-3 font-serif text-3xl md:text-4xl tracking-tight text-foreground">
          Three Desks, One Ledger
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          Every brief is filed under one of three desks, so you can scan exactly
          the coverage you follow.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {desks.map((desk) => (
            <div key={desk.name} className="border-t border-border pt-6">
              <div className="h-0.5 w-12 bg-primary" aria-hidden="true" />
              <h3 className="mt-5 font-serif text-xl tracking-tight text-foreground">
                {desk.name}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{desk.charter}</p>
              <ul className="mt-6 space-y-4">
                {desk.briefs.map((brief) => (
                  <li key={brief.href} className="border-t border-border pt-4">
                    <Link
                      href={brief.href}
                      className="block line-clamp-2 text-balance text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                    >
                      {brief.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
