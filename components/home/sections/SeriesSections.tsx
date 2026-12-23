import SeriesRoot from "../SeriesRoot";
import Scene from "./Scene";
import Excellence from "./Excellence";
import About from "./About";
import Problem from "./Problem";
import Expertise from "./Expertise";
import HowIHelp from "./HowIHelp";
import Stage from "./Stage";
import Courses from "./Courses";
import Audience from "./Audience";
import Reviews from "./Reviews";
import CaseStudies from "./CaseStudies";
import HealthCheck from "./HealthCheck";
import Faq from "./Faq";
import FinalCta from "./FinalCta";

export default function SeriesSections() {
  return (
    <SeriesRoot className="series-sections">
      <Excellence />
      <Scene id="about" className="!py-0">
        <About />
      </Scene>
      <Scene id="problem">
        <Problem />
      </Scene>
      <Scene id="expertise" className="!py-0">
        <Expertise />
      </Scene>
      <Scene id="help" className="!pb-0">
        <HowIHelp />
      </Scene>
      <Scene id="stage" className="!sm:pb-0 !pb-8">
        <Stage />
      </Scene>
      <Scene id="courses" className="!py-0 sm:!py-0">
        <Courses />
      </Scene>
      <Scene id="audience">
        <Audience />
      </Scene>
      <Scene id="reviews" className="!pb-0">
        <Reviews />
      </Scene>
      <Scene id="case-studies" className="!pb-0">
        <CaseStudies />
      </Scene>
      <Scene id="health-check" className="!pb-0">
        <HealthCheck />
      </Scene>
      <Scene id="faq" className="!pb-0">
        <Faq />
      </Scene>
      <FinalCta />
    </SeriesRoot>
  );
}
