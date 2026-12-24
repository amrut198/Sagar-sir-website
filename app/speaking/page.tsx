import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { SPApplause } from "@/components/speaking/SPApplause";
import { spFaqs } from "@/components/speaking/data";
import { SPBooking } from "@/components/speaking/SPBooking";
import { SPHosts } from "@/components/speaking/SPHosts";
import { SPSides } from "@/components/speaking/SPSides";
import { SPFaq, SPLives, SPSteps, SPTime } from "@/components/speaking/SPMore";
import { SPHero, SPTopics, SPWatch, TopicProvider } from "@/components/speaking/SPTop";
import { description } from "./meta";

const sections = [
  { id: "watch", el: <SPWatch /> },
  { id: "topics", el: <SPTopics /> },
  { id: "speaker", el: <SPLives /> },
  { id: "take-home", el: <SPApplause /> },
  { id: "audiences", el: <SPHosts /> },
  { id: "formats", el: <SPTime /> },
  { id: "steps", el: <SPSteps /> },
  { id: "planning", el: <SPSides /> },
  { id: "booking", el: <SPBooking /> },
  { id: "questions", el: <SPFaq /> },
];

export default function SpeakingPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/speaking" name="Speaking" description={description} faqs={spFaqs} />
      <main>
        <TopicProvider>
          <SPHero />
          {sections.map((s) => (
            <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
              {s.el}
            </Scene>
          ))}
        </TopicProvider>
        <ClosingCta
          id="sp-cta-title"
          kicker="The mic is yours to give"
          lead="Give your people"
          title="something for Monday."
          primary={{ label: "Send a speaking request", href: "#booking" }}
          secondary={{ label: "See past events", href: "/events" }}
          showAccess={false}
        />
      </main>
    </SeriesRoot>
  );
}
