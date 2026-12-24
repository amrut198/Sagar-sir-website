import SeriesRoot from "@/components/home/SeriesRoot";
import { FlowProvider } from "@/components/problems/Flow";
import { PRAll, PRCommon, PRFaq, PRNext, PRSigns } from "@/components/problems/PRMore";
import { PRFind, PRHero, PRWhy } from "@/components/problems/PRTop";
import { PRCost, PRPlan } from "@/components/problems/PRWork";
import { prFaqs } from "@/components/problems/data";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { description } from "./meta";

export default function ProblemsPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/problems" name="Business Problems and Solutions" description={description} faqs={prFaqs} />
      <main>
        <FlowProvider>
          <PRHero />
          <PRFind />
          <PRWhy />
          <PRCost />
          <PRPlan />
        </FlowProvider>
        <PRCommon />
        <PRAll />
        <PRSigns />
        <PRNext />
        <PRFaq />
        <ClosingCta id="pr-cta-title" kicker="Take one step today" lead="One problem. One number." title="Fourteen days." primary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }} secondary={{ label: "Join the free community", href: "/growth" }} />
      </main>
    </SeriesRoot>
  );
}
