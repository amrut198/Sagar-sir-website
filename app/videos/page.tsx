import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { viFaqs } from "@/components/videos/data";
import { VIFaq, VIHabits, VINext, VIStages, VITeam, VIWeeks } from "@/components/videos/VIMore";
import { CinemaProvider } from "@/components/videos/VICinema";
import { VIGallery } from "@/components/videos/VIGallery";
import { SOCIAL_PROFILES } from "@/lib/site-config";
import { description } from "./meta";

const sections = [
  { id: "stages", el: <VIStages /> },
  { id: "plan", el: <VIWeeks /> },
  { id: "staff", el: <VITeam /> },
  { id: "after", el: <VIHabits /> },
  { id: "formats", el: <VINext /> },
  { id: "questions", el: <VIFaq /> },
];

export default function VideosPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/videos" name="Videos" description={description} faqs={viFaqs} />
      <main>
        <CinemaProvider>
          <VIGallery />
          {sections.map((s) => (
            <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
              {s.el}
            </Scene>
          ))}
        </CinemaProvider>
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
