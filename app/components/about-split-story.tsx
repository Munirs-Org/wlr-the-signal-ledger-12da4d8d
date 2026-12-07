import Link from "next/link";

export default function AboutSplitStory() {
  return (
    <section
      id="about-split-story"
      className="wlr-bg-grid bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[7fr_5fr]">
          {/* Left: documentary photograph in hairline-ruled frame */}
          <figure className="m-0">
            <div className="overflow-hidden rounded-xl border border-[#d8d4ca] bg-white p-2">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#edeae2]">
                <img
                  src="/assets/images/about__features__card-image.webp"
                  alt="Transmission towers at dusk photographed in warm natural light"
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <figcaption className="mt-3 font-mono text-xs uppercase tracking-[0.25em] text-[#141414]/60">
              Transmission corridor at dusk, Washington, DC
            </figcaption>
          </figure>

          {/* Right: serif body copy with crimson drop cap */}
          <div className="flex flex-col justify-center">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#141414]/60">
              Our Story
            </p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight text-[#141414] md:text-4xl">
              About The Signal Ledger Story
            </h2>
            <p className="mt-4 font-sans text-base leading-relaxed text-[#141414]/75">
              Founded on the belief that authoritative coverage of
              infrastructure and policy should be concise, data-driven, and
              non-partisan.
            </p>
            <div className="mt-6 space-y-4 font-sans text-base leading-relaxed text-[#141414]/75">
              <p>
                <span className="float-left mr-2 mt-1 font-serif text-5xl leading-none text-[#c8102e]">
                  T
                </span>
                he Signal Ledger began as a daily discipline: read the filings,
                verify the sources, and publish only what holds up. Our
                newsroom covers energy infrastructure, AI silicon supply
                chains, and urban transit with briefs that respect your time.
              </p>
              <p>
                Every item is source-verified and written without partisan
                framing, so readers in Washington, DC and beyond can trust the
                signal over the noise.
              </p>
            </div>

            <ul className="mt-8 space-y-3">
              {[
                "Non-partisan, source-verified reporting",
                "Coverage spanning energy, silicon, and transit",
                "Washington, DC based editorial desk",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 font-sans text-sm text-[#141414]/80"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#141414]/40"
                  />
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-[#d8d4ca] pt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#c8102e] px-6 py-3 font-sans text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8102e] focus-visible:ring-offset-2"
              >
                Contact the Newsroom
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
