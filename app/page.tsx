import BackToTop from "@/components/layout/BackToTop";
import { LanguageProvider } from "@/app/i18n";
import SeriesHeroSection from "@/components/home/SeriesHeroSection";
import SeriesSections from "@/components/home/sections/SeriesSections";
import HomeJsonLd from "@/components/home/HomeJsonLd";

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-[#07070a] text-foreground">
      <HomeJsonLd />
      <LanguageProvider>
        <SeriesHeroSection />

        <main className="flex flex-1 flex-col">
          <SeriesSections />
        </main>
      </LanguageProvider>
      <BackToTop />
    </div>
  );
}
