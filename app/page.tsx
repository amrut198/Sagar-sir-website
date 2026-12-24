import type { Metadata } from "next";
import SeriesHeroSection from "@/components/home/SeriesHeroSection";
import SeriesSections from "@/components/home/sections/SeriesSections";
import HomeJsonLd from "@/components/home/HomeJsonLd";
import { HOME, OPEN_GRAPH, alternatesFor, SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = { alternates: alternatesFor("/"), openGraph: { ...OPEN_GRAPH, url: SITE_URL } };

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-ink text-foreground">
      <HomeJsonLd name={HOME.title} description={HOME.description} />
      <SeriesHeroSection />

      <main className="flex flex-1 flex-col">
        <SeriesSections />
      </main>
    </div>
  );
}
