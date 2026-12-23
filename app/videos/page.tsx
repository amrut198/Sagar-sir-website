import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { VIFormats, VIHabits, VIShop, VIStaff } from "@/components/videos/VIRead";
import { viFaqs } from "@/components/videos/data";
import { PlayerProvider } from "@/components/videos/Player";
import { VIFifteen, VIHero, VILibrary } from "@/components/videos/VITop";
import { VIFaq, VIFounders, VIStages, VIWeeks } from "@/components/videos/VIMore";
import { SOCIAL_PROFILES } from "@/lib/site-config";
import { description } from "./meta";

const sections = [
  { id: "series", el: <VIFifteen /> },
  { id: "library", el: <VILibrary /> },
  { id: "founders", el: <VIFounders /> },
  { id: "stages", el: <VIStages /> },
  { id: "plan", el: <VIWeeks /> },
  { id: "one-shop", el: <VIShop /> },
  { id: "after", el: <VIHabits /> },
  { id: "staff", el: <VIStaff /> },
  { id: "formats", el: <VIFormats /> },
  { id: "questions", el: <VIFaq /> },
];

export default function VideosPage() {
  return (
    <SeriesRoot className="flex-1 bg-ink text-bone">
      <PageJsonLd path="/videos" name="Videos" description={description} faqs={viFaqs} />
      <main>
        <PlayerProvider>
          <VIHero />
          {sections.map((s) => (
            <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
              {s.el}
            </Scene>
          ))}
        </PlayerProvider>
        <ClosingCta
          id="vi-cta-title"
          lead="Every step,"
          title="in the right order."
          primary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }}
          secondary={{ label: "Subscribe on YouTube", href: SOCIAL_PROFILES.youtube, external: true }}
        />
      </main>
    </SeriesRoot>
  );
}
