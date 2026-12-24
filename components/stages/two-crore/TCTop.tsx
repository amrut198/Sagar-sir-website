"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { ember } from "@/components/home/sections/data";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import StageRow from "@/components/stages/StageRow";

/* 1. Hero: the fourth page of the stage family. A large crimson 4 stands on the far left, he is in front of it, and the text is on the right. */
export function TCHero() {
  const reduced = useReducedMotionPref();
  const { lang, t } = useLanguage();
  const rise = (delay: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });
  return (
    <section aria-labelledby="tc-title" className="relative isolate overflow-hidden lg:flex lg:min-h-[100svh] lg:flex-col">
      <div className="relative mt-20 h-[21rem] overflow-hidden sm:h-[30rem] lg:absolute lg:bottom-[5.6rem] lg:left-0 lg:top-20 lg:-z-10 lg:mt-0 lg:h-auto lg:w-[57%]">
        <motion.span aria-hidden className="absolute bottom-[-0.09em] left-[2%] select-none font-display leading-[0.8] text-crimson [font-size:26rem] sm:left-[12%] sm:[font-size:38rem] lg:left-[3%] lg:[font-size:min(50rem,98svh)]" initial={{ y: reduced ? 0 : "30%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.1, ease: EASE }}>
          4
        </motion.span>
        <motion.div className="absolute inset-y-0 left-[26%] right-0 pt-4 lg:left-[24%] lg:pt-6" initial={{ y: reduced ? 0 : 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.1, delay: 0.15, ease: EASE }}>
          <div className="relative size-full">
            <Image src="/images/sagar-blazer.webp" alt="Sagar Babar in a navy blazer and white shirt" fill preload sizes="(max-width: 1024px) 90vw, 50vw" quality={90} className="object-contain object-bottom" />
          </div>
        </motion.div>
      </div>

      <div className="gutter pt-8 lg:flex lg:flex-1 lg:items-center lg:justify-end lg:pb-8 lg:pt-28">
        <div className="lg:w-[41%] lg:max-w-[35rem]">
          <motion.p {...rise(0)} lang={lang} className="flex items-center gap-3 text-base font-semibold text-crimson-2">
            <span aria-hidden className="h-px w-8 shrink-0 bg-crimson-2" />
            {t("Business stages, 4 of 6")}
          </motion.p>
          <motion.h1 {...rise(0.08)} id="tc-title" className="mt-4 font-display text-[clamp(3.4rem,6.4vw,6.4rem)] leading-[0.88] tracking-wide text-bone">
            {t("₹1 to ₹2 Crore")} <span className="block font-serif text-[0.62em] normal-case italic leading-[1.02] tracking-normal text-crimson-2">{t("turnover is up, where is the profit?")}</span>
          </motion.h1>
          <motion.p {...rise(0.16)} className="mt-5 text-base leading-relaxed text-bone/85">
            {t("The yearly figure looks good, and relatives are impressed. Ten or more people work for you. Still, on the day of salaries, you check the bank balance twice.")}
          </motion.p>
          <motion.div {...rise(0.24)} className="mt-6 flex flex-wrap gap-3">
            <a href="#best-customer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep">
              {t("OPEN THE BOOKS")} <ArrowDown className="size-4" aria-hidden />
            </a>
            <a href="#this-quarter" className="inline-flex min-h-12 items-center rounded-full border border-veil/25 bg-ink/50 px-7 text-sm font-bold tracking-[0.12em] text-bone transition hover:border-bone">
              {t("WHAT TO FIX FIRST")}
            </a>
          </motion.div>
        </div>
      </div>

      <StageRow current={4} />
    </section>
  );
}

const years = [
  { k: "Sales", a: "₹1.10 crore", b: "₹1.50 crore" },
  { k: "Margin after buying the goods", a: "24%", b: "18%" },
  { k: "Gross profit", a: "₹26.4 lakh", b: "₹27 lakh" },
  { k: "Salaries, rent, transport and interest", a: "₹20 lakh", b: "₹24 lakh" },
];

/* 2. Two years: last year and this year as two joined ledgers, with his portrait completing the panel. The last line of each is the large figure. */
export function TCYears() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const col = (title: string, key: "a" | "b", total: string, hot: boolean) => (
    <div className={`flex flex-col p-6 sm:p-8 ${hot ? "bg-crimson text-white" : "bg-ink-2"}`}>
      <h3 className={`font-serif text-2xl italic ${hot ? "" : "text-bone"}`}>{t(title)}</h3>
      <dl className="mt-4 flex flex-1 flex-col">
        {years.map((y) => (
          <div key={y.k} className={`flex items-baseline justify-between gap-4 border-t py-3 ${hot ? "border-white/35" : "border-veil/15"}`}>
            <dt className={`text-base leading-snug ${hot ? "" : "text-mist"}`}>{t(y.k)}</dt>
            <dd className={`whitespace-nowrap text-lg font-semibold ${hot ? "" : "text-bone"}`}>{t(y[key])}</dd>
          </div>
        ))}
        <div className={`mt-auto border-t-2 pt-4 ${hot ? "border-white" : "border-bone"}`}>
          <dt className={`text-base font-semibold ${hot ? "" : "text-bone"}`}>{t("Left for the owner")}</dt>
          <dd className={`mt-1 font-display text-[clamp(3rem,4.6vw,4.6rem)] leading-none tracking-wide ${hot ? "" : "text-bone"}`}>{t(total)}</dd>
        </div>
      </dl>
    </div>
  );
  return (
    <section aria-label={t("Two years of one business")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="A distributor, an example" title="₹40 Lakh More Sales, Half the Profit" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("He supplies shops and contractors. This year he sold more than ever, hired three people and bought a second tempo. Then he put two years side by side.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="grid overflow-hidden rounded-2xl ring-1 ring-veil/10 md:grid-cols-2 lg:grid-cols-[1.15fr_1.15fr_1fr]">
          {col("Last year", "a", "₹6.4 lakh", false)}
          {col("This year", "b", "₹3 lakh", true)}
          <div className="relative min-h-[18rem] md:col-span-2 lg:col-span-1">
            <Image src="/images/course-business-1.webp" alt="Sagar Babar in a blue suit beside a tall window" fill sizes="(max-width: 1024px) 96vw, 40vw" quality={90} className="object-cover object-[46%_22%]" />
          </div>
        </div>
      </motion.div>
      <motion.p {...rise()} className="gutter mt-6 text-base leading-relaxed text-mist"><span className="block max-w-3xl"><span className="font-semibold text-bone">{t("Nobody stole anything.")}</span> {t("A small discount here, sixty more days of credit there, one more salary every few months. Each decision made sense on its day. Chasing still more sales will not repair it, because every new sale carries the same thin margin.")}</span></motion.p>
    </section>
  );
}

const groups = [
  { k: "One big client", s: "₹45 lakh", m: "11%", p: "₹4.9 lakh", d: "90 days", o: "₹11.1 lakh", hot: true },
  { k: "Twelve regular shops", s: "₹60 lakh", m: "22%", p: "₹13.2 lakh", d: "30 days", o: "₹4.9 lakh" },
  { k: "Contractors", s: "₹25 lakh", m: "18%", p: "₹4.5 lakh", d: "60 days", o: "₹4.1 lakh" },
  { k: "Counter sales", s: "₹20 lakh", m: "22%", p: "₹4.4 lakh", d: "Same day", o: "Nothing" },
];

/* 3. The customers: the comparison table of the courses page. Four groups, with the biggest one lit. On phones each group becomes a short block. */
export function TCCustomers() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const head = "px-3 pb-3 text-right align-bottom text-sm font-medium leading-snug text-mist lg:px-6";
  return (
    <section aria-label={t("Which customers make the money")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="The same ₹1.5 crore, cut by customer" title="Who Is Your Best Customer?" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Everybody in the office knew the answer. It was the big client: 30 percent of all sales, and an order every Monday. Then the accountant added three more columns.")}</p>} />
      <motion.div {...rise(0, 30)} className="gutter">
        <table className="hidden w-full border-separate border-spacing-0 md:table">
          <caption className="sr-only">{t("Sales, margin and money owed by customer group for an example distributor")}</caption>
          <thead>
            <tr>
              <th scope="col" className="pb-3 pr-4 text-left align-bottom text-sm font-medium text-mist">{t("Customer group")}</th>
              <th scope="col" className={head}>{t("Sales in a year")}</th>
              <th scope="col" className={head}>{t("Margin")}</th>
              <th scope="col" className={head}>{t("Gross profit")}</th>
              <th scope="col" className={head}>{t("They pay after")}</th>
              <th scope="col" className={head}>{t("Money they always hold")}</th>
            </tr>
          </thead>
          <tbody>
            {groups.map((g) => {
              const c = `border-t border-veil/15 px-3 py-5 text-right font-display text-[1.7rem] leading-none tracking-wide lg:px-6 lg:text-[2.1rem] ${g.hot ? "bg-crimson-2/[0.09] text-crimson-2" : "text-bone"}`;
              return (
                <tr key={g.k}>
                  <th scope="row" className={`border-t border-veil/15 py-5 pr-4 text-left text-lg font-semibold leading-snug ${g.hot ? "rounded-l-xl bg-crimson-2/[0.09] pl-4 text-crimson-2 lg:pl-6" : "text-bone"}`}>{t(g.k)}</th>
                  <td className={c}>{t(g.s)}</td>
                  <td className={c}>{g.m}</td>
                  <td className={c}>{t(g.p)}</td>
                  <td className={c}>{t(g.d)}</td>
                  <td className={`${c} ${g.hot ? "rounded-r-xl" : ""}`}>{t(g.o)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <ul className="md:hidden">
          {groups.map((g) => (
            <li key={g.k} className={`border-t border-veil/15 py-5 ${g.hot ? "-mx-3 rounded-xl border-transparent bg-crimson-2/[0.09] px-3" : ""}`}>
              <h3 className={`text-lg font-semibold ${g.hot ? "text-crimson-2" : "text-bone"}`}>{t(g.k)}</h3>
              <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-3">
                {[["Sales in a year", g.s], ["Gross profit", `${t(g.p)}, ${g.m}`], ["They pay after", g.d], ["Money they always hold", g.o]].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-sm text-mist">{t(k)}</dt>
                    <dd className={`font-display text-[1.5rem] leading-tight tracking-wide ${g.hot ? "text-crimson-2" : "text-bone"}`}>{t(v)}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-x-12 gap-y-5 lg:grid-cols-2">
          <p className="text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("The twelve shops keep this business alive.")}</span> {t("They bring almost half of the gross profit and pay in a month. Nobody had visited them since Diwali, because the big client needed something every week.")}</p>
          <p className="text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("The big client is also his biggest borrower.")}</span> {t("At any time they hold about ₹11 lakh of his money, at the lowest price he gives to anybody. He pays interest at the bank to be able to supply them.")}</p>
        </div>
      </motion.div>
    </section>
  );
}

const cut = [
  { v: "₹250", k: "before the discount", t: "The shop sells for ₹1,000 something that costs ₹750.", c: "text-paper" },
  { v: "₹150", k: "after 10% off", t: "The customer pays ₹900. The cost is still ₹750.", c: "text-paper" },
  { v: "67%", k: "more sales needed", t: "Only to earn the same money as before. With the same people and the same tempo.", c: "text-[#ff7a45]" },
];

/* 4. The discount: one glowing panel with three large figures in a row, then three things to offer in place of a lower price. */
export function TCDiscount() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("What a discount really costs")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="An electrical goods shop, an example" title="Ten Percent Off Is Not Ten Percent" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Discounts come in quietly. One customer asks, a salesman says yes, and by the next year it is the normal price. Look at what one small yes does to the profit.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative isolate overflow-hidden rounded-2xl p-6 text-paper ring-1 ring-white/10 sm:p-9 lg:p-12">
          <PosterBackdrop palette={ember} className="-z-10" />
          <p className="text-lg font-semibold">{t("What is left from one sale")}</p>
          <dl className="mt-6 grid gap-8 lg:grid-cols-3 lg:gap-6">
            {cut.map((s, i) => (
              <motion.div key={s.k} {...rise(0.12 + i * 0.14)} className="flex flex-col-reverse justify-end">
                <dt className="mt-2">
                  <span className="block text-lg font-semibold">{t(s.k)}</span>
                  <span className="mt-1 block max-w-sm text-base leading-relaxed text-paper/85">{t(s.t)}</span>
                </dt>
                <dd className={`font-display text-[clamp(3.6rem,6vw,4.6rem)] leading-none tracking-wide ${s.c}`}>{s.v}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </motion.div>
      <ul className="gutter mt-8 grid gap-x-10 gap-y-6 lg:grid-cols-3">
        {[
          { k: "Give something, keep the price.", v: "Free delivery, fitting, or one extra service visit costs you less than ten percent, and people remember it longer." },
          { k: "Put things together.", v: "One fair price for the fan, the wire and the fitting. The customer saves time, and nobody compares every item." },
          { k: "Keep the discount for a reason.", v: "Old stock, a first order from a big buyer, or a slow month. Write the number and the last date before you offer it." },
        ].map((o, i) => (
          <motion.li key={o.k} {...rise(i * 0.08)} className="text-base leading-relaxed text-mist"><span className="block text-lg font-semibold leading-snug text-bone">{t(o.k)}</span><span className="mt-1.5 block">{t(o.v)}</span></motion.li>
        ))}
      </ul>
    </section>
  );
}
