"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { useRise } from "@/components/mentorship/MT";

const counts = [
  { head: "Many people ask, few people buy", text: "Something goes wrong between the enquiry and the payment. Perhaps nobody called back, or the price came before the reason for it. Start with the sales funnel and the objection topics in the Sales module." },
  { head: "Few people ask, but most of them buy", text: "Your product and your way of selling are fine. Not enough people know about you. Start with the Marketing module, beginning with local market research and your Google profile." },
  { head: "Sales are good and there is still no cash", text: "Selling more will not solve this one. Look at credit, stock and expenses first. Business 1.0 covers them, so that is the better course to begin with." },
];

/* 9. Count last week: a crowd photo cut into the shape of a funnel, with one reading written level with each part of it. */
export function SMCount() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Is sales really your problem")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Five minutes, before you pay" title="Is Sales Really Your Problem?" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("Count last week’s enquiries and last week’s paying customers. Write the two numbers next to each other.")}</p>} />
      <div className="gutter grid gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-14">
        <motion.div {...rise(0, 40)} className="relative h-72 [clip-path:polygon(0_0,100%_0,62%_66%,62%_100%,38%_100%,38%_66%)] sm:h-96 lg:h-[36rem]">
          <Image src="/images/gallery/conclave-02.webp" alt="A full hall of people at an event" fill sizes="(max-width: 1024px) 108vw, 75vw" quality={90} className="object-cover object-[60%_60%]" />
        </motion.div>
        <ol className="grid content-between gap-7">
          {counts.map((c, k) => (
            <motion.li key={c.head} {...rise(k * 0.08)} className="border-t border-veil/20 pt-4">
              <h3 className="text-xl font-semibold leading-snug text-bone lg:text-2xl">{t(c.head)}</h3>
              <p className="mt-2 text-base leading-[1.75] text-mist">{t(c.text)}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const fits = [
  ["You already have customers.", "People ask, some of them buy, and you want more of them to say yes. If you are still choosing an idea, Business 1.0 is the better first step."],
  ["You want marketing on a small budget.", "You will use Google, Instagram and WhatsApp in simple ways, along with referrals and local tie-ups that cost very little."],
  ["You can give it a few minutes a day.", "Most of the improvement comes from small jobs, such as replying on time and filling in one line of the report before you close the shop."],
];

/* 10. Who it suits: Sagar outdoors on the right, running off the edge of the screen, and three signs that the course fits on the left. */
export function SMFits() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Who this course is for")} className="pt-16 lg:pt-24">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
        <motion.div {...rise()} className="gutter lg:pr-0">
          <h2 className="font-display text-[clamp(2.4rem,5vw,5rem)] leading-[0.9] tracking-wide text-bone">{t("This Course Is for You If")}</h2>
          <dl className="mt-6 space-y-6">
            {fits.map(([k, v]) => (
              <div key={k}>
                <dt className="font-serif text-[clamp(1.6rem,2.2vw,2.1rem)] italic leading-tight text-crimson-2">{t(k)}</dt>
                <dd className="mt-2 max-w-2xl text-base leading-[1.75] text-mist lg:text-lg">{t(v)}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
        <motion.div {...rise(0.1, 40)} className="relative h-96 overflow-hidden max-lg:order-first sm:h-[32rem] lg:h-[40rem] lg:rounded-l-2xl">
          <Image src="/images/course-sales-marketing.webp" alt="Sagar Babar outdoors in a light blue blazer" fill sizes="(max-width: 1024px) 96vw, 60vw" quality={90} className="object-cover object-[50%_20%]" />
        </motion.div>
      </div>
    </section>
  );
}
