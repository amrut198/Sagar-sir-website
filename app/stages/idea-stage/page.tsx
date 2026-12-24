import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { PlayerProvider } from "@/components/videos/Player";
import { idFaqs } from "@/components/stages/idea/data";
import { IDHero, IDPlan, IDProof, IDSigns, IDSpend, IDSum, IDTests } from "@/components/stages/idea/IDTop";
import { IDAdvice, IDCourses, IDFaq, IDFit, IDNext, IDVerdict } from "@/components/stages/idea/IDMore";
import { description } from "./meta";

const sections = [
  { id: "signs", el: <IDSigns /> },
  { id: "proof", el: <IDProof /> },
  { id: "tests", el: <IDTests /> },
  { id: "money", el: <IDSpend /> },
  { id: "fit", el: <IDFit /> },
  { id: "plan", el: <IDPlan /> },
  { id: "sums", el: <IDSum /> },
  { id: "verdict", el: <IDVerdict /> },
  { id: "advice", el: <IDAdvice /> },
  { id: "next-stage", el: <IDNext /> },
  { id: "courses", el: <IDCourses /> },
  { id: "questions", el: <IDFaq /> },
];

export default function IdeaStagePage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/stages/idea-stage" name="Test Your Business Idea" description={description} faqs={idFaqs} />
      <PlayerProvider>
        <main>
          <IDHero />
          {sections.map((s) => (
            <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
              {s.el}
            </Scene>
          ))}
          <ClosingCta
            id="id-cta-title"
            kicker="Write three ideas down tonight"
            lead="Find the first stranger"
            title="who will pay."
            primary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }}
            secondary={{ label: "Join the free community", href: "/growth" }}
          />
        </main>
      </PlayerProvider>
    </SeriesRoot>
  );
}
