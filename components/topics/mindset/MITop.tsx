"use client";

import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { Screen } from "@/components/videos/Player";

/* 1. Hero: a real conversation on stage, shown uncovered across the full width. The title stands on its lower edge and the text runs below in two parts. */
export function MIHero() {
  const reduced = useReducedMotionPref();
  const { lang, t } = useLanguage();
  const rise = (delay: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });
  return (
    <section aria-labelledby="mi-title" className="relative">
      <motion.figure className="relative mt-20 h-[17rem] sm:h-[26rem] lg:h-[max(20rem,calc(100svh-21.5rem))]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, ease: EASE }}>
        <div className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_top,transparent_4%,black_48%)]">
          <Image src="/images/course-s1.webp" alt="Sagar Babar laughing in conversation on an MEDC stage" fill preload sizes="(max-width: 1024px) 137vw, 100vw" quality={90} className="object-cover object-[24%_30%] sm:object-[50%_24%]" />
        </div>
      </motion.figure>
      <div className="gutter relative -mt-10 sm:-mt-16">
        <motion.p {...rise(0.05)} lang={lang} className="flex items-center gap-3 text-base font-semibold text-bone">
          <span aria-hidden className="h-px w-8 shrink-0 bg-crimson-2" />
          {t("How does an owner think?")}
        </motion.p>
        <motion.h1 {...rise(0.12)} id="mi-title" className="mt-2 font-display text-[clamp(3.4rem,7.4vw,7rem)] leading-[0.88] tracking-wide text-bone">
          {t("Entrepreneur Mindset")} <span className="whitespace-nowrap font-serif text-[0.8em] normal-case italic tracking-normal text-crimson-2">{t("in Marathi")}</span>
        </motion.h1>
        <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start lg:gap-14">
          <motion.p {...rise(0.2)} className="max-w-2xl text-base leading-relaxed text-bone/85 sm:text-lg sm:leading-relaxed">
            {t("You have wanted to start for two years, and there is always a reason to wait. Or you did start, and now every decision in the business sits on your head. A motivational video helps for one evening. A habit you have written down will still be there on Monday.")}
          </motion.p>
          <motion.div {...rise(0.28)} className="flex flex-wrap gap-3 lg:justify-end">
            <a href="#fear" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep">
              {t("WRITE DOWN MY FEARS")} <ArrowDown className="size-4" aria-hidden />
            </a>
            <Link href="/growth" className="inline-flex min-h-12 items-center rounded-full border border-veil/25 px-7 text-sm font-bold tracking-[0.12em] text-bone transition hover:border-bone">
              {t("JOIN FREE")}
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const habits = [
  { when: "Every Monday", much: "10 minutes", k: "Look at your numbers", v: "Fear grows when you do not know where you stand. Sit with last week’s sales and the cash in the bank before the shop gets busy. Even a bad number is easier to live with than a guess, because you can do something about it." },
  { when: "Before you decide", much: "1 line", k: "Write the decision first", v: "What are you deciding, why, and what do you expect to happen? Come back to the line after a month. When you have ten of them, you will see where your judgement is good and where it often goes wrong." },
  { when: "Once a week", much: "1 hour", k: "Protect one hour", v: "No customers and no questions from staff. Use it to plan, learn or look back at the week. Most owners give this hour away first, and then wonder why every month feels the same." },
];

