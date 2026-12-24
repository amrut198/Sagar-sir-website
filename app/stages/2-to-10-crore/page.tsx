import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { PlayerProvider } from "@/components/videos/Player";
import { tnFaqs } from "@/components/stages/ten-crore/data";
import { TNHero, TNLetter, TNRepair, TNTitles, TNWeeks } from "@/components/stages/ten-crore/TNTop";
import { TNFaq, TNGrow, TNHelp, TNManagers, TNMistake, TNMonday, TNWait, TNYourWeek } from "@/components/stages/ten-crore/TNMore";
import { description } from "./meta";

const sections = [
  { id: "one-repair", el: <TNRepair /> },
  { id: "title-only", el: <TNTitles /> },
  { id: "in-writing", el: <TNLetter /> },
  { id: "twelve-weeks", el: <TNWeeks /> },
  { id: "four-managers", el: <TNManagers /> },
  { id: "first-mistake", el: <TNMistake /> },
  { id: "monday", el: <TNMonday /> },
  { id: "good-people", el: <TNGrow /> },
  { id: "your-week", el: <TNYourWeek /> },
  { id: "can-wait", el: <TNWait /> },
  { id: "help", el: <TNHelp /> },
  { id: "questions", el: <TNFaq /> },
];

export default function TenCroreStagePage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/stages/2-to-10-crore" name="₹2 to ₹10 Crore Business Stage" description={description} faqs={tnFaqs} />
      <PlayerProvider>
        <main>
          <TNHero />
          {sections.map((s) => (
            <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
              {s.el}
            </Scene>
          ))}
          <ClosingCta
            id="tn-cta-title"
            kicker="One area, one manager, one page"
            lead="Let somebody else"
            title="decide this Monday."
            primary={{ label: "Apply for mentorship", href: "/mentorship" }}
            secondary={{ label: "Read about teams", href: "/topics/team" }}
          />
        </main>
      </PlayerProvider>
    </SeriesRoot>
  );
}
