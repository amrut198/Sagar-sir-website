import type { Metadata } from "next";
import SeriesHeroSection from "@/components/home/SeriesHeroSection";
import SeriesSections from "@/components/home/sections/SeriesSections";
import HomeJsonLd from "@/components/home/HomeJsonLd";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-ink text-foreground">
      <HomeJsonLd />
      <SeriesHeroSection />

      <main className="flex flex-1 flex-col">
        <SeriesSections />
      </main>
    </div>
  );
}
