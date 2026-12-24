import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import ClosingCta from "@/components/shared/ClosingCta";
import { WCHero, WCProblems, WCProfiles, WCStyles } from "@/components/course-page/WC";
import { WCBeforeAfter, WCBudget, WCFaq, WCLimits, WCMentorCheck, WCMistakes } from "@/components/course-page/WCGuide";

const sections = [
  { id: "problems", el: <WCProblems /> },
  { id: "styles", el: <WCStyles /> },
  { id: "profiles", el: <WCProfiles /> },
  { id: "budget", el: <WCBudget /> },
  { id: "mistakes", el: <WCMistakes /> },
  { id: "limits", el: <WCLimits /> },
  { id: "before-after", el: <WCBeforeAfter /> },
  { id: "mentorship-check", el: <WCMentorCheck /> },
  { id: "questions", el: <WCFaq /> },
];

export default function WhichCoursePage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <main>
        <WCHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-28 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="wc-cta-title"
          lead="Name the problem first."
          title="Then pick the course."
          primary={{ label: "Use the course finder", href: "#finder" }}
          secondary={{ label: "All courses", href: "/courses" }}
        />
      </main>
    </SeriesRoot>
  );
}
