import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const briefs = [
  {
    category: "AI Silicon",
    title: "NVIDIA's latest chip design faces supply chain hurdles",
    time: "5:00 AM",
    href: "/blog/ai-silicon-supply",
  },
  {
    category: "Energy",
    title: "White House proposes new NEPA streamlining for transmission projects",
    time: "5:00 AM",
    href: "/blog/clean-energy-policy",
  },
  {
    category: "AI Silicon",
    title: "TSMC Arizona fab delays intensify silicon geopolitics",
    time: "6:00 AM",
    href: "/blog/ai-silicon-supply-cost-drivers-in-2026",
  },
  {
    category: "Transit",
    title: "Metro board weighs funding plan for signal modernization",
    time: "6:00 AM",
    href: "/blog/urban-transit-outlook",
  },
];

export default function HomeBriefsBento() {
  return (
    <section
      id="todays-briefings"
      aria-labelledby="todays-briefings-heading"
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Latest Briefs
            </p>
            <h2
              id="todays-briefings-heading"
              className="mt-3 font-serif text-3xl tracking-tight text-foreground md:text-4xl"
            >
              Today&apos;s Briefings
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Explore Energy &amp; AI News Briefs filed from the energy, silicon,
              and transit desks.
            </p>
          </div>
          <Button asChild variant="outline" className="shrink-0">
            <Link href="/blog">
              View Explainer Archive
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          {/* Lead story column */}
          <article className="md:col-span-5">
            <Link
              href="/blog/grid-storage-briefs"
              className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <div className="flex flex-col">
                <Badge
                  variant="secondary"
                  className="mb-3 inline-flex max-w-full self-start truncate"
                >
                  Lead Story
                </Badge>
                <h3 className="min-w-0 font-serif text-2xl leading-snug tracking-tight text-foreground group-hover:underline md:text-3xl">
                  Grid Upgrades: The High-Stakes Race for Transmission Capacity
                </h3>
                <p className="mt-3 text-sm text-muted-foreground">
                  Demand from data centers and electrified transit is colliding
                  with an aging grid. We track where new lines are approved,
                  stalled, and paid for.
                </p>
              </div>
              <div className="mt-6 overflow-hidden rounded-xl border border-border bg-surface">
                <img
                  src="/assets/images/home__features-4__card-image.webp"
                  alt="Transmission towers at golden hour beside the lead grid capacity briefing"
                  loading="eager"
                  decoding="sync"
                  className="aspect-[3/2] w-full object-cover"
                />
              </div>
              <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground tabular-nums">
                Filed 5:00 AM · Washington, DC
              </p>
            </Link>
          </article>

          {/* 2x2 ruled brief grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:col-span-7 md:gap-8">
            {briefs.map((brief) => (
              <Card
                key={brief.title}
                className="relative overflow-hidden rounded-xl border-border bg-surface transition-colors hover:border-foreground/30"
              >
                <Link
                  href={brief.href}
                  aria-label={brief.title}
                  className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <CardHeader>
                  <div className="flex flex-col">
                    <Badge
                      variant="outline"
                      className="mb-1.5 inline-flex max-w-full self-start truncate"
                    >
                      {brief.category}
                    </Badge>
                    <CardTitle className="min-w-0 text-balance font-serif text-lg leading-snug group-hover:underline">
                      {brief.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm text-muted-foreground">
                    A concise read on what changed, who decides, and what it
                    means for the market.
                  </CardDescription>
                  <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground tabular-nums">
                    {brief.time}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
