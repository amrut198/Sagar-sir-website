import SeriesRoot from "@/components/home/SeriesRoot";
import Faq from "@/components/home/sections/Faq";
import ContactHero from "@/components/contact/ContactHero";
import ContactForm from "@/components/contact/ContactForm";
import { AfterYouWrite, FakeAccounts, FixProblems, QuestionRoutes, WhatToInclude } from "@/components/contact/ContactSections";
import { SampleLetters } from "@/components/contact/ContactLetters";
import { honest } from "@/components/contact/data";

export default function ContactPage() {
  return (
    <SeriesRoot className="flex-1 bg-ink text-bone">
      <main>
        <ContactHero />
        <ContactForm />
        <QuestionRoutes />
        <WhatToInclude />
        <SampleLetters />
        <FixProblems />
        <section aria-label="Honest answers" className="pt-16">
          <Faq items={honest} kicker="Before you write" title="Honest Answers" intro="Straight answers to what people ask before they contact us." />
        </section>
        <FakeAccounts />
        <AfterYouWrite />
      </main>
    </SeriesRoot>
  );
}
