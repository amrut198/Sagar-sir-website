import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import DIHero from "@/components/dic/DIHero";
import { diFaqs } from "@/components/dic/data";
import { DIAsk, DIList, DIRoles, DIVisit } from "@/components/dic/DITop";
import { DIAfter, DIBank, DIFaq, DIFollow, DIMyths } from "@/components/dic/DIMore";
import { description } from "./meta";

const sections = [
  { id: "all-districts", el: <DIList /> },
  { id: "who-does-what", el: <DIRoles /> },
  { id: "first-visit", el: <DIVisit /> },
  { id: "ask", el: <DIAsk /> },
  { id: "follow-up", el: <DIFollow /> },
  { id: "bank", el: <DIBank /> },
  { id: "result", el: <DIAfter /> },
  { id: "myths", el: <DIMyths /> },
  { id: "questions", el: <DIFaq /> },
];

export default function DicPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/schemes/dic" name="District Industries Centres in Maharashtra" parent={{ name: "Government Schemes", path: "/schemes" }} description={description} faqs={diFaqs} />
      <main>
        <DIHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="di-cta-title"
          kicker="While your file is moving"
          lead="Get ready for the month"
          title="the first EMI starts."
          primary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }}
          secondary={{ label: "See all schemes", href: "/schemes" }}
        />
      </main>
    </SeriesRoot>
  );
}
