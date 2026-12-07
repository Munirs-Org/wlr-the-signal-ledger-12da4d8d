import type { Metadata } from "next";
import AboutBentoBeats from "../components/about-bento-beats";
import AboutCta from "../components/about-cta";
import AboutHero from "../components/about-hero";
import AboutSplitStory from "../components/about-split-story";

export const metadata: Metadata = {
  title: "About The Signal Ledger by The Signal Ledger - Hub",
  description:
    "Discover about the signal ledger with The Signal Ledger. Featuring verified standards and dedicated client care in Washington. Contact us now.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutSplitStory />
      <AboutBentoBeats />
      <AboutCta />
    </>
  );
}
