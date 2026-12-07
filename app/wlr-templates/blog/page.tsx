import type { Metadata } from "next";
import WlrTemplatesBlogOverview from "../../components/wlr-templates-blog-overview";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Blog by The Signal Ledger - Overview",
  description:
    "Discover wlr templates/blog by The. Serving clients with reliable signal ledger solutions and verified quality standards in Washington. Call today.",
  keywords: ["wlr templates/blog", "The Signal Ledger"],
};

export default function WlrTemplatesBlogPage() {
  return <WlrTemplatesBlogOverview />;
}