import Link from "next/link";

const beats = [
  {
    badge: "Energy",
    title: "Grid Storage Briefs",
    caption: "Grid storage and transmission, tracked daily",
    href: "/blog/grid-storage-briefs",
    image: "/assets/images/home__features-2__card-image.webp",
    alt: "Grid storage battery units at dawn",
  },
  {
    badge: "AI Silicon",
    title: "AI Silicon Supply Chain",
    caption: "Supply chains and fab capacity, explained",
    href: "/blog/ai-silicon-supply-chain",
    image: "/assets/images/home__features-2__card-image-2.webp",
    alt: "Semiconductor manufacturing facility",
  },
  {
    badge: "Urban Transit",
    title: "Urban Transit Outlook",
    caption: "DC Metro and mobility policy, in focus",
    href: "/blog/urban-transit-outlook",
    image: "/assets/images/home__features-2__card-image-3.webp",
    alt: "Washington DC metro train on platform",
  },
];

export default function HomeBentoBeats() {
  return (
    <section className="wlr-bg-grid bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            The Desk
          </p>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl text-ink text-balance">
            Three Beats, One Ledger
          </h2>
          <p className="mt-4 font-sans text-base text-muted-foreground">
            Explore Energy In Washington across our three standing beats.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {beats.map((beat) => (
            <article
              key={beat.title}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-background transition-shadow duration-200 hover:shadow-md focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2"
            >
              <div className="flex flex-col gap-2 px-6 pt-6">
                <span className="mb-1.5 inline-flex max-w-full self-start rounded-md border border-border bg-surface-alt px-2.5 py-1 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground truncate">
                  {beat.badge}
                </span>
                <h3 className="font-serif text-xl text-ink line-clamp-2 text-balance group-hover:underline decoration-primary underline-offset-4">
                  {beat.title}
                </h3>
              </div>

              <div className="mt-5 px-6">
                <div className="aspect-video w-full overflow-hidden rounded-lg border border-border bg-surface-alt">
                  <img
                    src={beat.image}
                    alt={beat.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col px-6 pb-6 pt-4">
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  {beat.caption}
                </p>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
                  <Link
                    href={beat.href}
                    className="after:absolute after:inset-0 after:z-0 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-primary"
                  >
                    Read the brief
                    <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
                      &rarr;
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-sans text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Browse all briefs
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
