"use client";

import { useLanguage } from "@/app/i18n";
import Image from "next/image";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";

const help = [
  { head: "He shows you where the problem began", text: "Most owners say that sales are low. When you look closely, the cause is often the price, or poor follow-up, or one customer who takes 60 days to pay." },
  { head: "He gives you something to fix it with", text: "It may be a daily sales report, a cash sheet or a checklist for hiring. You should be able to use it on Monday morning." },
  { head: "He checks whether you did it", text: "Knowing what to do is easy. Doing it every week is hard when the shop is busy and two people are on leave." },
];

/* 9. What a coach does: Sagar at his desk as a wide banner, with the three jobs written on a strip that hangs below it. */
export function COJob() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("What a business coach does")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="In plain words" title="What Does a Business Coach Do?" />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative h-72 overflow-hidden rounded-2xl ring-1 ring-white/10 sm:h-96 lg:h-[27rem]">
          <Image src="/images/course-s4.webp" alt="Sagar Babar in a yellow T-shirt at his desk in the evening" fill sizes="(max-width: 1024px) 137vw, 96vw" quality={90} className="object-cover object-[62%_35%]" />
        </div>
        <div className="mt-6 grid gap-7 lg:ml-[33%] lg:mt-8 lg:grid-cols-3 lg:gap-10">
          {help.map((h) => (
            <div key={h.head}>
              <h3 className="text-lg font-semibold leading-snug text-bone">{t(h.head)}</h3>
              <p className="mt-2 text-base leading-[1.7] text-mist">{t(h.text)}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 border-t border-veil/15 pt-6 text-base leading-[1.75] text-mist lg:ml-[33%]">{t("The business stays yours to run. A coach should never promise you a fixed income, push you into a loan you do not need, or make you depend on him for ever. When the work goes well, your business runs on its own systems and you need him less.")}</p>
        <p className="mt-4 text-base leading-[1.75] text-mist lg:ml-[33%]">{t("There are things coaching cannot change. It cannot create demand for a product nobody wants, although it can help you find that out sooner. It cannot bring people back to a market road that has gone quiet. Some changes show in a month and others take a year, so be careful with anyone who gives you a date.")}</p>
      </motion.div>
    </section>
  );
}

/* 10. Why Marathi: a letter-like column of text beside a tall portrait, the photo starting above the heading. */
export function COMarathi() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Why learn business in Marathi")} className="pt-16 lg:pt-28">
      <div className="gutter grid gap-7 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
        <motion.div {...rise()} className="lg:py-10">
          <h2 className="max-w-[14ch] font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide text-bone">{t("Why Learn Business in Marathi?")}</h2>
          <div className="mt-6 max-w-2xl space-y-4 text-base leading-[1.8] text-mist lg:text-lg">
            <p>{t("Many business programmes in India are taught in English, with examples from large companies. If you run a shop, a workshop or a service business and think in Marathi, you lose two things there. You miss part of the meaning, and you lose the confidence to try it.")}</p>
            <p>{t("When you learn in the language you think in, you understand faster and act sooner. The examples also look like your own work: a kirana counter, a tiffin kitchen, a fabrication shed, or a farm business in Buldhana.")}</p>
            <p>{t("Words like cash flow, break-even and GST stay in English, because that is how everybody says them. Everything around them is explained in simple Marathi.")}</p>
          </div>
        </motion.div>
        <motion.div {...rise(0.1, 40)} className="relative h-[26rem] overflow-hidden rounded-2xl ring-1 ring-white/10 max-lg:order-first lg:-mt-10 lg:h-auto">
          <Image src="/images/course-sales-marketing.webp" alt="Portrait of Sagar Babar outdoors" fill sizes="(max-width: 1024px) 96vw, 50vw" quality={90} className="object-cover object-[50%_20%]" />
        </motion.div>
      </div>
    </section>
  );
}

const signs = [
  "You can say last month’s sales, the money received and the money owed to you without opening a file.",
  "A few regular jobs now get done without you.",
  "You have changed at least one price, credit rule or process, and you checked what happened afterwards.",
  "Your team meets on a fixed day, even in a busy week.",
  "You spend some time every week planning, and less of it putting out fires.",
];

const start = [
  ["I have an idea, but I have not started.", "Business 1.0, or Business Canvas"],
  ["I run a small shop or service, and sales are the problem.", "Sales & Marketing"],
  ["I want to learn everything, and I can do it on my own.", "Ultimate Business Bundle"],
  ["My business has turnover and a team, and I am stuck at one level.", "The 6-month mentorship"],
  ["I do not want to pay anything yet.", "The free Growth community"],
];

/* 11. Where to start, and how to tell it is working: a questions-to-answers list that leads into a crimson checklist. */
export function COStart() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Where to start and how to know it works")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Which one is you?" title="Where Should You Start?" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("Read these as an owner would say them, and go with the one closest to your own situation. You can always move to the next step later.")}</p>} />
      <div className="gutter">
        <dl>
          {start.map(([say, go]) => (
            <motion.div key={say} {...rise(0, 16)} className="grid gap-1 border-t border-veil/15 py-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-baseline lg:gap-10">
              <dt className="font-serif text-[clamp(1.35rem,1.9vw,1.8rem)] italic leading-snug text-bone">“{t(say)}”</dt>
              <dd className="text-lg font-semibold text-crimson-2">{t(go)}</dd>
            </motion.div>
          ))}
        </dl>
        <motion.div {...rise(0, 40)} className="mt-10 overflow-hidden rounded-2xl bg-crimson text-white lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
          <div className="p-6 sm:p-9 lg:p-12">
            <h3 className="font-display text-[clamp(2.2rem,3.6vw,3.6rem)] leading-[0.92] tracking-wide">{t("Is the Coaching Working?")}</h3>
            <p className="mt-3 text-base leading-[1.7]">{t("Give it three or four months. By then you should see some of these. If nothing has changed, talk about it openly with your coach. It may be the method, the fit, or how much of it you have applied.")}</p>
          </div>
          <ul className="space-y-3.5 bg-blaze-deep p-6 text-base font-semibold leading-relaxed sm:p-9 lg:p-12 lg:text-lg">
            {signs.map((s) => (
              <li key={s} className="flex gap-3">
                <span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-white" /> {t(s)}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
