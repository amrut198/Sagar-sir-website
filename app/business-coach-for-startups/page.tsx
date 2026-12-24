import SeriesRoot from "@/components/home/SeriesRoot";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { SUCofounders, SUInvestors, SUReasons, SUWhich } from "@/components/startups/SURead";
import { suFaqs } from "@/components/startups/data";
import { SUHero, SUProof, SUWeeks } from "@/components/startups/SUTop";
import { SUFaq, SUFounders, SUFunding, SUMentor, SUNumbers } from "@/components/startups/SUMore";
import { description } from "./meta";

export default function StartupCoachPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/business-coach-for-startups" name="Startup Mentor" description={description} parent={{ name: "Marathi Business Coach", path: "/business-coach" }} faqs={suFaqs} />
      <main>
        <SUHero />
        <SUProof />
        <SUReasons />
        <SUWeeks />
        <SUNumbers />
        <SUWhich />
        <SUFunding />
        <SUInvestors />
        <SUMentor />
        <SUCofounders />
        <SUFounders />
        <SUFaq />
        <ClosingCta
          id="su-cta-title"
          lead="Start with one page"
          title="and twenty conversations."
          primary={{ label: "Take Business Canvas for ₹499", href: "/courses/business-canvas" }}
          secondary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }}
        />
      </main>
    </SeriesRoot>
  );
}
