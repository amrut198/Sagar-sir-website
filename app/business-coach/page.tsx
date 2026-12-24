import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import Reviews from "@/components/home/sections/Reviews";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { COJob, COMarathi, COStart } from "@/components/coach/CORead";
import { coFaqs } from "@/components/coach/data";
import { COCases, COHero, CORecord } from "@/components/coach/COTop";
import { COAsk, COChange, COCourses, COFaq, COMethod } from "@/components/coach/COMore";

const sections = [
  { id: "problems", el: <COCases /> },
  { id: "what-a-coach-does", el: <COJob /> },
  { id: "record", el: <CORecord /> },
  { id: "method", el: <COMethod /> },
  { id: "can-and-cannot", el: <COChange /> },
  { id: "why-marathi", el: <COMarathi /> },
  { id: "ways", el: <COCourses /> },
  { id: "learners", el: <div className="pt-24"><Reviews /></div> },
  { id: "where-to-start", el: <COStart /> },
  { id: "ask", el: <COAsk /> },
  { id: "questions", el: <COFaq /> },
];

export default function BusinessCoachPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd
        path="/business-coach"
        name="Marathi Business Coach"
        description="Busy all day but not growing? Sagar Babar is a Marathi business coach for small business owners. Courses from ₹499, plus a 6-month mentorship program."
        faqs={coFaqs}
      />
      <main>
        <COHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-28 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="co-cta-title"
          kicker="One step this month"
          lead="Stay busy, or"
          title="start growing."
          primary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }}
          secondary={{ label: "Join the free community", href: "/growth" }}
        />
      </main>
    </SeriesRoot>
  );
}
