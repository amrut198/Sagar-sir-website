import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { MENotes } from "@/components/media/MERead";
import { meFaqs } from "@/components/media/data";
import { MEKit } from "@/components/media/METop";
import { MEBio, MEHero } from "@/components/media/MEDesk";
import { MEPromise, MEReference } from "@/components/media/MERack";
import { MEFacts, MEFaq, MEQuestions, MEShows, MEStories } from "@/components/media/MEMore";
import { description } from "./meta";

const sections = [
  { id: "bio", el: <MEBio /> },
  { id: "press-kit", el: <MEKit /> },
  { id: "facts", el: <MEFacts /> },
  { id: "interviews", el: <MEShows /> },
  { id: "stories", el: <MEStories /> },
  { id: "story-notes", el: <MENotes /> },
  { id: "ask", el: <MEQuestions /> },
  { id: "reference", el: <MEReference /> },
  { id: "how", el: <MEPromise /> },
  { id: "questions", el: <MEFaq /> },
];

export default function MediaPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/media" name="Media" description={description} faqs={meFaqs} />
      <main>
        <MEHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="me-cta-title"
          kicker="On a deadline?"
          lead="Tell us your topic"
          title="and your deadline."
          primary={{ label: "Send a media enquiry", href: "/contact" }}
          secondary={{ label: "Invite Sagar to speak", href: "/speaking" }}
          showAccess={false}
        />
      </main>
    </SeriesRoot>
  );
}
