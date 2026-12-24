import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import ClosingCta from "@/components/shared/ClosingCta";
import { business1 } from "@/components/course-page/business-1";
import { B1Faq, B1Problem, B1StudyPlan, B1Teacher, B1Voices } from "@/components/course-page/B1";
import { B1Modules } from "@/components/course-page/B1Modules";
import { B1Built, B1CashBand, B1Hero, B1Plans, B1QuickAnswer, B1SectionNav, B1Steps } from "@/components/course-page/B1Showcase";

const sections = [
  { id: "overview", el: <B1QuickAnswer /> },
  { id: "teacher", el: <B1Teacher /> },
  { id: "problem", el: <B1Problem /> },
  { id: "built", el: <B1Built /> },
  { id: "modules-wrap", el: <B1Modules /> },
  { id: "study-plan", el: <B1StudyPlan /> },
  { id: "cash-flow", el: <B1CashBand /> },
  { id: "pricing-wrap", el: <B1Plans /> },
  { id: "after-pay", el: <B1Steps /> },
  { id: "learners", el: <B1Voices /> },
  { id: "questions", el: <B1Faq /> },
];

export default function Business1Page() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <main>
        <B1Hero />
        <B1SectionNav />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-40 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="b1-cta-title"
          lead="Start with the basics."
          title="Build something that lasts."
          primary={{ label: `Start Business 1.0 for ${"₹"}999`, href: business1.enrolUrl, external: true }}
          secondary={{ label: "Get the bundle", href: "/courses#all-courses" }}
        />
      </main>
    </SeriesRoot>
  );
}
