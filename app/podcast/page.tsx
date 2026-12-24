import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { PODay, PONotes, POThemes } from "@/components/podcast/PORead";
import { poFaqs } from "@/components/podcast/data";
import { PodcastProvider, POHero, POLibrary, POListen } from "@/components/podcast/POTop";
import { POFaq, POGuest, POSituations, POTeam } from "@/components/podcast/POMore";
import { description } from "./meta";

const sections = [
  { id: "listen", el: <POListen /> },
  { id: "episodes", el: <POLibrary /> },
  { id: "start", el: <POSituations /> },
  { id: "notes", el: <PONotes /> },
  { id: "themes", el: <POThemes /> },
  { id: "your-day", el: <PODay /> },
  { id: "team", el: <POTeam /> },
  { id: "suggest", el: <POGuest /> },
  { id: "questions", el: <POFaq /> },
];

export default function PodcastPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/podcast" name="Podcast" description={description} faqs={poFaqs} />
      <main>
        <PodcastProvider>
          <POHero />
          {sections.map((s) => (
            <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
              {s.el}
            </Scene>
          ))}
        </PodcastProvider>
        <ClosingCta
          id="po-cta-title"
          lead="Now work on"
          title="your own story."
          primary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }}
          secondary={{ label: "Join the free community", href: "/growth" }}
        />
      </main>
    </SeriesRoot>
  );
}
