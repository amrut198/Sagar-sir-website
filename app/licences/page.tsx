import SeriesRoot from "@/components/home/SeriesRoot";
import { LIAll, LICases, LIFaq, LIHelp, LIHome, LIMistakes, LINext } from "@/components/licences/LIMore";
import { LIChecklist, LIHero, LIStructure } from "@/components/licences/LITop";
import { ValuesProvider } from "@/components/licences/Values";
import { liFaqs } from "@/components/licences/data";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { description } from "./meta";

export default function LicencesPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/licences" name="Business License in Maharashtra" description={description} faqs={liFaqs} />
      <main>
        <ValuesProvider>
          <LIHero />
          <LIChecklist />
          <LIStructure />
          <LICases />
        </ValuesProvider>
        <LIAll />
        <LIHelp />
        <LIMistakes />
        <LIHome />
        <LINext />
        <LIFaq />
        <ClosingCta id="li-cta-title" kicker="Open with a clear head" lead="The papers are in order." title="Open the door." primary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }} secondary={{ label: "See all free tools", href: "/tools" }} />
      </main>
    </SeriesRoot>
  );
}
