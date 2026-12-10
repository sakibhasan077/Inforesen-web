import { Navbar } from "@/components/layout/navbar";
import { CounterStatisticsSection } from "@/components/home/counter-statistics-section";
import { GlobalGrowthSection } from "@/components/home/global-growth-section";
import { HomeHero } from "@/components/home/home-hero";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <HomeHero />
        <GlobalGrowthSection />
        <CounterStatisticsSection />
      </main>
    </>
  );
}
