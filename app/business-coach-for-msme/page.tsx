import SeriesRoot from "@/components/home/SeriesRoot";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { MSCommon, MSPrice, MSReport, MSStages } from "@/components/msme/MSRead";
import { msFaqs } from "@/components/msme/data";
import { MSBuyer, MSDues, MSHero, MSSigns } from "@/components/msme/MSTop";
import { MSAreas, MSDesk, MSFaq, MSProgram, MSWhy } from "@/components/msme/MSMore";
import { description } from "./meta";

export default function MsmeCoachPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/business-coach-for-msme" name="MSME Business Coach" description={description} parent={{ name: "Marathi Business Coach", path: "/business-coach" }} faqs={msFaqs} />
      <main>
        <MSHero />
        <MSSigns />
        <MSStages />
        <MSDues />
        <MSReport />
        <MSCommon />
        <MSBuyer />
        <MSPrice />
        <MSDesk />
        <MSWhy />
        <MSAreas />
        <MSProgram />
        <MSFaq />
        <ClosingCta
          id="ms-cta-title"
          kicker="Take the week off"
          lead="Build a business that runs"
          title="without you."
          primary={{ label: "Apply for the mentorship", href: "/mentorship" }}
          secondary={{ label: "Get the bundle for ₹3,499", href: "/courses/ultimate-business-bundle" }}
        />
      </main>
    </SeriesRoot>
  );
}
