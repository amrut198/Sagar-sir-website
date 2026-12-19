import Marquee from "./Marquee";
import About from "./About";
import Expertise from "./Expertise";
import HowIHelp from "./HowIHelp";
import Recognition from "./Recognition";
import Framework from "./Framework";
import Courses from "./Courses";
import Audience from "./Audience";
import Reviews from "./Reviews";
import FinalCta from "./FinalCta";
import Footer from "./Footer";

export default function RedSections() {
  return (
    <div className="bg-coal font-body text-bone">
      <Marquee />
      <About />
      <Expertise />
      <HowIHelp />
      <Recognition />
      <Framework />
      <Courses />
      <Audience />
      <Reviews />
      <FinalCta />
      <Footer />
    </div>
  );
}
