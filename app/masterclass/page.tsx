import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { PlayerProvider } from "@/components/videos/Player";
import Evening from "@/components/masterclass/Evening";
import { mcFaqs } from "@/components/masterclass/data";
import { MCCompare, MCDoubts, MCFaq, MCFree, MCHero, MCReady, MCTeacher, MCWho } from "@/components/masterclass/MC";
import { description } from "./meta";

const sections = [
  { id: "ninety-minutes", el: <Evening /> },
  { id: "who", el: <MCWho /> },
  { id: "why-free", el: <MCFree /> },
  { id: "teacher", el: <MCTeacher /> },
  { id: "get-ready", el: <MCReady /> },
  { id: "doubts", el: <MCDoubts /> },
  { id: "compare", el: <MCCompare /> },
  { id: "questions", el: <MCFaq /> },
];

export default function MasterclassPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/masterclass" name="Free Business Masterclass in Marathi" description={description} faqs={mcFaqs} />
      <PlayerProvider>
        <main>
          <MCHero />
          {sections.map((s) => (
            <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
              {s.el}
            </Scene>
          ))}
          <ClosingCta
            id="mc-cta-title"
            kicker="After you close the shop"
            lead="Give it one evening,"
            title="a notebook and a pen."
            primary={{ label: "Hear the date first", href: "/growth" }}
            secondary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }}
          />
        </main>
      </PlayerProvider>
    </SeriesRoot>
  );
}
