import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function BlogCatalog() {
  return (
    <section
      id="blog-catalog"
      aria-labelledby="blog-catalog-heading"
      className="wlr-bg-editorial-rules bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#c8102e]">
            Latest Entries
          </p>
          <h2
            id="blog-catalog-heading"
            className="mt-3 font-serif text-3xl md:text-4xl leading-tight text-[#141414]"
          >
            Explore Energy &amp; AI News Briefs Blog
          </h2>
          <p className="mt-4 font-sans text-base text-[#5c584f]">
            Every entry links to a primary source: bill text, funding notices,
            and docket filings, summarized in under two minutes.
          </p>
        </div>

        <div className="mt-10 border-t border-[#d8d4ca] pt-10">
          <DynamicPostFeed postTypeSlug="blog" limit={24} />
        </div>
      </div>
    </section>
  );
}
