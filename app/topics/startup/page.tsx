import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { tsFaqs } from "@/components/topics/startup/data";
import { TSHero, TSIdeas, TSNine, TSOrder, TSTickets, TSTwenty } from "@/components/topics/startup/TSTop";
import { TSBoards, TSCalendar, TSClassifieds, TSFaq, TSListen, TSMoney, TSOpen, TSStamps } from "@/components/topics/startup/TSMore";
import { description } from "./meta";

const sections = [
  { id: "order", el: <TSOrder /> },
  { id: "ideas", el: <TSIdeas /> },
  { id: "twenty", el: <TSTwenty /> },
  { id: "nine", el: <TSNine /> },
  { id: "money", el: <TSMoney /> },
  { id: "tickets", el: <TSTickets /> },
  { id: "signboard", el: <TSBoards /> },
  { id: "registrations", el: <TSStamps /> },
  { id: "mistakes", el: <TSClassifieds /> },
  { id: "opening-day", el: <TSOpen /> },
  { id: "first-90-days", el: <TSCalendar /> },
  { id: "listen", el: <TSListen /> },
  { id: "questions", el: <TSFaq /> },
];

export default function StartupTopicPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/topics/startup" name="Startup in Marathi" description={description} faqs={tsFaqs} />
      <main>
        <TSHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="ts-cta-title"
          kicker="Before you sign the rent agreement"
          lead="From idea to"
          title="first customers."
          primary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }}
          secondary={{ label: "Join the free community", href: "/growth" }}
        />
      </main>
    </SeriesRoot>
  );
}
