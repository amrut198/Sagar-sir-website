import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { PlayerProvider } from "@/components/videos/Player";
import { ocFaqs } from "@/components/stages/one-crore/data";
import { OCEnquiry, OCHero, OCNumbers, OCSigns } from "@/components/stages/one-crore/OCTop";
import { OCCourse, OCCrore, OCDues, OCFaq, OCHire, OCMargins, OCOrder, OCPlan, OCSlow } from "@/components/stages/one-crore/OCMore";
import { description } from "./meta";

const sections = [
  { id: "signs", el: <OCSigns /> },
  { id: "one-enquiry", el: <OCEnquiry /> },
  { id: "numbers", el: <OCNumbers /> },
  { id: "dues", el: <OCDues /> },
  { id: "margins", el: <OCMargins /> },
  { id: "big-order", el: <OCOrder /> },
  { id: "first-hire", el: <OCHire /> },
  { id: "one-crore", el: <OCCrore /> },
  { id: "ninety-days", el: <OCPlan /> },
  { id: "slow-down", el: <OCSlow /> },
  { id: "courses", el: <OCCourse /> },
  { id: "questions", el: <OCFaq /> },
];

export default function OneCroreStagePage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/stages/10-lakh-to-1-crore" name="₹10 Lakh to ₹1 Crore Business Stage" description={description} faqs={ocFaqs} />
      <PlayerProvider>
        <main>
          <OCHero />
          {sections.map((s) => (
            <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
              {s.el}
            </Scene>
          ))}
          <ClosingCta
            id="oc-cta-title"
            kicker="Hand over one call this week"
            lead="Go to the wedding."
            title="Let the phone ring."
            primary={{ label: "Get the bundle for ₹3,499", href: "/courses/ultimate-business-bundle" }}
            secondary={{ label: "Join the free community", href: "/growth" }}
          />
        </main>
      </PlayerProvider>
    </SeriesRoot>
  );
}
