import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import Finder from "@/components/schemes/Finder";
import { scFaqs } from "@/components/schemes/data";
import { SCExample, SCHero, SCList, SCPath } from "@/components/schemes/SCTop";
import { SCFaq, SCFirst, SCPapers, SCPortal, SCStuck } from "@/components/schemes/SCMore";
import { description } from "./meta";

const sections = [
  { id: "find", el: <Finder /> },
  { id: "status", el: <SCList /> },
  { id: "example", el: <SCExample /> },
  { id: "steps", el: <SCPath /> },
  { id: "papers", el: <SCPapers /> },
  { id: "stuck", el: <SCStuck /> },
  { id: "official", el: <SCPortal /> },
  { id: "before-the-loan", el: <SCFirst /> },
  { id: "questions", el: <SCFaq /> },
];

export default function SchemesPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/schemes" name="Business Loan Schemes in Maharashtra" description={description} faqs={scFaqs} />
      <main>
        <SCHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="sc-cta-title"
          kicker="Before you sit in front of the officer"
          lead="The bank will ask about"
          title="your numbers. Know them."
          primary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }}
          secondary={{ label: "Get a project report format", href: "/templates" }}
        />
      </main>
    </SeriesRoot>
  );
}
