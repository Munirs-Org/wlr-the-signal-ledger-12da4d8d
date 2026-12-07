import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const explainers = [
  {
    kicker: "Energy Infrastructure",
    title: "How Trans-Mississippi HVDC Lines Could Power the East",
    href: "/blog/how-teams-evaluate-grid-storage-briefs",
    image: "/assets/images/home__features-4__card-image.webp",
    alt: "HVDC transmission lines at golden hour for the trans-Mississippi explainer",
  },
  {
    kicker: "Semiconductors",
    title: "The Geopolitics of Global Chip Manufacturing",
    href: "/blog/ai-silicon-supply-cost-drivers-in-2026",
    image: "/assets/images/home__features-4__card-image-2.webp",
    alt: "Cleanroom fabrication corridor for the global chip manufacturing explainer",
  },
  {
    kicker: "Urban Transit",
    title: "Financing Urban Transit: The Future of Local Transit Funding",
    href: "/blog/what-drives-urban-transit-outlook",
    image: "/assets/images/home__features-4__card-image-3.webp",
    alt: "Metro platform for the urban transit financing explainer",
  },
];

export default function HomeExplainerRow() {
  return (
    <section
      id="deep-dives"
      aria-labelledby="deep-dives-heading"
      className="w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Deep Dives
              </p>
              <h2
                id="deep-dives-heading"
                className="mt-3 font-serif text-3xl tracking-tight text-foreground md:text-4xl"
              >
                Explainers That Go Deeper
              </h2>
              <p className="mt-4 max-w-sm text-sm text-muted-foreground">
                Long-form explainers that unpack the infrastructure stories
                behind the daily briefs.
              </p>
              <Link
                href="/blog"
                className="mt-6 inline-flex items-center gap-2 rounded-[8px] bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Browse All Explainers
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-8">
            {explainers.map((item) => (
              <Card
                key={item.href}
                className="group relative overflow-hidden rounded-[12px] border border-border bg-surface p-0 transition-shadow hover:shadow-sm"
              >
                <Link
                  href={item.href}
                  aria-label={item.title}
                  className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span className="sr-only">{item.title}</span>
                </Link>
                <CardContent className="flex flex-col p-0">
                  <div className="aspect-[3/2] w-full overflow-hidden border-b border-border">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-col gap-2 p-5">
                    <span className="inline-flex max-w-full truncate font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      {item.kicker}
                    </span>
                    <h3 className="line-clamp-2 text-balance font-serif text-lg leading-snug text-foreground">
                      {item.title}
                    </h3>
                    <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                      Read the explainer
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
