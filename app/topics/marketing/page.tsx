import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { maFaqs } from "@/components/topics/marketing/data";
import { MAFocus, MAHero, MAListing, MANotices, MAWhatsApp } from "@/components/topics/marketing/MATop";
import { MABrand, MACard, MACost, MAFaq, MAInstagram, MARecipes, MARefer, MAShelf, MASignal, MASkip } from "@/components/topics/marketing/MAMore";
import { description } from "./meta";

const sections = [
  { id: "who-for", el: <MAFocus /> },
  { id: "google", el: <MAListing /> },
  { id: "nearby", el: <MANotices /> },
  { id: "whatsapp", el: <MAWhatsApp /> },
  { id: "instagram", el: <MAInstagram /> },
  { id: "cost", el: <MACost /> },
  { id: "worth", el: <MACard /> },
  { id: "referrals", el: <MARefer /> },
  { id: "brand", el: <MABrand /> },
  { id: "competitors", el: <MAShelf /> },
  { id: "four-weeks", el: <MARecipes /> },
  { id: "mistakes", el: <MASkip /> },
  { id: "self-check", el: <MASignal /> },
  { id: "questions", el: <MAFaq /> },
];

export default function MarketingTopicPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/topics/marketing" name="Marketing in Marathi" description={description} faqs={maFaqs} />
      <main>
        <MAHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="ma-cta-title"
          kicker="The four-week plan is free"
          lead="Get found by people"
          title="two lanes away."
          primary={{ label: "Get Sales & Marketing for ₹2,999", href: "/courses/sales-marketing" }}
          secondary={{ label: "Join the free community", href: "/growth" }}
        />
      </main>
    </SeriesRoot>
  );
}
