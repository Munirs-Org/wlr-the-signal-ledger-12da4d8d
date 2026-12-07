import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function BlogArticleIndex() {
  return (
    <section
      id="indexed-article-list"
      aria-labelledby="indexed-article-list-heading"
      className="wlr-bg-editorial-rules bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-10 md:mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
            Indexed Article List
          </p>
          <h2
            id="indexed-article-list-heading"
            className="mt-3 font-serif text-3xl md:text-4xl tracking-tight text-ink"
          >
            Explore Energy &amp; AI News Briefs Blog
          </h2>
          <p className="mt-3 max-w-2xl font-sans text-base text-muted-foreground">
            Recent briefs across our three coverage beats.
          </p>
          <div className="mt-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              All Stories
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>

        <DynamicPostFeed postTypeSlug="blog" limit={24} />
      </div>
    </section>
  );
}
