import { Navbar } from "@/components/layout/navbar";
import { HomeHero } from "@/components/home/home-hero";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <HomeHero />
      </main>
    </>
  );
}
