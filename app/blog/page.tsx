import type { Metadata } from "next";
import BlogCatalog from "../components/blog-catalog";
import BlogCta from "../components/blog-cta";
import BlogHero from "../components/blog-hero";
import BlogSplit from "../components/blog-split";
import BlogWireFeed from "../components/blog-wire-feed";

export const metadata: Metadata = {
  title: "Energy & AI News Briefs Blog: The Signal Ledger HQ",
  description:
    "Discover energy & ai news briefs blog with The Signal Ledger. Featuring verified standards and dedicated client care in Washington. Call us now.",
};

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <BlogWireFeed />
      <BlogCatalog />
      <BlogSplit />
      <BlogCta />
    </>
  );
}
