import HomeBriefsBento from "./components/home-briefs-bento";
import HomeCtaBand from "./components/home-cta-band";
import HomeDeskColumns from "./components/home-desk-columns";
import HomeExplainerRow from "./components/home-explainer-row";
import HomeHero from "./components/home-hero";
import HomeTickerBand from "./components/home-ticker-band";
import HomeTrackerTable from "./components/home-tracker-table";

export default function Page() {
  return (
    <>
      <HomeHero />
      <HomeTickerBand />
      <HomeBriefsBento />
      <HomeDeskColumns />
      <HomeTrackerTable />
      <HomeExplainerRow />
      <HomeCtaBand />
    </>
  );
}
