import Header from "../components/Header";
import CustomCursor from "./CustomCursor";
import SeriesHero from "./SeriesHero";

export default function SeriesPage() {
  return (
    <>
      <div className="grain" aria-hidden />
      <CustomCursor />
      <Header />
      <main>
        <SeriesHero />
        <div className="h-[50vh]" aria-hidden />
      </main>
    </>
  );
}
