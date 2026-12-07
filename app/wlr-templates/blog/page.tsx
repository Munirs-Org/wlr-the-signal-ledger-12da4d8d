import type { Metadata } from "next";
import WlrTemplatesBlogArticleBody from "../../components/wlr-templates-blog-article-body";
import WlrTemplatesBlogNewsletterBand from "../../components/wlr-templates-blog-newsletter-band";
import WlrTemplatesBlogPostHeader from "../../components/wlr-templates-blog-post-header";
import WlrTemplatesBlogRelatedGrid from "../../components/wlr-templates-blog-related-grid";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Blog by The Signal Ledger - Overview",
  description:
    "Discover wlr templates/blog by The. Serving clients with reliable signal ledger solutions and verified quality standards in Washington. Call today.",
};

export default function WlrTemplatesBlogPage() {
  return (
    <div className="bg-[#f7f5f0] text-[#141414]">
      <WlrTemplatesBlogPostHeader />
      <WlrTemplatesBlogArticleBody />
      <WlrTemplatesBlogRelatedGrid />
      <WlrTemplatesBlogNewsletterBand />
    </div>
  );
}