import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { saFaqs } from "@/components/topics/sales/data";
import { SAHero, SARegister, SAStills, SAStuck, SATally } from "@/components/topics/sales/SATop";
import { SAB2B, SABill, SADiscount, SAFaq, SAMissed, SAReport, SAScript, SATeam, SAWatch, SAHealth } from "@/components/topics/sales/SAMore";
import { description } from "./meta";

const sections = [
  { id: "stuck", el: <SAStuck /> },
  { id: "count", el: <SATally /> },
  { id: "follow-up", el: <SARegister /> },
  { id: "objections", el: <SAStills /> },
  { id: "discount", el: <SADiscount /> },
  { id: "bill", el: <SABill /> },
  { id: "script", el: <SAScript /> },
  { id: "watch", el: <SAWatch /> },
  { id: "team", el: <SATeam /> },
  { id: "companies", el: <SAB2B /> },
  { id: "report", el: <SAReport /> },
  { id: "mistakes", el: <SAMissed /> },
  { id: "self-check", el: <SAHealth /> },
  { id: "questions", el: <SAFaq /> },
];

export default function SalesTopicPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/topics/sales" name="Sales in Marathi" description={description} faqs={saFaqs} />
      <main>
        <SAHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="sa-cta-title"
          kicker="They have already asked"
          lead="Close more of the"
          title="enquiries you have."
          primary={{ label: "Get Sales & Marketing for ₹2,999", href: "/courses/sales-marketing" }}
          secondary={{ label: "See the bundle for ₹3,499", href: "/courses/ultimate-business-bundle" }}
        />
      </main>
    </SeriesRoot>
  );
}
