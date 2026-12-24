"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import Image from "next/image";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";

const weeks = [
  { when: "First week", text: "Watch the lessons on the idea and the niche. Then write down exactly who buys from you. “Everybody in the area” is too wide. “Working couples in our society who need dinner on weekdays” is something you can plan for." },
  { when: "Second week", text: "Fill in the one-page canvas. Take one tiffin, one blouse or one cake and work out what it really costs you, with the gas, the packing and your own hours included. Take your time over this one, because everything after it depends on that number." },
  { when: "Third week", text: "Set your price from that cost, whatever your neighbour charges. Start the cash sheet and write in it every day, even if there was only one order." },
  { when: "Fourth week", text: "Go through the lessons on marketing and sales. Make a WhatsApp list of everyone who has ordered from you before, and send them one proper offer." },
];

/* 10. The first month: three photos of work in progress stacked down one side, four weeks of notes down the other. */
export function WOFirstMonth() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Your first month with Business 1.0")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="With Business 1.0" title="Your First Month, Week by Week" />
      <div className="gutter grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <div className="grid grid-cols-3 gap-2 lg:grid-cols-1 lg:gap-3">
          {[["sewing", "50% 50%"], ["spice-box", "50% 45%"], ["cake", "50% 50%"]].map(([img, pos]) => (
            <motion.div key={img} {...rise(0, 30)} className="relative h-36 overflow-hidden rounded-xl ring-1 ring-white/10 sm:h-52 lg:h-auto lg:min-h-[11.5rem]">
              <Image src={`/images/women/${img}.webp`} alt={photoAlt(`/images/women/${img}.webp`)} fill sizes="(max-width: 1024px) 50vw, 40vw" quality={90} style={{ objectPosition: pos }} className="object-cover" />
            </motion.div>
          ))}
        </div>
        <div>
          {weeks.map((w) => (
            <motion.div key={w.when} {...rise(0, 20)} className="border-b border-veil/15 pb-6 pt-6 first:pt-0">
              <h3 className="font-serif text-[clamp(1.6rem,2.2vw,2.1rem)] italic leading-none text-crimson-2">{t(w.when)}</h3>
              <p className="mt-3 text-base leading-[1.75] text-mist lg:text-lg lg:leading-[1.7]">{t(w.text)}</p>
            </motion.div>
          ))}
          <p className="mt-6 text-base leading-[1.75] text-bone lg:text-lg">{t("At the end of the month you will know your cost, your price and your profit on one order. Many home businesses run for years without knowing these three numbers.")}</p>
        </div>
      </div>
    </section>
  );
}

const agree = [
  ["Who does what", "One person buys the material, some make the product, someone sells it and one keeps the accounts. Write the names down."],
  ["How profit is shared", "Decide this before the first sale. Also decide what happens when a member does less work that month."],
  ["Where the money stays", "Open a separate bank account for the group. Keep written records that every member can see at any time."],
  ["What if someone leaves", "People move away or stop for family reasons. Agree now on what they take with them, so that nobody has to argue later."],
];

/* 11. Bachat gat: the title runs over the edge of a tall photo, with four agreements written beside it. */
export function WOGroup() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Running a bachat gat business")} className="pt-16 lg:pt-28">
      <div className="gutter relative lg:min-h-[44rem]">
        <motion.div {...rise(0, 40)} className="relative h-80 overflow-hidden rounded-2xl ring-1 ring-white/10 sm:h-[30rem] lg:absolute lg:right-[var(--gutter)] lg:top-0 lg:h-full lg:w-[38%]">
          <Image src="/images/women/mehndi.webp" alt="Two hands with mehndi, held open together" fill sizes="(max-width: 1024px) 96vw, 45vw" quality={90} className="object-cover object-[50%_45%]" />
        </motion.div>
        <div className="relative mt-7 lg:mt-0 lg:w-[72%] lg:pt-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson-2">{t("For self-help groups")}</p>
          <h2 className="mt-2 font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide text-bone lg:[text-shadow:0_2px_30px_var(--ink)]">{t("Running a Business With Your Bachat Gat")}</h2>
        </div>
        <div className="relative mt-5 lg:w-[56%]">
          <p className="max-w-2xl text-base leading-[1.75] text-mist lg:text-lg">{t("A group can share the investment and the work, and it can apply for group loans. Groups also break up, mostly over money and over who did how much. Agree on these four things before you make the first packet of masala.")}</p>
          <dl className="mt-6 grid gap-6 sm:grid-cols-2 sm:gap-x-10">
            {agree.map(([k, v]) => (
              <div key={k} className="border-t-2 border-crimson-2 pt-3">
                <dt className="text-lg font-semibold leading-snug text-bone">{t(k)}</dt>
                <dd className="mt-1.5 text-base leading-[1.7] text-mist">{t(v)}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-7 max-w-2xl text-base leading-[1.75] text-mist">{t("Choose something that people nearby buy all year and that is simple to make: masala, papad, pickle, snacks, cloth bags or agarbatti. Seasonal items can come later.")}</p>
        </div>
      </div>
    </section>
  );
}

const forgotten = [
  ["Food", "Gas, oil, packing and the order that got spoilt. Add the time you spend buying vegetables, because nobody else is doing it for free."],
  ["Stitching", "Thread, buttons, electricity and the second fitting. A blouse that comes back twice for changes takes the time of two blouses."],
  ["Beauty and mehndi", "Travel to the customer’s house and the waiting time once you reach. A one-hour job can easily take three hours of your day."],
  ["Classes at home", "Preparation, printouts and calls from parents in the evening. Count these hours along with the hours you teach."],
];

/* 12. Forgotten costs: a tall photo and a low one overlap on the left, four kinds of work are listed on the right. */
export function WOForgotten() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Costs that home businesses forget")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Before you fix a price" title="The Costs Most People Forget" />
      <div className="gutter grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
        <motion.div {...rise(0, 40)} className="relative h-[22rem] sm:h-[30rem] lg:h-[36rem]">
          <div className="absolute inset-y-0 left-0 w-[68%] overflow-hidden rounded-2xl ring-1 ring-white/10">
            <Image src="/images/women/hands.webp" alt="Hands with mehndi against a red saree" fill sizes="(max-width: 1024px) 80vw, 40vw" quality={90} className="object-cover" />
          </div>
          <div className="absolute bottom-6 right-0 h-[44%] w-[56%] overflow-hidden rounded-2xl border-4 border-ink">
            <Image src="/images/women/tiffin.webp" alt="A steel tiffin plate with roti, sabzi and dal" fill sizes="(max-width: 1024px) 80vw, 35vw" quality={90} className="object-cover" />
          </div>
        </motion.div>
        <motion.div {...rise(0.1)} className="self-center">
          <dl className="space-y-6">
            {forgotten.map(([k, v]) => (
              <div key={k}>
                <dt className="font-display text-[clamp(1.8rem,2.4vw,2.4rem)] leading-none tracking-wide text-bone">{t(k)}</dt>
                <dd className="mt-2 text-base leading-[1.7] text-mist lg:text-lg">{t(v)}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-7 border-t border-veil/20 pt-5 text-base leading-[1.75] text-bone lg:text-lg">{t("Ask yourself what you would pay another woman to do the same work for you. Put that amount in your cost. If your own work comes to only ₹20 or ₹30 an hour after that, the price has to change.")}</p>
        </motion.div>
      </div>
    </section>
  );
}
