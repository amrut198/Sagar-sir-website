import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { PlayerProvider } from "@/components/videos/Player";
import { groups, seFaqs } from "@/components/sectors/data";
import { SEGroup, SEHero } from "@/components/sectors/SETop";
import { SECash, SECeiling, SEFaq, SEHelp, SEMove, SENumbers, SEVoices } from "@/components/sectors/SEMore";
import { description } from "./meta";

const sections = [
  ...groups.map((g, i) => ({ id: g.id, el: <SEGroup index={i} /> })),
  { id: "saturday-numbers", el: <SENumbers /> },
  { id: "cash-is-short", el: <SECash /> },
  { id: "ceiling", el: <SECeiling /> },
  { id: "new-trade", el: <SEMove /> },
  { id: "listen", el: <SEVoices /> },
  { id: "help", el: <SEHelp /> },
  { id: "questions", el: <SEFaq /> },
];

export default function SectorsPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/sectors" name="Business Guide by Industry" description={description} faqs={seFaqs} />
      <PlayerProvider>
        <main>
          <SEHero />
          {sections.map((s) => (
            <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
              {s.el}
            </Scene>
          ))}
          <ClosingCta
            id="se-cta-title"
            kicker="Your trade, your numbers"
            lead="Find where the money"
            title="gets stuck in your business."
            primary={{ label: "Get the bundle for ₹3,499", href: "/courses/ultimate-business-bundle" }}
            secondary={{ label: "Find your stage", href: "/start-here" }}
          />
        </main>
      </PlayerProvider>
    </SeriesRoot>
  );
}
