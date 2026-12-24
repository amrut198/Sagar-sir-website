import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import ClosingCta from "@/components/shared/ClosingCta";
import { GSafe, GTwo } from "@/components/growth/GRead";
import { joinAnchor } from "@/components/growth/data";
import { GGet, GHero, GNoise, GPosts, GWhy } from "@/components/growth/GTop";
import { GFaq, GHabits, GMembers, GPodcast, GScam, GSteps, GWeek } from "@/components/growth/GMore";
import { StickyJoin } from "@/components/growth/Join";

const sections = [
  { id: "what-you-get", el: <GGet /> },
  { id: "problem", el: <GNoise /> },
  { id: "example-posts", el: <GPosts /> },
  { id: "why", el: <GWhy /> },
  { id: "safe-or-scam", el: <GScam /> },
  { id: "who-joins", el: <GMembers /> },
  { id: "home-and-job", el: <GTwo /> },
  { id: "first-week", el: <GWeek /> },
  { id: "podcast", el: <GPodcast /> },
  { id: "habits", el: <GHabits /> },
  { id: "stay-safe", el: <GSafe /> },
  { id: "free-to-paid", el: <GSteps /> },
  { id: "questions", el: <GFaq /> },
];

export default function GrowthPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <main>
        <GHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-28 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="growth-cta-title"
          kicker="Free, in Marathi, on WhatsApp"
          lead="Stay close to practical"
          title="business thinking."
          primary={{ label: "Join free on WhatsApp", href: joinAnchor }}
          secondary={{ label: "Start with Business 1.0", href: "/courses/business-1.0" }}
        />
        <StickyJoin />
      </main>
    </SeriesRoot>
  );
}
