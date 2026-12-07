import type { Metadata } from "next";
import AboutCtaBand from "../components/about-cta-band";
import AboutEditorialBento from "../components/about-editorial-bento";
import AboutFeaturesNumbered from "../components/about-features-numbered";
import AboutHero from "../components/about-hero";

export const metadata: Metadata = {
  title: "About The Signal Ledger by The Signal Ledger - Hub",
  description:
    "Discover about the signal ledger with The Signal Ledger. Featuring verified standards and dedicated client care in Washington. Contact us now.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutEditorialBento />
      <AboutFeaturesNumbered />
      <AboutCtaBand />
    </>
  );
}
