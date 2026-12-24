import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import ClosingCta from "@/components/shared/ClosingCta";
import { applyHref } from "@/components/mentorship/data";
import { MTCeiling, MTHero, MTMentor, MTProgram } from "@/components/mentorship/MT";
import { MTFaq, MTFitApply, MTMonth, MTMostOut, MTReviewCall, MTSelfCheck, MTVoices } from "@/components/mentorship/MTPlan";

const sections = [
  { id: "mentor", el: <MTMentor /> },
  { id: "ceiling", el: <MTCeiling /> },
  { id: "program-wrap", el: <MTProgram /> },
  { id: "month", el: <MTMonth /> },
  { id: "review-call", el: <MTReviewCall /> },
  { id: "self-check", el: <MTSelfCheck /> },
  { id: "fit-wrap", el: <MTFitApply /> },
  { id: "most-out", el: <MTMostOut /> },
  { id: "voices", el: <MTVoices /> },
  { id: "questions", el: <MTFaq /> },
];

export default function MentorshipPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <main>
        <MTHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-28 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="mt-cta-title"
          kicker="Applications are read one by one"
          lead="Stop making every big decision"
          title="alone."
          primary={{ label: "Apply for the next batch", href: applyHref }}
          secondary={{ label: "Start with Business 1.0", href: "/courses/business-1.0" }}
        />
      </main>
    </SeriesRoot>
  );
}
