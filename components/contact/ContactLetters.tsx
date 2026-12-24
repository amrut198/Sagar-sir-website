"use client";

import { motion } from "motion/react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { useRise } from "@/components/mentorship/MT";

const letters = [
  { subject: "Mentorship: question", from: "A shop owner in Sangli", body: ["I run an electrical goods shop in Sangli, for nine years now. Turnover is between ₹10 lakh and ₹1 crore, and there are three of us.", "Sales are steady, but contractors pay after two or three months. I want help with that first. Is the next batch right for me?"], why: "The team knows the business, the size and the one problem. They can tell you straight away if the batch fits." },
  { subject: "Institution: our college", from: "A professor in Satara", body: ["We are a commerce college in Satara. We would like a one-day workshop for about 150 final-year students in February, in Marathi.", "Most of them have never met a business owner. We have a hall, a projector and two mics."], why: "City, month, audience, language and format are all there, so the request can go to Sagar with the dates." },
  { subject: "Media: business podcast", from: "A podcast host in Pune", body: ["I host a weekly show on small businesses, and the link is below. I would like to talk to Sagar about selling in small towns.", "It is a recorded video interview of 45 minutes. We hope to publish it by the end of next month."], why: "The topic, the format and the deadline are clear, and the link lets the team see the show." },
];

/* Three made-up sample letters on airmail paper, each with a note under it about why it gets a quick answer. */
export function SampleLetters() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Sample messages you can copy")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Three samples to copy" title="Messages That Get a Quick Reply" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("We wrote these as examples. Change the details and send yours. Marathi is fine.")}</p>} />
      <ul className="gutter grid gap-9 lg:grid-cols-3 lg:gap-7">
        {letters.map((l, k) => (
          <motion.li key={l.subject} {...rise(k * 0.08, 40)} className={k === 1 ? "lg:mt-12" : ""}>
            <article className="p-2.5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)]" style={{ background: "repeating-linear-gradient(135deg, #e5132b 0 14px, #f4efe7 14px 28px, #07070a 28px 42px, #f4efe7 42px 56px)" }}>
              <div className="bg-paper p-6 text-[#0b0a0d]">
                <p className="border-b border-black/15 pb-3 text-lg font-bold leading-snug">{t(l.subject)}</p>
                {l.body.map((b) => (
                  <p key={b} className="mt-4 text-base leading-[1.7] text-black/85">{t(b)}</p>
                ))}
                <p className="mt-5 font-serif text-xl italic">{t(l.from)}</p>
              </div>
            </article>
            <p className="mt-4 text-base leading-[1.7] text-mist">{t(l.why)}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
