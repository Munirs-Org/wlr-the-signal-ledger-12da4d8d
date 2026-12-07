import Link from "next/link";

export default function BlogSplit() {
  return (
    <section
      id="deep-dive-feature"
      className="w-full bg-[#141414] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-12 md:items-center">
          {/* Left column: copy */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#c8102e]">
              Deep-Dive
            </p>
            <h3 className="mt-4 font-serif text-4xl md:text-5xl tracking-tight text-[#f7f5f0]">
              The Geopolitics of Global Chip Manufacturing
            </h3>
            <p className="mt-5 font-sans text-base leading-relaxed text-[#d8d4ca]">
              How fab siting, export controls, and substrate supply shape
              semiconductor power. The supply chain is not merely a logistical
              challenge; it is the new landscape of global competition.
            </p>
            <blockquote className="mt-8 border-l-2 border-[#c8102e] pl-6">
              <span
                aria-hidden="true"
                className="block font-serif text-6xl leading-none text-[#c8102e]"
              >
                &ldquo;
              </span>
              <p className="mt-2 font-serif text-xl md:text-2xl leading-snug text-[#f7f5f0]">
                The supply chain is not merely a logistical challenge; it is
                the new landscape of global power.
              </p>
            </blockquote>
            <div className="mt-8">
              <Link
                href="/blog"
                className="inline-flex items-center justify-center rounded-[8px] bg-[#c8102e] px-6 py-3 font-sans text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8102e]"
              >
                Read the Deep Dive
              </Link>
            </div>
          </div>

          {/* Right column: 4:3 cleanroom photograph */}
          <div className="overflow-hidden rounded-xl border border-[#d8d4ca] bg-[#f7f5f0]">
            <img
              src="/assets/images/blog__features-2__card-image.webp"
              alt="Wide interior of a semiconductor cleanroom fabrication facility"
              loading="eager"
              decoding="sync"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
