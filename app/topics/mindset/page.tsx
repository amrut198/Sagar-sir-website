import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { PlayerProvider } from "@/components/videos/Player";
import { miFaqs } from "@/components/topics/mindset/data";
import { MIFear, MIHabits, MIHero, MIJob, MILimit } from "@/components/topics/mindset/MITop";
import { MICheck, MIDecide, MIFamily, MIFaq, MIGoals, MIMentor, MISetback, MIWeek } from "@/components/topics/mindset/MIMore";
import { description } from "./meta";

const sections = [
  { id: "habits", el: <MIHabits /> },
  { id: "fear", el: <MIFear /> },
  { id: "limit", el: <MILimit /> },
  { id: "job", el: <MIJob /> },
  { id: "decisions", el: <MIDecide /> },
  { id: "week", el: <MIWeek /> },
  { id: "goals", el: <MIGoals /> },
  { id: "setback", el: <MISetback /> },
  { id: "family", el: <MIFamily /> },
  { id: "mentor", el: <MIMentor /> },
  { id: "self-check", el: <MICheck /> },
  { id: "questions", el: <MIFaq /> },
];

export default function MindsetTopicPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/topics/mindset" name="Entrepreneur Mindset in Marathi" description={description} faqs={miFaqs} />
      <PlayerProvider>
        <main>
          <MIHero />
          {sections.map((s) => (
            <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
              {s.el}
            </Scene>
          ))}
          <ClosingCta
            id="mi-cta-title"
            kicker="Give the decision a structure"
            lead="Still thinking about it?"
            title="Take the first step."
            primary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }}
            secondary={{ label: "Join the free community", href: "/growth" }}
          />
        </main>
      </PlayerProvider>
    </SeriesRoot>
  );
}
