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
import { SectionGlow } from "./ui";

const sections = [
  <Marquee key="excellence" />,
  <About key="about" />,
  <Expertise key="expertise" />,
  <HowIHelp key="help" />,
  <Recognition key="recognition" />,
  <Framework key="framework" />,
  <Courses key="courses" />,
  <Audience key="audience" />,
  <Reviews key="reviews" />,
  <FinalCta key="contact" />,
  <Footer key="footer" />,
];

export default function RedSections() {
  return (
    <div className="relative bg-coal font-body text-bone">
      {sections.map((child, i) => (
        <div key={i} className="relative overflow-clip">
          {i > 0 && i < sections.length - 2 && <SectionGlow flip={i % 2 === 1} />}
          {child}
        </div>
      ))}
    </div>
  );
}