/* 2. Three habits: wide ruled rows. The time each one takes is the large figure, the habit and the reason stand beside it. */
export function MIHabits() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Three habits to build first")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Start with these" title="Three Habits, Under Two Hours a Week" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Mindset sounds like something you are born with. In a business it comes down to three things anybody can practise: deciding with numbers when you are afraid, learning from a setback, and keeping your time for the work only you can do.")}</p>} />
      <ol className="gutter">
        {habits.map((h) => (
          <motion.li key={h.k} {...rise(0, 30)} className="grid gap-x-12 gap-y-3 border-t border-veil/15 py-8 last:border-b lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:py-10">
            <p>
              <span className="block text-base text-mist">{t(h.when)}</span>
              <span className="mt-1 block font-display text-[clamp(3rem,5vw,4.6rem)] leading-[0.9] tracking-wide text-crimson-2">{t(h.much)}</span>
            </p>
            <div>
              <h3 className="font-display text-[clamp(2.2rem,3.4vw,3.2rem)] leading-[0.95] tracking-wide text-bone">{t(h.k)}</h3>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-mist">{t(h.v)}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

const fears = [
  { f: "I will lose my savings.", d: "Decide the most you can afford to lose, and do not cross it.", l: "See how it is worked out", h: "#limit" },
  { f: "My family will have no income.", d: "Start on the side while you have a salary, or keep six months of household expenses aside.", l: "Plan the switch", h: "#job" },
  { f: "People will laugh if it fails.", d: "Start small and quietly. Tell people after your first few customers have paid." },
  { f: "I do not know enough about business.", d: "Learn the basics before you spend big money. Most people do it in the opposite order." },
  { f: "I will not get customers.", d: "Take advance orders or run a paid trial before you invest in a shop or a machine." },
];

/* 3. Fear: he stands on the left, and five fears are answered in a plain two-column table beside him. */
export function MIFear() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Turn fear into a list of risks")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Ten minutes and a sheet of paper" title="“I Am Scared to Start”" />
      <div className="gutter grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
        <motion.div {...rise(0, 30)} className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[16/9] lg:sticky lg:top-28 lg:aspect-[4/5] lg:self-start">
          <Image src="/images/course-sales-marketing.webp" alt="Sagar Babar standing in a garden" fill sizes="(max-width: 1024px) 96vw, 40vw" quality={90} className="object-cover object-[52%_16%]" />
        </motion.div>
        <div>
          <motion.p {...rise()} className="max-w-2xl text-base leading-relaxed text-mist">
            {t("That sentence is a feeling, and it is hard to do anything with a feeling. So write down what exactly you are afraid of. For most people it is some version of these five. Then, next to each one, write one thing that would make it smaller.")}
          </motion.p>
          <motion.table {...rise(0, 30)} className="mt-7 w-full text-left">
            <thead className="max-sm:sr-only">
              <tr className="border-b border-veil/30 text-sm text-mist">
                <th scope="col" className="w-[44%] pb-3 pr-6 font-medium">{t("What you are afraid of")}</th>
                <th scope="col" className="pb-3 font-medium">{t("What makes it smaller")}</th>
              </tr>
            </thead>
            <tbody>
              {fears.map((r) => (
                <tr key={r.f} className="border-b border-veil/15 align-top max-sm:block max-sm:py-5">
                  <th scope="row" className="font-serif text-[1.65rem] font-normal italic leading-[1.15] text-bone max-sm:block sm:py-6 sm:pr-6 lg:text-[1.9rem]">{t(r.f)}</th>
                  <td className="text-base leading-relaxed text-bone/90 max-sm:mt-2 max-sm:block sm:py-6">
                    {t(r.d)}
                    {r.h && (
                      <a href={r.h} className="mt-1 flex min-h-11 w-fit items-center font-semibold text-crimson-2 underline decoration-crimson-2/40 underline-offset-4 hover:decoration-crimson-2">{t(r.l ?? "")}</a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </motion.table>
          <motion.p {...rise()} className="mt-7 max-w-2xl text-base leading-relaxed text-mist">
            {t("The fear will still be there. Now it has a list of jobs attached to it. People like to say that entrepreneurs take risks. If you watch the careful ones, most of their effort goes into making the risk smaller before they step in.")}
          </motion.p>
        </div>
      </div>
    </section>
  );
}

/* 4. The loss limit: he sits by the window on the right half of one wide photo; the sum of a Thane household is worked out on its dark side. */
export function MILimit() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const row = "flex items-baseline justify-between gap-6 border-b border-white/20 py-4";
  return (
    <section aria-label={t("The money you can afford to lose")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="An example from Thane" title="Decide What You Can Afford to Lose" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Most people ask how much they can make. Try the other question first: how much can I lose and still be fine? Careful people often start the same month they answer it.")}</p>} />
      <motion.div {...rise(0, 40)} className="relative isolate overflow-hidden bg-[#07070a] text-paper">
        <div className="relative h-72 sm:h-[26rem] lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:h-auto lg:w-[68%]">
          <Image src="/images/sagar-lounge.webp" alt="Sagar Babar sitting by a window" fill sizes="(max-width: 1024px) 96vw, 80vw" quality={90} className="object-cover object-[25%_30%] lg:object-[0%_40%]" />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] to-transparent to-40% lg:bg-[linear-gradient(to_right,#07070a,transparent_34%)]" />
        </div>
        <div className="gutter pb-12 pt-2 lg:w-[46%] lg:py-20 lg:pr-0">
          <p className="max-w-xl text-lg font-semibold leading-relaxed">{t("He has a job, ₹6 lakh in savings and a home that runs on ₹35,000 a month.")}</p>
          <dl className="mt-5 max-w-xl">
            <div className={row}>
              <dt className="text-base">{t("Savings")}</dt>
              <dd className="font-display text-[2.6rem] leading-none tracking-wide">₹6,00,000</dd>
            </div>
            <div className={row}>
              <dt className="text-base leading-snug">{t("Six months of home expenses.")}<span className="block text-paper/75">{t("The family agrees nobody touches this.")}</span></dt>
              <dd className="whitespace-nowrap font-display text-[2.6rem] leading-none tracking-wide">− ₹2,10,000</dd>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 pt-5">
              <dt className="text-lg font-semibold">{t("His limit")}</dt>
              <dd className="font-display text-[clamp(3.4rem,5.4vw,4.6rem)] leading-none tracking-wide text-[#ff3d5a]">₹3,90,000</dd>
            </div>
          </dl>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/90">{t("He plans a first version of the business that fits inside ₹3.9 lakh, and tests if people will buy. More money goes in only after customers are paying. If it fails, the family is hurt, but they are not broken. He also knows when to stop, because he chose the number on a calm day.")}</p>
        </div>
      </motion.div>
    </section>
  );
}

const steps = [
  { k: "Start on the side", v: "Use evenings, weekends and leave days, if the terms of your employment allow it. Read them first." },
  { k: "Write the rule early", v: "Decide what the business must earn, and for how long, before you begin. Later you will be tempted to bend it." },
  { k: "Build the buffer", v: "Save your household expenses while a salary is still coming in. It is much harder to do afterwards." },
  { k: "Tell your family the rule", v: "Then the day you resign is a day everybody was expecting, including the people who worry about you." },
];

/* 5. Leaving a job: a founder's real story on video first, then the rule in one sentence and four steps on a ruled line. */
export function MIJob() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Leaving a job for business")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="From job to business" title="He Waited Thirteen Years" />
      <div className="gutter">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-14">
          <motion.div {...rise(0, 40)}>
            <Screen slot="mi-job" video={{ id: "WWqDrADNlZE", title: "Vinod Jadhav left a 13-year job to build a company", len: "1:04:12" }} sizes="(max-width: 1024px) 100vw, 58vw" />
          </motion.div>
          <motion.div {...rise(0.1)}>
            <p className="text-base leading-relaxed text-mist">{t("Vinod Jadhav spent thirteen years in a job before he started his own company. Many videos tell you to resign and jump. With parents, children, EMIs and relatives who will ask questions, that is poor advice for most Marathi families. Set a rule before you start, such as this one:")}</p>
            <p className="mt-5 font-serif text-[clamp(1.6rem,2.7vw,2.4rem)] italic leading-[1.2] text-bone">{t("“I will leave when the business has earned my essential household cost for six months in a row.”")}</p>
          </motion.div>
        </div>
        <ol className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.li key={s.k} {...rise(i * 0.07, 20)} className="border-t border-veil/30 py-6">
              <h3 className="text-lg font-semibold leading-snug text-bone">{i + 1}. {t(s.k)}</h3>
              <p className="mt-2 text-base leading-relaxed text-mist">{t(s.v)}</p>
            </motion.li>
          ))}
        </ol>
        <motion.p {...rise()} className="mt-6 max-w-4xl text-base leading-relaxed text-mist">
          <span className="font-semibold text-bone">{t("Here is how it looks with numbers.")}</span> {t("A person needs ₹40,000 a month at home. The side business crosses ₹40,000 in profit, after all costs, for six months one after another. By then six months of expenses are also in the bank. When this person resigns, there is very little left to gamble on.")}
        </motion.p>
      </div>
    </section>
  );
}
