import type { Metadata } from "next";
import HomeBentoBeats from "./components/home-bento-beats";
import HomeCta from "./components/home-cta";
import HomeFaqCta from "./components/home-faq-cta";
import HomeHero from "./components/home-hero";
import HomePolicyTrackerTable from "./components/home-policy-tracker-table";
import HomeSplitFeature from "./components/home-split-feature";
import HomeStandardsColumns from "./components/home-standards-columns";
import HomeTicker from "./components/home-ticker";

export const metadata: Metadata = {
  title: "Energy In Washington by The Signal Ledger - Center",
  description:
    "Discover energy in washington with The Signal Ledger. Featuring verified standards and dedicated client care in Washington. Call our team now.",
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeTicker />
      <HomeBentoBeats />
      <HomePolicyTrackerTable />
      <HomeSplitFeature />
      <HomeStandardsColumns />
      <HomeFaqCta />
      <HomeCta />
    </>
  );
}
