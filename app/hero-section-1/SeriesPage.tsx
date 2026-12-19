import Header from "../components/Header";
import Hero from "../components/Hero";
import CustomCursor from "../hero-section-2/CustomCursor";
import RedSections from "./sections/RedSections";

export default function SeriesPage() {
  return (
    <>
      <div className="grain" aria-hidden />
      <CustomCursor />
      <Header />
      <main>
        <Hero />
        <RedSections />
      </main>
    </>
  );
}
