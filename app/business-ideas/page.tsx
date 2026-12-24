import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import BreakEven from "@/components/ideas/BreakEven";
import { biFaqs } from "@/components/ideas/data";
import { BIDemand, BIHero, BIFit, BIWork } from "@/components/ideas/BITop";
import { BICost, BIFaq, BIFlags, BILives, BINext, BIPapers, BIQuestions } from "@/components/ideas/BIMore";
import { description } from "./meta";

const sections = [
  { id: "ideas", el: <BIFit /> },
  { id: "the-work", el: <BIWork /> },
  { id: "demand", el: <BIDemand /> },
  { id: "cost-sheet", el: <BICost /> },
  { id: "break-even", el: <BreakEven /> },
  { id: "licences-and-schemes", el: <BIPapers /> },
  { id: "red-flags", el: <BIFlags /> },
  { id: "three-people", el: <BILives /> },
  { id: "on-paper", el: <BIQuestions /> },
  { id: "not-on-the-list", el: <BINext /> },
  { id: "questions", el: <BIFaq /> },
];

export default function BusinessIdeasPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/business-ideas" name="Business Ideas in Marathi" description={description} faqs={biFaqs} />
      <main>
        <BIHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="bi-cta-title"
          kicker="One idea, six checks"
          lead="Find out on paper"
          title="before you find out with money."
          primary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }}
          secondary={{ label: "Test an idea first", href: "/stages/idea-stage" }}
        />
      </main>
    </SeriesRoot>
  );
}
