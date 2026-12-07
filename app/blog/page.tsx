import type { Metadata } from "next";
import BlogArticleIndex from "../components/blog-article-index";
import BlogCta from "../components/blog-cta";
import BlogFaqCta from "../components/blog-faq-cta";
import BlogFeaturedStory from "../components/blog-featured-story";
import BlogFilterBar from "../components/blog-filter-bar";
import BlogHero from "../components/blog-hero";

export const metadata: Metadata = {
  title: "Energy & AI News Briefs Blog: The Signal Ledger HQ",
  description:
    "Discover energy & ai news briefs blog with The Signal Ledger. Featuring verified standards and dedicated client care in Washington.",
};

export default function BlogPage() {
  return (
    <div className="flex flex-col">
      <BlogHero />
      <BlogFilterBar />
      <BlogFeaturedStory />
      <BlogArticleIndex />
      <BlogFaqCta />
      <BlogCta />
    </div>
  );
}
