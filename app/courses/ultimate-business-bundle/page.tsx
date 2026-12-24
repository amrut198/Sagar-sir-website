import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import ClosingCta from "@/components/shared/ClosingCta";
import { ubEnrolUrl } from "@/components/course-page/bundle";
import { UBGaps, UBHero, UBIncluded, UBOneFix, UBPrice, UBStory } from "@/components/course-page/UB";
import { UBAfterPay, UBChooser, UBDocuments, UBFaq, UBMistakes, UBNotIncluded, UBPersonas, UBSixWeeks } from "@/components/course-page/UBPlan";

const sections = [
  { id: "why", el: <UBGaps /> },
  { id: "one-fix", el: <UBOneFix /> },
  { id: "included-wrap", el: <UBIncluded /> },
  { id: "price", el: <UBPrice /> },
  { id: "story", el: <UBStory /> },
  { id: "six-weeks", el: <UBSixWeeks /> },
  { id: "documents", el: <UBDocuments /> },
  { id: "mistakes", el: <UBMistakes /> },
  { id: "personas", el: <UBPersonas /> },
  { id: "chooser", el: <UBChooser /> },
  { id: "not-included", el: <UBNotIncluded /> },
  { id: "after-pay", el: <UBAfterPay /> },
  { id: "questions", el: <UBFaq /> },
];

export default function BundlePage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <main>
        <UBHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-28 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="ub-cta-title"
          lead="Three gaps. Three courses."
          title="One payment."
          primary={{ label: "Get the bundle for ₹3,499", href: ubEnrolUrl, external: true }}
          secondary={{ label: "All courses", href: "/courses" }}
        />
      </main>
    </SeriesRoot>
  );
}
