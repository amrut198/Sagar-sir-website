import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { ABArticle, ABMethod } from "@/components/about/ABRead";
import { abFaqs } from "@/components/about/data";
import { ABHero, ABJourney, ABWhy } from "@/components/about/ABTop";
import { ABExpect, ABFaq, ABPeople, ABWays } from "@/components/about/ABMore";
import { SITE_NAME, SITE_URL, SOCIAL_PROFILES, absoluteUrl } from "@/lib/site-config";
import { description } from "./meta";

const sections = [
  { id: "journey", el: <ABJourney /> },
  { id: "why-marathi", el: <ABWhy /> },
  { id: "longer-story", el: <ABArticle /> },
  { id: "people", el: <ABPeople /> },
  { id: "method", el: <ABMethod /> },
  { id: "expect", el: <ABExpect /> },
  { id: "learn", el: <ABWays /> },
  { id: "questions", el: <ABFaq /> },
];

const profileLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: absoluteUrl("/about"),
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: SITE_NAME,
    alternateName: "सागर बाबर",
    jobTitle: "Business Coach",
    description,
    knowsLanguage: ["mr", "en"],
    worksFor: { "@type": "Organization", name: "Comsense Technologies" },
    sameAs: Object.values(SOCIAL_PROFILES),
  },
};

export default function AboutPage() {
  return (
    <SeriesRoot className="flex-1 bg-ink text-bone">
      <PageJsonLd path="/about" name="My Story" description={description} faqs={abFaqs} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileLd).replace(/</g, "\\u003c") }} />
      <main>
        <ABHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="ab-cta-title"
          lead="Build a business"
          title="that lasts."
          primary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }}
          secondary={{ label: "Apply for mentorship", href: "/mentorship" }}
        />
      </main>
    </SeriesRoot>
  );
}
