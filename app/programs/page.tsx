import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import ClosingCta from "@/components/shared/ClosingCta";
import { PRLimits, PRShelves, PRWorkshop } from "@/components/programs/PRRead";
import { PRFinder, PRHero, PRPrograms, PRSplit } from "@/components/programs/PRTop";
import { PRFaq, PRLadder, PROwners, PRPrepare, PRStory } from "@/components/programs/PRMore";

const sections = [
  { id: "course-or-program", el: <PRSplit /> },
  { id: "all-programs", el: <PRPrograms /> },
  { id: "workshop-or-mentorship", el: <PRWorkshop /> },
  { id: "finder", el: <PRFinder /> },
  { id: "steps", el: <PRLadder /> },
  { id: "by-size", el: <PRShelves /> },
  { id: "example", el: <PRStory /> },
  { id: "other-owners", el: <PROwners /> },
  { id: "prepare", el: <PRPrepare /> },
  { id: "limits", el: <PRLimits /> },
  { id: "questions", el: <PRFaq /> },
];

export default function ProgramsPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <main>
        <PRHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-28 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="pr-cta-title"
          kicker="Pick the smallest step that solves it"
          lead="Get the plan out of the notebook"
          title="and into the shop."
          primary={{ label: "Apply for mentorship", href: "/mentorship" }}
          secondary={{ label: "Join the free community", href: "/growth" }}
        />
      </main>
    </SeriesRoot>
  );
}
