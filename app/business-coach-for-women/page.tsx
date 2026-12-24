import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { WOFirstMonth, WOForgotten, WOGroup } from "@/components/women/WORead";
import { woFaqs } from "@/components/women/data";
import { WOEarn, WOHero, WOReasons } from "@/components/women/WOTop";
import { WOAdvance, WOCourse, WODay, WOFaq, WOJudge, WOMonths, WOStages } from "@/components/women/WOMore";
import { description } from "./meta";

const sections = [
  { id: "reasons", el: <WOReasons /> },
  { id: "earn", el: <WOEarn /> },
  { id: "forgotten-costs", el: <WOForgotten /> },
  { id: "advance", el: <WOAdvance /> },
  { id: "your-day", el: <WODay /> },
  { id: "stages", el: <WOStages /> },
  { id: "first-90-days", el: <WOMonths /> },
  { id: "bachat-gat", el: <WOGroup /> },
  { id: "before-you-pay", el: <WOJudge /> },
  { id: "course", el: <WOCourse /> },
  { id: "first-month", el: <WOFirstMonth /> },
  { id: "questions", el: <WOFaq /> },
];

export default function WomenCoachPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/business-coach-for-women" name="Business Coach for Women" description={description} parent={{ name: "Marathi Business Coach", path: "/business-coach" }} faqs={woFaqs} />
      <main>
        <WOHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="wo-cta-title"
          kicker="Cost one order this week"
          lead="From home orders to"
          title="your own brand."
          primary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }}
          secondary={{ label: "Join the free community", href: "/growth" }}
        />
      </main>
    </SeriesRoot>
  );
}
