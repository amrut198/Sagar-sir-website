import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { PlayerProvider } from "@/components/videos/Player";
import { tpFaqs } from "@/components/stages/ten-plus/data";
import { TPCapital, TPChairs, TPDecisions, TPDepartments, TPHero } from "@/components/stages/ten-plus/TPTop";
import { TPFamily, TPFaq, TPHelp, TPListen, TPPaper, TPPlan, TPTeam } from "@/components/stages/ten-plus/TPMore";
import { description } from "./meta";

const sections = [
  { id: "two-chairs", el: <TPChairs /> },
  { id: "decisions", el: <TPDecisions /> },
  { id: "departments", el: <TPDepartments /> },
  { id: "capital", el: <TPCapital /> },
  { id: "leadership-team", el: <TPTeam /> },
  { id: "three-years", el: <TPPlan /> },
  { id: "next-generation", el: <TPFamily /> },
  { id: "on-paper", el: <TPPaper /> },
  { id: "listen", el: <TPListen /> },
  { id: "help", el: <TPHelp /> },
  { id: "questions", el: <TPFaq /> },
];

export default function TenPlusStagePage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/stages/10-crore-plus" name="₹10 Crore and Above Business Stage" description={description} faqs={tpFaqs} />
      <PlayerProvider>
        <main>
          <TPHero />
          {sections.map((s) => (
            <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
              {s.el}
            </Scene>
          ))}
          <ClosingCta
            id="tp-cta-title"
            kicker="Count them from tomorrow morning"
            lead="Which decisions"
            title="should never have reached you?"
            primary={{ label: "Apply for mentorship", href: "/mentorship" }}
            secondary={{ label: "Hear the founders", href: "/podcast" }}
          />
        </main>
      </PlayerProvider>
    </SeriesRoot>
  );
}
