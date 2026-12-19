import SeriesRoot from "../SeriesRoot";
import Scene from "./Scene";
import Excellence from "./Excellence";
import About from "./About";
import Expertise from "./Expertise";
import HowIHelp from "./HowIHelp";
import Stage from "./Stage";
import Framework from "./Framework";
import Courses from "./Courses";
import Audience from "./Audience";
import Reviews from "./Reviews";
import FinalCta from "./FinalCta";
import SeriesFooter from "./SeriesFooter";

export default function SeriesSections() {
  return (
    <SeriesRoot className="series-sections">
      <Excellence />
      <Scene id="about">
        <About />
      </Scene>
      <Scene id="expertise">
        <Expertise />
      </Scene>
      <Scene id="help" className="!pb-0">
        <HowIHelp />
      </Scene>
      <Scene id="stage" className="!sm:pb-0 !pb-8">
        <Stage />
      </Scene>
      {/* <Scene id="framework">
        <Framework />
      </Scene> */}
      <Scene id="courses" className="!py-0 sm:!py-0">
        <Courses />
      </Scene>
      <Scene id="audience">
        <Audience />
      </Scene>
      <Scene id="reviews">
        <Reviews />
      </Scene>
      <FinalCta />
      <SeriesFooter />
    </SeriesRoot>
  );
}
