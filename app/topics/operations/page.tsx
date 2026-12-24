import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { opFaqs } from "@/components/topics/operations/data";
import { OPChecklist, OPHero, OPRing, OPSop, OPStock, OPTest } from "@/components/topics/operations/OPTop";
import { OPBranch, OPCheck, OPComplaints, OPDashboard, OPFaq, OPQuality, OPSuppliers, OPTools } from "@/components/topics/operations/OPMore";
import { description } from "./meta";

const sections = [
  { id: "three-day-test", el: <OPTest /> },
  { id: "first-three", el: <OPRing /> },
  { id: "sop", el: <OPSop /> },
  { id: "checklist", el: <OPChecklist /> },
  { id: "stock", el: <OPStock /> },
  { id: "quality", el: <OPQuality /> },
  { id: "suppliers", el: <OPSuppliers /> },
  { id: "complaints", el: <OPComplaints /> },
  { id: "tools", el: <OPTools /> },
  { id: "dashboard", el: <OPDashboard /> },
  { id: "second-branch", el: <OPBranch /> },
  { id: "self-check", el: <OPCheck /> },
  { id: "questions", el: <OPFaq /> },
];

export default function OperationsTopicPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/topics/operations" name="Business Systems in Marathi" description={description} faqs={opFaqs} />
      <main>
        <OPHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="op-cta-title"
          kicker="Bring your list of what broke"
          lead="Take three days off"
          title="and see."
          primary={{ label: "Apply for mentorship", href: "/mentorship" }}
          secondary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }}
        />
      </main>
    </SeriesRoot>
  );
}
