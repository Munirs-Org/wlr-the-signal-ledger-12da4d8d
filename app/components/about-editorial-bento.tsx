import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const desks = [
  {
    label: "// Energy Infrastructure Desk",
    title: "Energy Infrastructure Desk",
    description:
      "Transmission permits, grid buildout, and regulatory docket coverage for teams that need the signal behind the filings.",
    image: "/assets/images/blog__product-grid__card-image.webp",
    alt: "High-voltage transmission towers at golden hour",
    href: "/blog/grid-storage-briefs",
  },
  {
    label: "// AI Silicon Supply Chain Desk",
    title: "AI Silicon Supply Chain Desk",
    description:
      "Fab capacity, export controls, and chip logistics tracking, distilled into concise briefs for operators and investors.",
    image: "/assets/images/about__features__card-image-2.webp",
    alt: "Silicon wafer handled inside a cleanroom fabrication line",
    href: "/blog/ai-silicon-supply",
  },
  {
    label: "// Urban Transit Desk",
    title: "Urban Transit Desk",
    description:
      "Federal funding opportunities and metropolitan rail program milestones, tracked from authorization through delivery.",
    image: "/assets/images/home__features-4__card-image-3.webp",
    alt: "Urban metro platform receding toward a strong horizon line",
    href: "/blog/urban-transit-outlook",
  },
];

export default function AboutEditorialBento() {
  return (
    <section
      id="desk-ledger"
      aria-labelledby="desk-ledger-heading"
      className="wlr-bg-editorial-rules bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          {/* Left: monospace desk labels column */}
          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              {"// The Three Desks"}
            </p>
            <h2
              id="desk-ledger-heading"
              className="mt-4 font-serif text-3xl tracking-tight text-foreground md:text-4xl"
            >
              About The Signal Ledger Story
            </h2>
            <p className="mt-4 max-w-md font-sans text-base leading-relaxed text-muted-foreground">
              The Ledger arose from a need for focused, professional-grade
              intelligence in three specific domains, bridging industry
              insiders and policy influencers.
            </p>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 font-sans text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Start a Subscription Inquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right: rows of thumbnail + prose, alternating hairline dividers */}
          <div className="min-w-0 md:col-span-8">
            <ul className="divide-y divide-border border-y border-border">
              {desks.map((desk) => (
                <li key={desk.title}>
                  <Card className="relative overflow-hidden rounded-xl border-0 bg-transparent shadow-none">
                    <Link
                      href={desk.href}
                      aria-label={`Read more: ${desk.title}`}
                      className="after:absolute after:inset-0"
                    >
                      <span className="sr-only">{desk.title}</span>
                    </Link>
                    <CardContent className="flex flex-col gap-6 py-8 sm:flex-row sm:items-center">
                      <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-lg border border-border sm:h-32 sm:w-48">
                        <img
                          src={desk.image}
                          alt={desk.alt}
                          loading="eager"
                          decoding="sync"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <CardHeader className="p-0">
                          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                            {desk.label}
                          </p>
                          <CardTitle className="mt-2 line-clamp-2 text-balance font-serif text-xl tracking-tight text-foreground">
                            {desk.title}
                          </CardTitle>
                        </CardHeader>
                        <CardDescription className="mt-2 font-sans text-base leading-relaxed text-muted-foreground">
                          {desk.description}
                        </CardDescription>
                      </div>
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
