"use client";

import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { useRise } from "@/components/mentorship/MT";

const fears = [
  { head: "What do I wear?", text: "Come as you would to meet a supplier. Nobody needs a suit, and you will not feel out of place in what you wear to the shop." },
  { head: "My English is not good", text: "Most sessions for owners are in Marathi. When an event is in English or a mix, the listing says so before you register." },
  { head: "Will they ask my turnover?", text: "Not in front of others. The worksheets are for you, and you decide what you share with the person sitting next to you." },
  { head: "My business is too small", text: "Almost everybody thinks this on the way in. The room is usually full of owners at the same stage as you, with the same late payments and the same staff problems." },
];

/* 9. First event: four worries said aloud, arranged around a photo of a real room. */
export function EVFirst() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const cell = (k: number) => (
    <motion.div key={fears[k].head} {...rise((k % 2) * 0.08)}>
      <h3 className="font-serif text-[clamp(1.6rem,2.1vw,2rem)] italic leading-tight text-crimson-2">“{t(fears[k].head)}”</h3>
      <p className="mt-2.5 text-base leading-[1.7] text-mist">{t(fears[k].text)}</p>
    </motion.div>
  );
  return (
    <section aria-label={t("Your first business event")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Never been to one?" title="Your First Business Event" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("Many owners in smaller towns have never attended one. These are the things people worry about before they come. If something else is stopping you, write to us and ask.")}</p>} />
      <div className="gutter grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center lg:gap-12">
        <div className="grid gap-8 lg:gap-14">{[0, 1].map(cell)}</div>
        <motion.div {...rise(0, 40)} className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-white/10 max-lg:order-first lg:aspect-[4/5]">
          <Image src="/images/gallery/reci-07.webp" alt="Students and teachers listening to a session at NMIET, March 2026" fill sizes="(max-width: 1024px) 96vw, 70vw" quality={90} className="object-cover object-[40%_60%]" />
        </motion.div>
        <div className="grid gap-8 lg:gap-14">{[2, 3].map(cell)}</div>
      </div>
    </section>
  );
}

const follow = [
  { when: "The same evening", text: "Save each number with a note, for example “Ramesh, packaging supplier, Hadapsar, talked about minimum order size.” A name without a note will mean nothing to you in a month." },
  { when: "Within three days", text: "Send one short WhatsApp message to the two or three people who matter most. Mention what you talked about. Do not send a sales pitch yet." },
  { when: "Within a month", text: "Offer something useful, such as a supplier’s contact, a customer lead or an answer to a question they asked. People remember who helped them first." },
  { when: "Every few months", text: "Send a two-line message to the ones who became good contacts. That is enough to keep in touch." },
];

