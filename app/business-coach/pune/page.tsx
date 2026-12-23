import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { PUDetail, PUFamily, PUMonths } from "@/components/pune/PURead";
import { puneFaqs } from "@/components/pune/data";
import { PUAreas, PUCafe, PUHero } from "@/components/pune/PUTop";
import { PUFaq, PUMistakes, PUProof, PUSearch, PUStaff, PUWays } from "@/components/pune/PUMore";
import { description } from "./meta";

const sections = [
  { id: "areas", el: <PUAreas /> },
  { id: "area-by-area", el: <PUDetail /> },
  { id: "break-even", el: <PUCafe /> },
  { id: "google", el: <PUSearch /> },
  { id: "staff", el: <PUStaff /> },
  { id: "habits", el: <PUMistakes /> },
  { id: "pune-proof", el: <PUProof /> },
  { id: "family-shop", el: <PUFamily /> },
  { id: "first-three-months", el: <PUMonths /> },
  { id: "ways", el: <PUWays /> },
  { id: "questions", el: <PUFaq /> },
];

export default function PuneCoachPage() {
  return (
    <SeriesRoot className="flex-1 bg-ink text-bone">
      <PageJsonLd path="/business-coach/pune" name="Business Coach in Pune" description={description} parent={{ name: "Marathi Business Coach", path: "/business-coach" }} faqs={puneFaqs} />
      <main>
        <PUHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-28 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="pu-cta-title"
          kicker="Before your next rent renewal"
          lead="Find the leak."
          title="Fix it first."
          primary={{ label: "Apply for mentorship", href: "/mentorship" }}
          secondary={{ label: "Start with Business 1.0", href: "/courses/business-1.0" }}
        />
      </main>
    </SeriesRoot>
  );
}
