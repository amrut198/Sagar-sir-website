import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { fiFaqs } from "@/components/topics/finance/data";
import { FIDecisions, FIFaq, FIFour, FIHero, FILeaks, FILoan, FIMoves, FIOrder, FIQuestions, FIReview, FITable, FIVoices } from "@/components/topics/finance/FI";
import { description } from "./meta";

const sections = [
  { id: "four-numbers", el: <FIFour /> },
  { id: "four-questions", el: <FIQuestions /> },
  { id: "profit-and-cash", el: <FITable /> },
  { id: "monthly-review", el: <FIReview /> },
  { id: "loan", el: <FILoan /> },
  { id: "decisions", el: <FIDecisions /> },
  { id: "leaks", el: <FILeaks /> },
  { id: "learners", el: <FIVoices /> },
  { id: "begin", el: <FIOrder /> },
  { id: "two-shops", el: <FIMoves /> },
  { id: "questions", el: <FIFaq /> },
];

export default function FinanceTopicPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/topics/finance" name="Business Finance in Marathi" description={description} faqs={fiFaqs} />
      <main>
        <FIHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="fi-cta-title"
          kicker="Before the next big decision"
          lead="Know your real"
          title="profit."
          primary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }}
          secondary={{ label: "Join the free community", href: "/growth" }}
        />
      </main>
    </SeriesRoot>
  );
}