/* 10. After the event: a message thread's worth of advice, each row set further along the calendar, with a story beside it. */
export function EVFollow() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("After the event")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="After you go home" title="Do Not Waste the Phone Numbers" />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
        <div>
          <p className="max-w-2xl text-base leading-[1.75] text-mist lg:text-lg">{t("Most people collect ten phone numbers at a business meetup and call none of them. The people you meet can be worth more to you than the session itself, but only if you follow up.")}</p>
          <dl className="mt-7">
            {follow.map((f) => (
              <motion.div key={f.when} {...rise(0, 20)} className="border-t border-veil/15 py-5 sm:grid sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8">
                <dt className="text-lg font-semibold leading-snug text-bone">{t(f.when)}</dt>
                <dd className="mt-1.5 text-base leading-[1.7] text-mist sm:mt-0">{t(f.text)}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
        <motion.aside {...rise(0.1)} className="lg:pt-2">
          <p className="border-l-2 border-crimson-2 pl-6 font-serif text-[clamp(1.35rem,1.8vw,1.7rem)] leading-[1.4] text-bone">
            {t("Two owners meet at a workshop in Nashik. One runs a home bakery and the other a small catering service. They stay in touch. After some months the caterer orders cakes for events from the bakery and stops buying them from a big shop, and the baker sends her birthday customers to the caterer when they also need food.")}
          </p>
          <p className="mt-4 pl-6 text-base leading-relaxed text-mist">{t("This is a made-up example of how local contacts work. They would probably not have found each other online.")}</p>
        </motion.aside>
      </div>
    </section>
  );
}

const compare = [
  { ask: "What does it cost?", course: "From ₹499, paid once.", event: "The fee, your travel, and a day away from work." },
  { ask: "When can I do it?", course: "Whenever you like. Many people watch at night after closing.", event: "On a fixed date, at a fixed time." },
  { ask: "How much will I learn?", course: "The full method, step by step, with worksheets.", event: "One topic, for a few hours." },
  { ask: "Can I ask questions?", course: "Through support and the community.", event: "Yes, directly, in the room." },
  { ask: "Will I meet people?", course: "No, you learn on your own.", event: "Yes, owners with problems like yours." },
];

/* 11. Course or event: five questions down the middle, the two answers on either side. */
export function EVCourse() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Online course or event")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Which one first?" title="A Course or an Event?" />
      <motion.div {...rise(0, 30)} className="gutter">
        <div aria-hidden className="hidden grid-cols-[1fr_16rem_1fr] gap-8 pb-3 font-display text-[2.6rem] leading-none tracking-wide text-bone lg:grid">
          <span className="text-right">{t("Online course")}</span>
          <span />
          <span>{t("Event")}</span>
        </div>
        {compare.map((c) => (
          <div key={c.ask} className="grid gap-1.5 border-t border-veil/15 py-5 lg:grid-cols-[1fr_16rem_1fr] lg:items-center lg:gap-8">
            <h3 className="text-lg font-semibold leading-snug text-crimson-2 lg:order-2 lg:text-center">{t(c.ask)}</h3>
            <p className="text-base leading-relaxed text-mist lg:order-1 lg:text-right">
              <strong className="text-bone lg:sr-only">{t("Course")}: </strong>
              {t(c.course)}
            </p>
            <p className="text-base leading-relaxed text-mist lg:order-3">
              <strong className="text-bone lg:sr-only">{t("Event")}: </strong>
              {t(c.event)}
            </p>
          </div>
        ))}
        <p className="border-t border-veil/15 pt-6 text-base leading-[1.75] text-mist lg:mx-auto lg:max-w-3xl lg:text-lg">
          {t("For most owners it works well to learn the basics from a course first, and then come to an event with one clear question. You will follow the session better, and your question will be sharper. Somebody who has already put her business on a canvas gets far more from a workshop than somebody hearing the word for the first time.")}
          {" "}
          <Link href="/courses/which-course" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">
            {t("Find the course that suits you")}
          </Link>
          .
        </p>
      </motion.div>
    </section>
  );
}

const plan = [
  { head: "Choose one audience", text: "Business owners at a similar stage, or students of a similar year. A ₹5 crore manufacturer and someone who has not started yet need different sessions." },
  { head: "Pick a narrow topic", text: "“Business growth” is too wide. “Cash flow for shops with credit customers” gives people a reason to come and to stay till the end." },
  { head: "Keep the size right", text: "In a workshop everybody should be able to ask a question. Talks and forums can be much larger." },
  { head: "Check the hall yourself", text: "You need a projector, a microphone that does not crackle, tables to write on and power backup. These matter more than the decoration." },
  { head: "Tell us the language", text: "Marathi, English or a mix. Most sessions for business owners work best in Marathi." },
  { head: "Write an honest poster", text: "Please do not promise income. If the poster says lakhs, people arrive expecting lakhs, and the session starts badly." },
  { head: "Plan what happens afterwards", text: "Decide how people will stay in touch. It can be your own WhatsApp group or our free Growth community." },
];

/* 12. For hosts: seven notes set as running text in two columns, right after the invitation. */
export function EVHostNotes() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Notes for organisers")} className="pt-10 lg:pt-14">
      <div className="gutter">
        <h2 className="font-display text-[clamp(2.1rem,3.4vw,3.4rem)] leading-none tracking-wide text-bone">{t("Before You Send the Request")}</h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-mist">{t("For associations, colleges, co-working spaces and anyone who wants to bring a session to their town. These seven things usually decide whether the day goes well.")}</p>
        <div className="mt-7 gap-14 lg:columns-2">
          {plan.map((p) => (
            <p key={p.head} className="mb-5 break-inside-avoid text-base leading-[1.75] text-mist">
              <strong className="text-bone">{t(p.head)}.</strong> {t(p.text)}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
