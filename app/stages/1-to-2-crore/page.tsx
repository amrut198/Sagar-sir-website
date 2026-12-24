import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { PlayerProvider } from "@/components/videos/Player";
import { tcFaqs } from "@/components/stages/two-crore/data";
import { TCCustomers, TCDiscount, TCHero, TCYears } from "@/components/stages/two-crore/TCTop";
import { TCFaq, TCHelp, TCLimits, TCNumbers, TCPlaces, TCQuarter, TCTalk, TCWait } from "@/components/stages/two-crore/TCMore";
import { description } from "./meta";

const sections = [
  { id: "two-years", el: <TCYears /> },
  { id: "best-customer", el: <TCCustomers /> },
  { id: "discount", el: <TCDiscount /> },
  { id: "three-places", el: <TCPlaces /> },
  { id: "big-client", el: <TCTalk /> },
  { id: "limits", el: <TCLimits /> },
  { id: "five-numbers", el: <TCNumbers /> },
  { id: "this-quarter", el: <TCQuarter /> },
  { id: "refuse", el: <TCWait /> },
  { id: "help", el: <TCHelp /> },
  { id: "questions", el: <TCFaq /> },
];

export default function TwoCroreStagePage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/stages/1-to-2-crore" name="₹1 to ₹2 Crore Business Stage" description={description} faqs={tcFaqs} />
      <PlayerProvider>
        <main>
          <TCHero />
          {sections.map((s) => (
            <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
              {s.el}
            </Scene>
          ))}
          <ClosingCta
            id="tc-cta-title"
            kicker="One afternoon with your accountant"
            lead="Find the customer"
            title="who pays for the rest."
            primary={{ label: "Apply for mentorship", href: "/mentorship" }}
            secondary={{ label: "Get the bundle for ₹3,499", href: "/courses/ultimate-business-bundle" }}
          />
        </main>
      </PlayerProvider>
    </SeriesRoot>
  );
}
