import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import ChapterBar from "@/components/start/ChapterBar";
import { shFaqs } from "@/components/start/data";
import { SHBegin, SHHero, SHIdea, SHNoIdea, SHSmall } from "@/components/start/SHTop";
import { SHFaq, SHFree, SHGrowing, SHLarge, SHLife } from "@/components/start/SHMore";
import { description } from "./meta";

const chapters = [
  { id: "no-idea", el: <SHNoIdea /> },
  { id: "idea", el: <SHIdea /> },
  { id: "under-10-lakh", el: <SHSmall /> },
  { id: "10-lakh-to-1-crore", el: <SHGrowing /> },
  { id: "above-1-crore", el: <SHLarge /> },
];

const after = [
  { id: "your-life", el: <SHLife /> },
  { id: "free-or-paid", el: <SHFree /> },
  { id: "questions", el: <SHFaq /> },
];

export default function StartHerePage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/start-here" name="Start Here" description={description} faqs={shFaqs} />
      <main>
        <SHHero />
        <Scene id="how-to-use" className="scroll-mt-16 !py-0 sm:!py-0">
          <SHBegin />
        </Scene>
        <div className="mt-16 lg:mt-24">
          <ChapterBar />
          {chapters.map((s) => (
            <Scene key={s.id} id={s.id} className="scroll-mt-28 !py-0 sm:!py-0">
              {s.el}
            </Scene>
          ))}
        </div>
        {after.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="sh-cta-title"
          kicker="Pick one situation"
          lead="Now do the first action"
          title="on your list, today."
          primary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }}
          secondary={{ label: "Join the free community", href: "/growth" }}
        />
      </main>
    </SeriesRoot>
  );
}
