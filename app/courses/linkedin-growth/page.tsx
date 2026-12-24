import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import ClosingCta from "@/components/shared/ClosingCta";
import { lgEnrolUrl } from "@/components/course-page/linkedin-growth";
import { LGHero, LGModules, LGProblem, LGWhy } from "@/components/course-page/LG";
import { LGAfterPay, LGChecklist, LGExamples, LGFaq, LGFits, LGLeadPath, LGMeasure, LGMistakes, LGPostingPlan, LGRoutine, LGStudy } from "@/components/course-page/LGPlaybook";
import { LGPricing } from "@/components/course-page/LGPricing";

const sections = [
  { id: "why", el: <LGWhy /> },
  { id: "problem", el: <LGProblem /> },
  { id: "modules-wrap", el: <LGModules /> },
  { id: "examples", el: <LGExamples /> },
  { id: "posting-plan", el: <LGPostingPlan /> },
  { id: "lead-path", el: <LGLeadPath /> },
  { id: "routine", el: <LGRoutine /> },
  { id: "mistakes", el: <LGMistakes /> },
  { id: "checklist", el: <LGChecklist /> },
  { id: "measure", el: <LGMeasure /> },
  { id: "study", el: <LGStudy /> },
  { id: "fits", el: <LGFits /> },
  { id: "pricing-wrap", el: <LGPricing /> },
  { id: "after-pay", el: <LGAfterPay /> },
  { id: "questions", el: <LGFaq /> },
];

export default function LinkedInGrowthPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <main>
        <LGHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-28 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="lg-cta-title"
          lead="Let the right people"
          title="find you."
          primary={{ label: "Join the LinkedIn Playbook for ₹1,999", href: lgEnrolUrl, external: true }}
          secondary={{ label: "All courses", href: "/courses" }}
        />
      </main>
    </SeriesRoot>
  );
}
