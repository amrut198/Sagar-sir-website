import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import ClosingCta from "@/components/shared/ClosingCta";
import { BCOutcomes, BCSteps, BCWeekPlan } from "@/components/course-page/BCVisuals";
import { bcEnrolUrl } from "@/components/course-page/business-canvas";
import { BCAfterPay, BCChecks, BCFaq, BCHero, BCMoments, BCProblem, BCTests, BCThree, BCVersus } from "@/components/course-page/BC";
import { BCPricing } from "@/components/course-page/BCPricing";
import { BCWhy } from "@/components/course-page/BCWhy";

const sections = [
  { id: "why", el: <BCWhy /> },
  { id: "problem", el: <BCProblem /> },
  { id: "blocks-wrap", el: <BCSteps /> },
  { id: "checks", el: <BCChecks /> },
  { id: "examples", el: <BCThree /> },
  { id: "tests", el: <BCTests /> },
  { id: "versus", el: <BCVersus /> },
  { id: "outcomes", el: <BCOutcomes /> },
  { id: "week", el: <BCWeekPlan /> },
  { id: "where-it-fits", el: <BCMoments /> },
  { id: "pricing-wrap", el: <BCPricing /> },
  { id: "after-pay", el: <BCAfterPay /> },
  { id: "questions", el: <BCFaq /> },
];

export default function BusinessCanvasPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <main>
        <BCHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-28 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="bc-cta-title"
          lead="One week. One page."
          title="A clearer business."
          primary={{ label: `Start Business Canvas for ${"₹"}499`, href: bcEnrolUrl, external: true }}
          secondary={{ label: "Business 1.0 for ₹999", href: "/courses/business-1.0" }}
        />
      </main>
    </SeriesRoot>
  );
}
