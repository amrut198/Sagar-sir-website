import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import ClosingCta from "@/components/shared/ClosingCta";
import { BKCashPage, BKDayOne, BKHero, BKWhyPaper, BKYear } from "@/components/course-page/BK";
import { BKSpread } from "@/components/course-page/BKRead";
import { BKBundle } from "@/components/course-page/BKBundle";
import { BKPricing } from "@/components/course-page/BKPricing";
import { BKSalesPages } from "@/components/course-page/BKSalesPages";
import { BKBooks } from "@/components/course-page/BKBooks";
import { BKDoDont, BKFaq, BKOrdering, BKPaperDigital, BKPeople } from "@/components/course-page/BKGuide";

const sections = [
  { id: "books-wrap", el: <BKBooks /> },
  { id: "pages", el: <BKSpread /> },
  { id: "why-paper", el: <BKWhyPaper /> },
  { id: "day-one", el: <BKDayOne /> },
  { id: "example", el: <BKCashPage /> },
  { id: "year", el: <BKYear /> },
  { id: "sales-book", el: <BKSalesPages /> },
  { id: "bundle-book", el: <BKBundle /> },
  { id: "do-dont", el: <BKDoDont /> },
  { id: "paper-digital", el: <BKPaperDigital /> },
  { id: "people", el: <BKPeople /> },
  { id: "pricing-wrap", el: <BKPricing /> },
  { id: "ordering", el: <BKOrdering /> },
  { id: "questions", el: <BKFaq /> },
];

export default function WorksheetBooksPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <main>
        <BKHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-28 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="bk-cta-title"
          lead="Haven't bought a course yet?"
          title="Start with the course."
          primary={{ label: "See all courses", href: "/courses" }}
          secondary={{ label: "Help me choose", href: "/courses/which-course" }}
        />
      </main>
    </SeriesRoot>
  );
}
