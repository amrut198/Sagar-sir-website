"use client";

import { photoAlt } from "@/lib/photo-alt";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { crimson, ember, gold, rose, silver, type Palette } from "@/components/home/sections/data";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { CHECKED, schemes } from "./data";

const people = [
  { who: "Starting something new", name: "CMEGP", fig: "Up to 35% subsidy", img: "/images/women/spice-box.webp", pos: "50% 50%", alt: "" },
  { who: "Running a small unit", name: "Mudra Loan", fig: "Up to ₹10 lakh, no collateral", img: "/images/msme/grinder.webp", pos: "45% 40%", alt: "" },
  { who: "Women, SC and ST owners", name: "Stand-Up India", fig: "₹10 lakh to ₹1 crore", img: "/images/women/mehndi.webp", pos: "50% 45%", alt: "" },
  { who: "Working with your hands", name: "PM Vishwakarma", fig: "₹1 lakh first, at 5%", img: "/images/women/needle.webp", pos: "50% 40%", alt: "" },
];

/* 1. Hero: the title and the introduction share one line at the top; under them, four tall photos of real work fill the width, each with the scheme that fits it. */
export function SCHero() {
  const reduced = useReducedMotionPref();
  const { lang, t } = useLanguage();
  const rise = (delay: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });
  return (
    <section aria-labelledby="sc-title" className="pt-24 lg:flex lg:min-h-[100svh] lg:flex-col lg:pt-[6.2rem]">
      <div className="gutter lg:grid lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)] lg:items-end lg:gap-12">
        <div>
          <motion.p {...rise(0)} lang={lang} className="flex items-center gap-3 text-base font-semibold text-crimson-2">
            <span aria-hidden className="h-px w-8 shrink-0 bg-crimson-2" />
            {lang === "mr" ? "व्यवसाय कर्ज योजना महाराष्ट्र" : t("Checked on {date}").replace("{date}", t(CHECKED))}
          </motion.p>
          <motion.h1 {...rise(0.08)} id="sc-title" className="mt-3 font-display text-[clamp(3.4rem,6.2vw,6.4rem)] leading-[0.88] tracking-wide text-bone">
            <span className="hero-line block">{t("Business Loan Schemes")} <span className="block">{t("in Maharashtra")}</span></span>
          </motion.h1>
        </div>
        <motion.div {...rise(0.16)} className="mt-5 lg:mt-0 lg:pb-1">
          <p className="text-base leading-relaxed text-bone/85">{t("Every website shows a different subsidy for the same scheme, and some of them closed months ago. Here is what each one gives, who it is for, and whether it is open today.")}</p>
          <a href="#find" className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep">
            {t("FIND MY SCHEME")} <ArrowDown className="size-4" aria-hidden />
          </a>
        </motion.div>
      </div>
      <ul className="gutter mt-7 grid grid-cols-2 gap-2.5 pb-6 sm:gap-3 lg:mt-8 lg:min-h-0 lg:flex-1 lg:grid-cols-4 lg:pb-8">
        {people.map((p, i) => (
          <motion.li key={p.name} initial={{ opacity: 0, y: reduced ? 0 : 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: reduced ? 0 : 0.15 + i * 0.09, ease: EASE }}>
            <a href="#status" className="group relative isolate flex h-60 flex-col justify-end overflow-hidden rounded-xl p-4 text-paper sm:h-72 sm:p-6 lg:h-full lg:min-h-[21rem] lg:rounded-2xl">
              <Image src={p.img} alt={p.alt || photoAlt(p.img)} fill preload={i < 2} sizes="(max-width: 1024px) 90vw, 50vw" quality={90} style={{ objectPosition: p.pos }} className="-z-20 object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
              <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a] from-5% via-[#07070a]/70 via-40% to-transparent to-75%" />
              <span className="text-base font-semibold leading-snug">{t(p.who)}</span>
              <span className="mt-1 font-display text-[clamp(1.9rem,3vw,2.9rem)] leading-[0.92] tracking-wide">{t(p.name)}</span>
              <span className="mt-1.5 text-base leading-snug text-paper/90">{t(p.fig)}</span>
            </a>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

const calm = ["Running", "Extended to March 2031", "Until March 2030", "Portal working", "Through your bank"];

/* 3. The list: nine schemes as the comparison table of the courses page, with today's status lit. On phones every scheme is a short block. Two closed schemes stand in a crimson panel under it. */
export function SCList() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Schemes and their status")} className="pt-24 lg:pt-32">
      <SectionHeading kicker={t("Checked on {date}").replace("{date}", t(CHECKED))} title="What Is Open, and How Much" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Schemes change by government order, sometimes overnight. We compared these with official pages and recent reports. Open the portal again on the day you apply.")}</p>} />
      <motion.div {...rise(0, 30)} className="gutter">
        <ul>
          {schemes.map((s) => (
            <li key={s.id} className="grid gap-x-8 gap-y-3 border-t border-veil/15 py-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,4fr)_minmax(0,3fr)]">
              <div>
                <h3 className="font-display text-[clamp(2.1rem,2.9vw,2.7rem)] leading-[0.94] tracking-wide text-bone">{t(s.name)}</h3>
                <p className="mt-1.5 text-base leading-snug text-mist">{t(s.forWhom)}</p>
              </div>
              <div>
                <p className="text-lg font-semibold leading-snug text-bone">{t(s.amount)}</p>
                <p className="mt-1.5 text-base leading-snug text-mist">{t(s.note)}</p>
              </div>
              <div className="flex flex-col items-start">
                <p className={`rounded-full px-4 py-1.5 text-base font-semibold leading-snug ${calm.includes(s.status) ? "bg-veil/10 text-bone" : "bg-crimson-2/15 text-crimson-2"}`}>{t(s.status)}</p>
                <a href={`https://${s.portal}`} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center gap-1.5 break-all text-base font-semibold text-bone underline decoration-crimson-2 decoration-2 underline-offset-4">{s.portal.replace("www.", "")} <ArrowUpRight className="size-4 shrink-0" aria-hidden /></a>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-2 grid gap-x-14 gap-y-6 rounded-2xl bg-crimson p-6 text-white sm:p-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,4fr)_minmax(0,4fr)]">
          <h3 className="font-display text-[clamp(2.4rem,3.6vw,3.4rem)] leading-[0.92] tracking-wide">{t("Do Not Plan on These Two Today")}</h3>
          <div>
            <p className="text-lg font-semibold leading-snug">{t("PMFME, for small food units")}</p>
            <p className="mt-1.5 text-base leading-relaxed">{t("Its period ended on 30 September 2026, and we found no order that extends it. It gave 35%, up to ₹10 lakh. It may return, so look at pmfme.mofpi.gov.in.")}</p>
          </div>
          <div>
            <p className="text-lg font-semibold leading-snug">{t("Startup India Seed Fund")}</p>
            <p className="mt-1.5 text-base leading-relaxed">{t("New applications stopped on 31 May 2026, according to several guides. We found no new round. Look at seedfund.startupindia.gov.in for news.")}</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

const setup = [
  { k: "Kitchen equipment", v: "₹2.5 lakh" },
  { k: "Deposit and fitting of the rented place", v: "₹1.5 lakh" },
  { k: "Packing, and a two-wheeler down payment", v: "₹1 lakh" },
  { k: "Money to run the first months", v: "₹1 lakh" },
];

/* 4. One example: a tiffin photo joined to the cost of the project, and the same project under CMEGP for two different owners. */
export function SCExample() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const cols = [
    { who: "General category, in Nashik city", own: "₹60,000", bank: "₹5.4 lakh", sub: "₹90,000", rate: "15%", hot: false },
    { who: "A woman, in a village nearby", own: "₹30,000", bank: "₹5.7 lakh", sub: "₹2.1 lakh", rate: "35%", hot: true },
  ];
  return (
    <section aria-label={t("One project under CMEGP")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="A tiffin service, an example" title="One Kitchen, Two Different Subsidies" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Write the full cost of your project before you look at any scheme. Then see what changes with the place and the owner. The kitchen below is the same in both cases.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="grid overflow-hidden rounded-2xl ring-1 ring-veil/10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="relative isolate flex min-h-[26rem] flex-col justify-end p-6 text-paper sm:p-9">
            <Image src="/images/women/tiffin.webp" alt="A steel tiffin plate with sabzi, roti and rice" fill sizes="(max-width: 1024px) 115vw, 75vw" quality={90} className="-z-20 object-cover object-[36%_40%]" />
            <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a] from-35% via-[#07070a]/75 via-60% to-transparent to-90%" />
            <p className="font-display text-[4.6rem] leading-none tracking-wide">{t("₹6 lakh")}</p>
            <dl className="mt-3">
              {setup.map((s) => (
                <div key={s.k} className="flex items-baseline justify-between gap-5 border-t border-white/25 py-2.5 text-base">
                  <dt className="leading-snug">{t(s.k)}</dt>
                  <dd className="whitespace-nowrap font-semibold">{t(s.v)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="grid sm:grid-cols-2">
            {cols.map((c) => (
              <div key={c.who} className={`flex flex-col p-6 sm:p-9 ${c.hot ? "bg-crimson text-white" : "bg-ink-2 text-bone"}`}>
                <h3 className="font-serif text-2xl italic leading-tight">{t(c.who)}</h3>
                <dl className="mt-auto pt-8">
                  <div className="mb-5 flex flex-col-reverse">
                    <dt className="mt-1 text-base">{t("subsidy, {rate} of the cost").replace("{rate}", c.rate)}</dt>
                    <dd className="font-display text-[clamp(3rem,4.6vw,4.2rem)] leading-none tracking-wide">{t(c.sub)}</dd>
                  </div>
                  {[["Your own money", c.own], ["Loan from the bank", c.bank]].map(([k, v]) => (
                    <div key={k} className={`flex items-baseline justify-between gap-4 border-t py-3 text-lg ${c.hot ? "border-white/35" : "border-veil/15"}`}>
                      <dt>{t(k)}</dt>
                      <dd className="font-semibold">{t(v)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("The subsidy does not come to you as cash.")}</span> {t("The bank keeps it in a deposit for three years, and then takes it off the loan if the unit is running. So plan to pay the full EMI for these years. Ask the bank also which parts of your cost it will count, because a deposit or a vehicle may be left out.")}</p>
      </motion.div>
    </section>
  );
}

const steps: { k: string; v: string; palette: Palette }[] = [
  { k: "Register on Udyam", v: "It is free, and most forms ask for the number.", palette: crimson },
  { k: "Write the Report", v: "What you will sell, to whom, the cost, and how you will repay. Use your own numbers.", palette: ember },
  { k: "Collect Quotations", v: "On the supplier’s letterhead, for every machine, from people the bank can call.", palette: gold },
  { k: "Apply on the Portal", v: "Fill it yourself. Save a copy of every page and the application number.", palette: rose },
  { k: "Meet the Office", v: "For CMEGP this is the District Industries Centre. Carry the report, and write down what they say.", palette: silver },
  { k: "Convince the Bank", v: "The officer checks your report and your credit history. The bank makes the final decision on the loan.", palette: crimson },
  { k: "Use the Money as Written", v: "The loan often comes in parts, against bills. Keep every bill for the inspection.", palette: ember },
];

/* 5. The path: the home page's How I Help rail, seven steps from Udyam to the inspection. */
export function SCPath() {
  const { t } = useLanguage();
  const { reduced } = useRise();
  return (
    <section aria-label={t("How an application moves")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="The usual order" title="From Udyam to the First Bill" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("The screens differ from portal to portal, but the road is almost the same. Two steps decide most files: the report, and the talk at the bank.")}</p>} />
      <ol className="rail gutter flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-2 overflow-x-auto pb-2">
        {steps.map((j, i) => (
          <motion.li key={j.k} className="group relative flex h-[340px] shrink-0 snap-start items-end sm:h-[420px]" initial={{ opacity: 0, x: reduced ? 0 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "0px -5% 0px 0px" }} transition={{ duration: 0.7, delay: reduced ? 0 : Math.min(i, 4) * 0.06, ease: EASE }}>
            <span aria-hidden className="text-outline -mr-6 select-none font-display leading-[0.78] transition duration-500 [font-size:clamp(13rem,29vw,23rem)] group-hover:[-webkit-text-stroke-color:rgba(255,61,90,0.85)] sm:-mr-8">{i + 1}</span>
            <div className="relative z-10 h-[85%] w-[230px] overflow-hidden rounded-lg ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-white/30 sm:w-[270px]">
              <PosterBackdrop palette={j.palette} />
              <div className="absolute inset-0 flex flex-col justify-end p-5 text-paper">
                <h3 className="font-display text-[2rem] leading-[0.92] tracking-wide sm:text-[2.3rem]">{t(j.k)}</h3>
                <p className="mt-2.5 text-base leading-snug text-paper/85">{t(j.v)}</p>
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
      <p className="gutter mt-7 text-base leading-relaxed text-mist"><span className="block max-w-3xl"><span className="font-semibold text-bone">{t("Step five begins with a phone call.")}</span> {t("The number of your District Industries Centre, what to carry and seven questions to ask are on the")} <Link href="/schemes/dic" className="font-semibold text-bone underline decoration-crimson-2 decoration-2 underline-offset-4">{t("DIC page for all 36 districts")}</Link>.</span></p>
    </section>
  );
}
