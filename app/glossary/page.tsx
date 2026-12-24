import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import Dictionary from "@/components/glossary/Dictionary";
import { glFaqs } from "@/components/glossary/data";
import { GLHero, GLMonth } from "@/components/glossary/GLTop";
import { GLAsk, GLCourse, GLFaq, GLMeetings, GLPairs } from "@/components/glossary/GLMore";
import { description } from "./meta";

const sections = [
  { id: "words", el: <Dictionary /> },
  { id: "one-month", el: <GLMonth /> },
  { id: "pairs", el: <GLPairs /> },
  { id: "meetings", el: <GLMeetings /> },
  { id: "ask", el: <GLAsk /> },
  { id: "course", el: <GLCourse /> },
  { id: "questions", el: <GLFaq /> },
];

export default function GlossaryPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/glossary" name="Business Terms in Marathi" description={description} faqs={glFaqs} />
      <main>
        <GLHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="gl-cta-title"
          kicker="You know the words now"
          lead="Put your own numbers"
          title="behind each one."
          primary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }}
          secondary={{ label: "Try the free calculators", href: "/tools" }}
        />
      </main>
    </SeriesRoot>
  );
}
