"use client";

import { photoAlt } from "@/lib/photo-alt";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { crimson, ember, gold, silver, type Palette } from "@/components/home/sections/data";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import StageRow from "@/components/stages/StageRow";

/* 1. Hero: the last page of the stage family. He stands in the centre with a large crimson 6 behind him; the title is on his left and the introduction on his right. */
export function TPHero() {
  const reduced = useReducedMotionPref();
  const { lang, t } = useLanguage();
  const rise = (delay: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });
  return (
    <section aria-labelledby="tp-title" className="relative isolate overflow-hidden lg:flex lg:min-h-[100svh] lg:flex-col">
      <div className="relative mt-20 h-[21rem] overflow-hidden sm:h-[30rem] lg:absolute lg:bottom-[5.6rem] lg:left-[27%] lg:top-20 lg:-z-10 lg:mt-0 lg:h-auto lg:w-[48%]">
        <motion.span aria-hidden className="absolute bottom-[-0.09em] left-[2%] select-none font-display leading-[0.8] text-crimson [font-size:26rem] sm:left-[12%] sm:[font-size:38rem] lg:left-[6%] lg:[font-size:min(50rem,98svh)]" initial={{ y: reduced ? 0 : "30%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.1, ease: EASE }}>
          6
        </motion.span>
        <motion.div className="absolute inset-y-0 left-[26%] right-0 pt-4 lg:left-[24%] lg:pt-6" initial={{ y: reduced ? 0 : 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.1, delay: 0.15, ease: EASE }}>
          <div className="relative size-full">
            <Image src="/images/sagar-blazer.webp" alt="Sagar Babar in a navy blazer and white shirt" fill preload sizes="(max-width: 1024px) 90vw, 50vw" quality={90} className="object-contain object-bottom" />
          </div>
        </motion.div>
      </div>

      <div className="gutter pt-8 lg:flex lg:flex-1 lg:items-center lg:justify-between lg:pb-8 lg:pt-28">
        <div className="lg:w-[29%]">
          <motion.p {...rise(0)} lang={lang} className="flex items-center gap-3 text-base font-semibold text-crimson-2">
            <span aria-hidden className="h-px w-8 shrink-0 bg-crimson-2" />
            {t("Business stages, 6 of 6")}
          </motion.p>
          <motion.h1 {...rise(0.08)} id="tp-title" className="mt-4 font-display text-[clamp(3.4rem,6.4vw,6.4rem)] leading-[0.88] tracking-wide text-bone">
            {t("₹10 Crore")} <span className="whitespace-nowrap">{t("and Above")}</span> <span className="mt-1 block font-serif text-[0.55em] normal-case italic leading-[1.04] tracking-normal text-crimson-2">{t("are you the owner, or still the manager?")}</span>
          </motion.h1>
        </div>
        <div className="lg:w-[25%]">
          <motion.p {...rise(0.16)} className="mt-5 text-base leading-relaxed text-bone/85 lg:mt-0">
            {t("You have departments now, and people who run them. Yet the files still wait in your cabin. The next growth will come from a few large decisions, and you have no quiet hour left to take them.")}
          </motion.p>
          <motion.div {...rise(0.24)} className="mt-6 flex flex-wrap gap-3">
            <a href="#two-chairs" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep">
              {t("SEE THE TWO JOBS")} <ArrowDown className="size-4" aria-hidden />
            </a>
            <a href="#next-generation" className="inline-flex min-h-12 items-center rounded-full border border-veil/25 bg-ink/50 px-7 text-sm font-bold tracking-[0.12em] text-bone transition hover:border-bone">
              {t("HANDING OVER")}
            </a>
          </motion.div>
        </div>
      </div>

      <StageRow current={6} />
    </section>
  );
}

const chairs = [
  { k: "Looks at", m: "This week and this month", o: "The next three years" },
  { k: "Asks", m: "Did the order go out on time?", o: "Should we be in this business at all?" },
  { k: "Spends", m: "The budget that was agreed", o: "Decides which department gets the next crore" },
  { k: "With people", m: "Gives work and checks it", o: "Chooses the heads, and who comes after them" },
  { k: "A good day", m: "Everything was finished", o: "Nothing needed you, and you had time to think" },
];

/* 2. Two chairs: the comparison table of the courses page with two columns, the owner's side lit. */
export function TPChairs() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("The owner's job and the manager's job")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="The one thing to fix" title="Two Jobs, and You Do Both" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("For years it was right that one person was the owner and also the manager. Above ₹10 crore the two jobs pull against each other. The manager’s work is urgent, so it wins every day, and the owner’s work waits for a holiday.")}</p>} />
      <motion.div {...rise(0, 30)} className="gutter">
        <table className="w-full table-fixed border-separate border-spacing-0">
          <caption className="sr-only">{t("The manager’s job compared with the owner’s job")}</caption>
          <thead>
            <tr>
              <th scope="col" className="hidden w-[18%] sm:table-cell"><span className="sr-only">{t("Question")}</span></th>
              <th scope="col" className="px-3 pb-5 text-left align-bottom font-display text-[clamp(1.9rem,3.6vw,3.4rem)] font-normal leading-[0.92] tracking-wide text-mist sm:px-6">{t("As the manager")}</th>
              <th scope="col" className="rounded-t-2xl bg-crimson px-3 pb-5 pt-6 text-left align-bottom font-display text-[clamp(1.9rem,3.6vw,3.4rem)] font-normal leading-[0.92] tracking-wide text-white sm:px-8">{t("As the owner")}</th>
            </tr>
          </thead>
          <tbody>
            {chairs.map((c, i) => (
              <tr key={c.k}>
                <th scope="row" className="hidden border-t border-veil/15 py-5 pr-4 text-left align-top text-base font-semibold text-bone sm:table-cell">{t(c.k)}</th>
                <td className="border-t border-veil/15 px-3 py-5 align-top text-base leading-snug text-mist sm:px-6 sm:text-lg"><span className="mb-1 block text-sm font-semibold text-bone sm:hidden">{t(c.k)}</span>{t(c.m)}</td>
                <td className={`border-t border-white/30 bg-crimson px-3 py-5 align-top text-base font-semibold leading-snug text-white sm:px-8 sm:text-lg ${i === chairs.length - 1 ? "rounded-b-2xl" : ""}`}><span className="mb-1 block text-sm font-normal text-white/90 sm:hidden">{t(c.k)}</span>{t(c.o)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-7 max-w-3xl text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("Begin with one owner’s day a week.")}</span> {t("Choose a day, sit somewhere away from the factory or the office, and do only what is in the right-hand column. On the other four days you may still be the manager. Add a second day after six months.")}</p>
      </motion.div>
    </section>
  );
}

const counts: { n: string; k: string; v: string; palette: Palette }[] = [
  { n: "29", k: "A Head Could Decide", v: "Leave, transport rates, a discount, a repair, a refund. Write the limit once, and next month most of these will not come.", palette: crimson },
  { n: "7", k: "Two Heads Together", v: "Sales wanted it early and production could not do it. They came to you because it was easier than going to each other.", palette: ember },
  { n: "5", k: "Really Yours", v: "A new head for accounts, a loan, a price rise for the whole range, a legal notice, a partner’s offer.", palette: gold },
];

/* 3. Decisions: the How I Help cards of the home page, three wide ones. The outlined number behind each card is a count of decisions. */
export function TPDecisions() {
  const { t } = useLanguage();
  const { reduced } = useRise();
  return (
    <section aria-label={t("Count the decisions that reach you")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="A snack company with 140 people, an example" title="41 Decisions Reached the Owner in a Month" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("The company sells ₹18 crore a year through three departments. For one month the owner’s assistant made a mark for every question that came to the cabin, and wrote who could have answered it.")}</p>} />
      <ol className="gutter grid gap-6 lg:grid-cols-[1.25fr_1fr_1fr] lg:gap-4">
        {counts.map((c, i) => (
          <motion.li key={c.k} className="group relative flex h-[21rem] items-end sm:h-[24rem]" initial={{ opacity: 0, x: reduced ? 0 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-5% 0px" }} transition={{ duration: 0.7, delay: reduced ? 0 : i * 0.1, ease: EASE }}>
            <span aria-hidden className="text-outline -mr-7 shrink-0 select-none font-display leading-[0.78] transition duration-500 [font-size:clamp(12rem,20vw,19rem)] group-hover:[-webkit-text-stroke-color:rgba(255,61,90,0.85)]">{c.n}</span>
            <div className="relative z-10 h-[88%] min-w-0 flex-1 overflow-hidden rounded-lg ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-white/30">
              <PosterBackdrop palette={c.palette} />
              <div className="absolute inset-0 flex flex-col justify-end p-5 text-paper">
                <h3 className="font-display text-[2rem] leading-[0.92] tracking-wide sm:text-[2.3rem]"><span className="sr-only">{c.n}: </span>{t(c.k)}</h3>
                <p className="mt-2.5 text-base leading-snug text-paper/90">{t(c.v)}</p>
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
      <p className="gutter mt-7 text-base leading-relaxed text-mist"><span className="block max-w-3xl"><span className="font-semibold text-bone">{t("Only five of the 41 needed the owner.")}</span> {t("A ₹10 crore business in which decisions are still taken the way they were at ₹1 crore will grow slowly. Repeat this count every quarter. The first number should fall, and the last one should stay about the same.")}</span></p>
    </section>
  );
}

const departments = [
  { fig: "15%", k: "Own Brand in Shops", s: "₹9 crore of sales, ₹63 lakh of profit", a: "It uses ₹4.2 crore: stock in the godown, credit to distributors, and the frying line.", b: "It is the largest and the most visible, so everybody thinks that it carries the company. It earns fairly. Ten days less stock would lift it further.", img: "/images/course-business-1.webp", pos: "46% 20%" },
  { fig: "30%", k: "Hotels and Caterers", s: "₹6 crore of sales, ₹54 lakh of profit", a: "It uses ₹1.8 crore. The packs are plain, the orders are regular, and customers pay in three weeks.", b: "Nobody talks about it in meetings, because it has no advertisement and no awards. For every rupee kept in it, it earns twice as much as the brand.", img: "/images/course-canvas.webp", pos: "50% 20%" },
  { fig: "5%", k: "Packing for Other Brands", s: "₹3 crore of sales, ₹9 lakh of profit", a: "It uses ₹1.8 crore, most of it in two machines bought on a loan.", b: "The loan costs about 10 percent and the department earns 5. It looks busy and it keeps forty people working. It gets one year, one head and one target: 12 percent, or the machines are sold.", img: "/images/sagar-about.webp", pos: "45% 24%" },
];

/* 4. Departments: the stacking cards of the courses page. The return on the money used is the large figure on each poster. */
export function TPDepartments() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Profit and return of each department")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="One company, cut into three" title="Which Department Earns Its Keep?" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Together they made ₹1.26 crore on ₹18 crore of sales, and the year was called a good one. Then the accountant asked how much money each department uses, and divided the profit by it. That is the large figure on each card.")}</p>} />
      <ol className="gutter space-y-6">
        {departments.map((c, i) => (
          <li key={c.k} className="lg:sticky" style={{ top: `${6 + i * 1.1}rem` }}>
            <motion.article {...rise(0, 40)} className="grid overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-veil/10 lg:min-h-[27rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div className="relative isolate h-64 overflow-hidden sm:h-80 lg:h-auto">
                <Image src={c.img} alt={photoAlt(c.img)} fill sizes="(max-width: 1024px) 96vw, 45vw" quality={90} style={{ objectPosition: c.pos }} className="-z-20 object-cover" />
                <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a]/90 to-transparent to-50%" />
                <p className="absolute bottom-5 left-6 text-paper"><span className="block font-display text-[4.6rem] leading-none tracking-wide">{c.fig}</span><span className="block text-base">{t("a year on the money it uses")}</span></p>
              </div>
              <div className="flex flex-col p-6 sm:p-9">
                <h3 className="font-display text-[clamp(2.5rem,4.4vw,4.2rem)] leading-[0.92] tracking-wide text-bone">{t(c.k)}</h3>
                <p className="mt-2 text-lg font-semibold text-crimson-2">{t(c.s)}</p>
                <dl className="mt-auto grid gap-6 border-t border-veil/15 pt-6 max-lg:mt-6 sm:grid-cols-2">
                  <div>
                    <dt className="text-base font-semibold text-bone">{t("The money it uses")}</dt>
                    <dd className="mt-1.5 text-base leading-relaxed text-mist">{t(c.a)}</dd>
                  </div>
                  <div>
                    <dt className="text-base font-semibold text-bone">{t("What the owner learned")}</dt>
                    <dd className="mt-1.5 text-base leading-relaxed text-mist">{t(c.b)}</dd>
                  </div>
                </dl>
              </div>
            </motion.article>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* 5. Capital: one glowing panel with the same two crore placed in two departments, joined to his photo; under it, three places the money can come from. */
export function TPCapital() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Where to put the next money")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="The largest decision of the year" title="Where Should the Next ₹2 Crore Go?" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("The packing head wants a third machine. The hotel head wants four vans and a cold room. Both have a good file. Before you read either, put the two returns side by side.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="grid overflow-hidden rounded-2xl text-paper ring-1 ring-white/10 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
          <div className="relative isolate p-6 sm:p-9 lg:p-12">
            <PosterBackdrop palette={silver} className="-z-10" />
            <dl className="grid gap-8 sm:grid-cols-2">
              <div className="flex flex-col-reverse justify-end">
                <dt className="mt-2 text-base leading-relaxed"><span className="block text-lg font-semibold">{t("a year, in packing")}</span>{t("If the new machine earns 5 percent, like the old ones.")}</dt>
                <dd className="font-display text-[clamp(3.4rem,5.4vw,4.6rem)] leading-none tracking-wide">{t("₹10 lakh")}</dd>
              </div>
              <div className="flex flex-col-reverse justify-end">
                <dt className="mt-2 text-base leading-relaxed"><span className="block text-lg font-semibold">{t("a year, in hotels")}</span>{t("If the vans earn 30 percent, like the business does today.")}</dt>
                <dd className="font-display text-[clamp(3.4rem,5.4vw,4.6rem)] leading-none tracking-wide text-[#ff3d5a]">{t("₹60 lakh")}</dd>
              </div>
            </dl>
            <p className="mt-8 border-t border-white/25 pt-5 text-lg font-semibold leading-snug">{t("The bank will take about ₹20 lakh a year in both cases.")}</p>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-paper/85">{t("New money rarely earns as much as the old money did, so do not trust the ₹60 lakh fully. Ask the hotel head to show how it would still work at half of that. If it does, begin with one van and fifty lakh.")}</p>
          </div>
          <div className="relative min-h-[18rem] sm:min-h-[24rem]">
            <Image src="/images/course-bundle.webp" alt="Sagar Babar in a blue suit, sitting by a window above the city" fill sizes="(max-width: 1024px) 96vw, 50vw" quality={90} className="object-cover object-[36%_28%]" />
          </div>
        </div>
      </motion.div>
      <ul className="gutter mt-8 grid gap-x-10 gap-y-6 lg:grid-cols-3">
        {[
          { k: "Your own profit.", v: "Slow, and it asks for nothing. Decide every April how much stays in the company and how much comes home, so that the family can plan too." },
          { k: "The bank.", v: "You pay interest and you keep the whole company. Good for a machine or a building whose earning you can already show." },
          { k: "A partner or an investor.", v: "No interest, but a share of the company and a seat at the table for many years. Ask what they bring apart from money." },
        ].map((o, i) => (
          <motion.li key={o.k} {...rise(i * 0.08)} className="text-base leading-relaxed text-mist"><span className="block text-lg font-semibold leading-snug text-bone">{t(o.k)}</span><span className="mt-1.5 block">{t(o.v)}</span></motion.li>
        ))}
      </ul>
    </section>
  );
}
