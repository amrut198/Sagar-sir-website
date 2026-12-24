import SeriesRoot from "@/components/home/SeriesRoot";
import Scene from "@/components/home/sections/Scene";
import PageJsonLd from "@/components/seo/PageJsonLd";
import ClosingCta from "@/components/shared/ClosingCta";
import { EVCourse, EVFirst, EVFollow, EVHostNotes } from "@/components/events/EVRead";
import { evFaqs, nextEvent } from "@/components/events/data";
import { EVFormats, EVHero, EVNext, EVPast } from "@/components/events/EVTop";
import { EVCost, EVFaq, EVHost, EVJudge, EVQuestion } from "@/components/events/EVMore";
import { description } from "./meta";

const sections = [
  { id: "upcoming", el: <EVNext /> },
  { id: "formats", el: <EVFormats /> },
  { id: "first-time", el: <EVFirst /> },
  { id: "past", el: <EVPast /> },
  { id: "cost", el: <EVCost /> },
  { id: "judge", el: <EVJudge /> },
  { id: "ask", el: <EVQuestion /> },
  { id: "follow-up", el: <EVFollow /> },
  { id: "course-or-event", el: <EVCourse /> },
  { id: "host", el: <EVHost /> },
  { id: "host-notes", el: <EVHostNotes /> },
  { id: "questions", el: <EVFaq /> },
];

const eventLd = {
  "@context": "https://schema.org",
  "@type": "BusinessEvent",
  name: nextEvent.short,
  description: `${nextEvent.short}, a three-day business event at ${nextEvent.venue}, ${nextEvent.city}, on ${nextEvent.dates}.`,
  startDate: nextEvent.starts,
  endDate: nextEvent.ends,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: { "@type": "Place", name: nextEvent.venue, address: { "@type": "PostalAddress", addressLocality: nextEvent.city, addressRegion: "Maharashtra", addressCountry: "IN" } },
  organizer: { "@type": "Organization", name: nextEvent.name, url: "https://gefofficial.com" },
  offers: { "@type": "Offer", price: nextEvent.fee, priceCurrency: "INR", url: nextEvent.href },
};

export default function EventsPage() {
  return (
    <SeriesRoot className="mr-type flex-1 bg-ink text-bone">
      <PageJsonLd path="/events" name="Events" description={description} faqs={evFaqs} />
      {new Date() < new Date(`${nextEvent.ends}T23:59:59+05:30`) && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventLd).replace(/</g, "\\u003c") }} />}
      <main>
        <EVHero />
        {sections.map((s) => (
          <Scene key={s.id} id={s.id} className="scroll-mt-16 !py-0 sm:!py-0">
            {s.el}
          </Scene>
        ))}
        <ClosingCta
          id="ev-cta-title"
          lead="The next date"
          title="reaches you first."
          primary={{ label: "Join the free community", href: "/growth" }}
          secondary={{ label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }}
        />
      </main>
    </SeriesRoot>
  );
}
