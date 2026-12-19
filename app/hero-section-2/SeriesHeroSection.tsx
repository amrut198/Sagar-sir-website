import Header from "../components/Header";
import CustomCursor from "./CustomCursor";
import SeriesHero from "./SeriesHero";
import SeriesRoot from "./SeriesRoot";

export default function SeriesHeroSection() {
  return (
    <SeriesRoot>
      <div className="grain" aria-hidden />
      <CustomCursor />
      <Header />
      <SeriesHero />
    </SeriesRoot>
  );
}
