import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { stFaqs } from "@/components/stories/data";
import { STFaq, STFeatured, STFounders, STHero, STLearners, STRead, STRules } from "@/components/stories/ST";
import { STContents, STEarn, STExample, STInterview } from "@/components/stories/STMore";
import { description } from "./meta";

const sections = [
  { id: "learners", el: <STLearners /> },
  { id: "how-they-earn", el: <STEarn /> },
  { id: "founders", el: <STFounders /> },
  { id: "use-it", el: <STRead /> },
  { id: "example", el: <STExample /> },
  { id: "contents", el: <STContents /> },
  { id: "rules", el: <STRules /> },
  { id: "interview", el: <STInterview /> },
  { id: "featured", el: <STFeatured /> },
  { id: "questions", el: <STFaq /> },
];

export default function CaseStudiesPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/case-studies" name="Case Studies" description={description} faqs={stFaqs} />
      <main>
        <STHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="st-cta-title"
          kicker="They all began somewhere"
          lead="Write the first line of"
          title="your own story."
          primary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }}
          secondary={{ label: "See the mentorship", href: "/mentorship" }}
        />
      </main>
    </SeriesRoot>
  );
}
