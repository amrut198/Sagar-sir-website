import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { PlayerProvider } from "@/components/videos/Player";
import { tlFaqs } from "@/components/stages/ten-lakh/data";
import { TLAccounts, TLHero, TLPrice, TLTailor } from "@/components/stages/ten-lakh/TLTop";
import { TLSaturday } from "@/components/stages/ten-lakh/Notebook";
import { TLBack, TLCourse, TLCredit, TLFaq, TLNext, TLSalary, TLWait, TLWeeks } from "@/components/stages/ten-lakh/TLMore";
import { description } from "./meta";

const sections = [
  { id: "tailor", el: <TLTailor /> },
  { id: "two-accounts", el: <TLAccounts /> },
  { id: "saturday", el: <TLSaturday /> },
  { id: "price", el: <TLPrice /> },
  { id: "credit", el: <TLCredit /> },
  { id: "salary", el: <TLSalary /> },
  { id: "regulars", el: <TLBack /> },
  { id: "four-weeks", el: <TLWeeks /> },
  { id: "ignore", el: <TLWait /> },
  { id: "next-stage", el: <TLNext /> },
  { id: "course", el: <TLCourse /> },
  { id: "questions", el: <TLFaq /> },
];

export default function TenLakhStagePage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/stages/0-to-10-lakh" name="₹0 to ₹10 Lakh Business Stage" description={description} faqs={tlFaqs} />
      <PlayerProvider>
        <main>
          <TLHero />
          {sections.map((s) => (
            <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
              {s.el}
            </Scene>
          ))}
          <ClosingCta
            id="tl-cta-title"
            kicker="This Saturday, twenty minutes"
            lead="Know what you earned"
            title="before you spend it."
            primary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }}
            secondary={{ label: "Join the free community", href: "/growth" }}
          />
        </main>
      </PlayerProvider>
    </SeriesRoot>
  );
}
