import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { teFaqs } from "@/components/topics/team/data";
import { TEChoose, TEHero, TERole, TESalary, TEThirty, TEWhen } from "@/components/topics/team/TETop";
import { TECheck, TEDelegate, TEFaq, TEFamily, TEListen, TEMeeting, TEWhy } from "@/components/topics/team/TEMore";
import { description } from "./meta";

const sections = [
  { id: "when-to-hire", el: <TEWhen /> },
  { id: "the-role", el: <TERole /> },
  { id: "choosing", el: <TEChoose /> },
  { id: "first-30-days", el: <TEThirty /> },
  { id: "salary", el: <TESalary /> },
  { id: "why-they-leave", el: <TEWhy /> },
  { id: "delegation", el: <TEDelegate /> },
  { id: "weekly-meeting", el: <TEMeeting /> },
  { id: "family", el: <TEFamily /> },
  { id: "listen", el: <TEListen /> },
  { id: "self-check", el: <TECheck /> },
  { id: "questions", el: <TEFaq /> },
];

export default function TeamTopicPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/topics/team" name="Team Management in Marathi" description={description} faqs={teFaqs} />
      <main>
        <TEHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="te-cta-title"
          kicker="Bring the real situation"
          lead="Stuck on one person"
          title="or one role?"
          primary={{ label: "Apply for mentorship", href: "/mentorship" }}
          secondary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }}
        />
      </main>
    </SeriesRoot>
  );
}
