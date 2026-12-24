import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { gaFaqs } from "@/components/gallery/data";
import { GAConclave, GAHero, GAPeople } from "@/components/gallery/GATop";
import { GAColleges, GAFaq, GANext, GASatara, GAStrip } from "@/components/gallery/GAMore";
import { GACare, GACarry, GAHost, GARooms } from "@/components/gallery/GARead";
import { PhotoViewer } from "@/components/gallery/Viewer";
import { description } from "./meta";

const sections = [
  { id: "people", el: <GAPeople /> },
  { id: "conclave", el: <GAConclave /> },
  { id: "colleges", el: <GAColleges /> },
  { id: "host", el: <GAHost /> },
  { id: "satara", el: <GASatara /> },
  { id: "who-comes", el: <GARooms /> },
  { id: "more", el: <GAStrip /> },
  { id: "next", el: <GANext /> },
  { id: "prepare", el: <GACarry /> },
  { id: "photo-care", el: <GACare /> },
  { id: "questions", el: <GAFaq /> },
];

export default function GalleryPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/gallery" name="Gallery" description={description} faqs={gaFaqs} />
      <main>
        <PhotoViewer>
          <GAHero />
          {sections.map((s) => (
            <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
              {s.el}
            </Scene>
          ))}
        </PhotoViewer>
        <ClosingCta
          id="ga-cta-title"
          kicker="The room is open"
          lead="Save a seat for"
          title="your business."
          primary={{ label: "Join the free community", href: "/growth" }}
          secondary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }}
        />
      </main>
    </SeriesRoot>
  );
}
