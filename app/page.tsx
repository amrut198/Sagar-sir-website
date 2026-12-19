// import Header from "./components/Header";
// import Hero from "./components/Hero";
// import Testimonials from "./components/Testimonials";
// import Faq from "./components/Faq";
// import CtaBand from "./components/CtaBand";
// import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import { LanguageProvider } from "./i18n";
import SeriesHeroSection from "./hero-section-2/SeriesHeroSection";
import SeriesSections from "./hero-section-2/sections/SeriesSections";

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-[#07070a] text-foreground">
      {/* <Header />
      <Hero /> */}
      <LanguageProvider>
        <SeriesHeroSection />

        <main className="flex flex-1 flex-col">
          {/* <Testimonials />
          <Faq />
          <CtaBand /> */}
          <SeriesSections />
        </main>
      </LanguageProvider>
      <BackToTop />

      {/* <Footer /> */}
    </div>
  );
}
