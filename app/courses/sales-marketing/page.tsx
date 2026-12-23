import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import ClosingCta from "@/components/shared/ClosingCta";
import { smEnrolUrl } from "@/components/course-page/sales-marketing";
import { SMCount, SMSkip } from "@/components/course-page/SMRead";
import { SMCalendar, SMChevrons, SMFaq, SMHero, SMLeaks, SMPlaybook, SMProof, SMTeacher, SMTopics } from "@/components/course-page/SM";

const sections = [
  { id: "teacher", el: <SMTeacher /> },
  { id: "problem", el: <SMLeaks /> },
  { id: "count-first", el: <SMCount /> },
  { id: "topics-wrap", el: <SMTopics /> },
  { id: "examples", el: <SMPlaybook /> },
  { id: "study-plan", el: <SMCalendar /> },
  { id: "who-should-wait", el: <SMSkip /> },
  { id: "after-pay", el: <SMChevrons /> },
  { id: "proof", el: <SMProof /> },
  { id: "questions", el: <SMFaq /> },
];

export default function SalesMarketingPage() {
  return (
    <SeriesRoot className="flex-1 bg-ink text-bone">
      <main>
        <SMHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-28 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="sm-cta-title"
          lead="More enquiries. More of them paying."
          title="Every month."
          primary={{ label: "Start Sales & Marketing for ₹2,999", href: smEnrolUrl, external: true }}
          secondary={{ label: "Get the bundle", href: "/courses#all-courses" }}
        />
      </main>
    </SeriesRoot>
  );
}
