"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { useRef } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowRight, Banknote, Boxes, CalendarClock, Check, CircleAlert, Clock3, HandCoins, Landmark, ListChecks, MessageCircle, Minus, Percent, PiggyBank, ReceiptText, Scale, Trash2, TriangleAlert, UserRound, Wallet, type LucideIcon } from "lucide-react";
import { useDesktopLayout } from "@/components/home/fx";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import Faq from "@/components/home/sections/Faq";
import Reviews from "@/components/home/sections/Reviews";
import { crimson, ember, gold, silver, type Palette } from "@/components/home/sections/data";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { fifteen } from "@/components/videos/data";
import { PlayerProvider, Screen } from "@/components/videos/Player";
import { fiFaqs } from "./data";

const pad = (n: number) => String(n).padStart(2, "0");
const tiny = "text-[11px] font-bold uppercase tracking-[0.24em]";

const fan = [
  { src: "/images/course-canvas.webp", pos: "50% 30%", x: -56, r: -7 },
  { src: "/images/course-sales-marketing.webp", pos: "50% 20%", x: 56, r: 7 },
];

function Original() {
  const { t } = useLanguage();
  return (
    <span className="absolute left-5 top-5 flex items-center gap-2">
      <span className="font-display text-xl leading-none text-[#ff3d5a]">S</span>
      <span className="text-[10px] font-bold tracking-[0.34em] text-paper/80">{t("ORIGINAL")}</span>
    </span>
  );
}

/* 1. Hero, as on the courses page: text, two figures and two buttons on the left; a fan of three posters on the right. */
export function FIHero() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const rise = (delay: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });
  return (
    <section aria-labelledby="fi-title" className="relative isolate overflow-hidden pb-4 pt-28 lg:pt-32">
      <div className="gutter grid items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div>
          <motion.p {...rise(0)} className="flex items-center gap-3 text-sm font-semibold text-crimson-2">
            <span className="h-px w-8 shrink-0 bg-crimson-2" /> {t("Money, explained for owners")}
          </motion.p>
          <motion.h1 {...rise(0.08)} id="fi-title" className="mt-5 font-display text-[clamp(3rem,7vw,6.4rem)] leading-[0.88] tracking-wide text-bone">
            {t("Learn Business Finance")} <span className="whitespace-nowrap font-serif text-[0.8em] normal-case italic tracking-normal text-crimson-2">{t("in Marathi")}</span>
          </motion.h1>
          <motion.p {...rise(0.16)} className="mt-6 max-w-2xl text-base leading-relaxed text-bone/80">
            {t("You know last month’s turnover. Do you know last month’s profit, and why it is not in the bank? Your price, your break-even and your payment dates hold the answer. You can work out all three on one sheet of paper, before you change a price, hire somebody or sign for a loan.")}
          </motion.p>
          <motion.dl {...rise(0.24)} className="mt-7 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-xl bg-veil/10">
            {[["₹29,200", "A tiffin service’s profit on paper"], ["− ₹17,600", "Its bank balance, same month"]].map(([v, k], i) => (
              <div key={k} className="flex flex-col-reverse justify-end bg-ink-2 p-5">
                <dt className="mt-2 text-sm font-semibold text-mist">{t(k)}</dt>
                <dd className={`whitespace-nowrap font-display text-4xl leading-none tracking-wide sm:text-5xl ${i ? "text-crimson-2" : "text-bone"}`}>{v}</dd>
              </div>
            ))}
          </motion.dl>
          <motion.div {...rise(0.32)} className="mt-7 flex flex-wrap gap-3">
            <a href="#profit-and-cash" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep">
              {t("SHOW ME THE GAP")} <ArrowRight className="size-4" aria-hidden />
            </a>
            <Link href="/courses/business-1.0" className="inline-flex min-h-12 items-center rounded-full border border-veil/25 px-7 text-sm font-bold tracking-[0.12em] text-bone transition hover:border-bone hover:bg-veil/10">
              {t("LEARN IT IN MARATHI")}
            </Link>
          </motion.div>
        </div>
        <motion.div className="relative mx-auto w-full max-w-sm lg:max-w-md" initial={{ opacity: 0, scale: reduced ? 1 : 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.15, ease: EASE }}>
          <div aria-hidden className="absolute -inset-12 -z-10 hidden rounded-full bg-[radial-gradient(closest-side,rgba(229,19,43,0.28),transparent)] lg:block light:opacity-40" />
          {fan.map((f) => (
            <motion.div key={f.src} aria-hidden className="absolute inset-0 hidden overflow-hidden rounded-2xl ring-1 ring-white/10 lg:block" initial={{ x: 0, rotate: 0, scale: 0.92, opacity: reduced ? 1 : 0 }} animate={{ x: f.x, rotate: f.r, scale: 0.92, opacity: 1 }} transition={{ duration: reduced ? 0 : 1.1, delay: reduced ? 0 : 0.55, ease: EASE }}>
              <Image src={f.src} alt={photoAlt(f.src)} fill sizes="45vw" quality={90} className="object-cover" style={{ objectPosition: f.pos }} />
              <span className="absolute inset-0 bg-black/35" />
              <Original />
            </motion.div>
          ))}
          <a href="#four-questions" className="group relative block aspect-[4/5] overflow-hidden rounded-2xl text-paper ring-1 ring-white/15 transition duration-500 hover:ring-white/30 lg:aspect-[3/4]">
            <span className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]">
              <Image src="/images/course-linkedin.webp" alt="Sagar Babar in the office" fill preload sizes="(max-width: 1024px) 96vw, 48vw" quality={90} className="object-cover object-[36%_30%]" />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-[#07070a]/80 via-40% to-transparent to-75%" />
              <span aria-hidden className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/80 to-transparent" />
            </span>
            <Original />
            <span className="absolute right-5 top-5 rounded-full border border-white/25 bg-black/40 px-3 py-1 text-sm font-semibold backdrop-blur">{t("4 questions")}</span>
            <span className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <span className="block text-sm font-semibold text-paper/85">{t("Start here")}</span>
              <span className="mt-1 block font-display text-[clamp(2.6rem,5vw,3.6rem)] leading-[0.88] tracking-wide">{t("Am I charging enough?")}</span>
              <span className="mt-2 block text-base leading-relaxed text-paper/85">{t("A masala maker prints ₹80 in place of ₹90, and loses almost everything she earned.")}</span>
              <span className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
                <span className="flex min-h-11 items-center gap-2 rounded-md bg-paper px-5 text-sm font-bold text-[#0b0a0d] transition group-hover:bg-white">{t("▶ See the sum")}</span>
                <span className="flex items-baseline gap-2"><span className="text-2xl font-bold">₹1</span><s className="text-base text-paper/70">₹9</s></span>
              </span>
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

const four: { k: string; v: string }[] = [
  { k: "Total sales", v: "What customers bought this month, paid or not." },
  { k: "Money received", v: "What reached your bank or cash box. If this is far below sales, work on collecting first." },
  { k: "Money owed to you", v: "The credit you have given, customer by customer." },
  { k: "Fixed costs", v: "Rent, salaries, EMI and electricity. If these are above your gross profit, look at break-even first." },
];
const cash = fifteen.find((f) => f.word === "Cash flow")!.video;

/* 2. Four numbers, as "Taught by Sagar Babar" on the courses page: his photo stays on the left; a quote, the four numbers as a road, and his video on the right. */
export function FIFour() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section aria-label={t("Four numbers to know")} className="pt-16">
      <SectionHeading kicker="Start here" title="Know These Four Numbers" />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <figure className="lg:sticky lg:top-28 lg:self-start">
          <motion.div className="relative aspect-[16/11] overflow-hidden rounded-2xl ring-1 ring-white/10 lg:aspect-[4/5]" initial={{ clipPath: reduced ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }} whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 1.1, ease: EASE }}>
            <Image src="/images/sagar-about.webp" alt="Sagar Babar smiling, arms folded" fill sizes="(max-width: 1024px) 96vw, 50vw" quality={90} className="object-cover object-[50%_20%]" />
          </motion.div>
          <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-t border-veil/10 pt-4">
            <span className="font-display text-2xl leading-none tracking-wide text-bone">{t("Sagar Babar")}</span>
            <span className="text-right text-sm text-mist">{t("Marathi business coach")}</span>
          </figcaption>
        </figure>
        <div>
          <motion.p {...rise()} className="font-serif text-[clamp(1.6rem,3vw,2.5rem)] italic leading-[1.15] text-bone">{t("Before you look for more customers, find out what happened to the money from the last ones.")}</motion.p>
          <motion.p {...rise(0.1)} className="mt-5 max-w-[62ch] text-base leading-relaxed text-bone/80">{t("Fill these four in for last month. If you cannot, begin by writing down every sale and every expense on the day it happens. After thirty days you will have all of them.")}</motion.p>
          <motion.h3 {...rise()} className="mt-10 text-[11px] font-bold uppercase tracking-[0.28em] text-smoke">{t("Write these down")}</motion.h3>
          <ol className="mt-5">
            {four.map((f, i) => {
              const last = i === four.length - 1;
              return (
                <motion.li key={f.k} {...rise(0, 16)} className="relative grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4 pb-7 last:pb-0">
                  {!last && <span aria-hidden className="absolute bottom-0 left-[0.8rem] top-9 w-px bg-veil/15" />}
                  <span aria-hidden className={`relative mt-0.5 grid size-7 place-items-center rounded-full font-display text-sm leading-none ${last ? "bg-crimson text-white ring-4 ring-crimson/20" : "border border-veil/25 bg-ink text-mist"}`}>{i + 1}</span>
                  <div>
                    <p className="font-display text-2xl leading-none tracking-wide text-bone">{t(f.k)}</p>
                    <p className="mt-1.5 max-w-[60ch] text-base leading-relaxed text-mist">{t(f.v)}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
          <PlayerProvider>
            <motion.div {...rise()} className="mt-10 grid gap-5 border-t border-veil/10 pt-6 sm:grid-cols-[minmax(0,5fr)_minmax(0,4fr)] sm:items-center">
              <Screen slot="fi-cash" video={cash} small sizes="(max-width: 640px) 100vw, 30vw" />
              <p className="text-base leading-relaxed text-mist"><span className="block text-lg font-semibold text-bone">{t(cash.title)}</span> {t("Sagar explains it in two minutes, in simple Marathi.")}</p>
            </motion.div>
          </PlayerProvider>
        </div>
      </div>
    </section>
  );
}

const rows = [
  { k: "Tiffins that were paid for", a: "60 a day", b: "40 a day" },
  { k: "Money in, at ₹90 a tiffin", a: "₹1,40,400", b: "₹93,600" },
  { k: "Food, at ₹45 a tiffin", a: "− ₹70,200", b: "− ₹70,200" },
  { k: "Rent, helper, gas and delivery", a: "− ₹41,000", b: "− ₹41,000" },
];
const closeGap: { icon: LucideIcon; k: string; v: string }[] = [
  { icon: Banknote, k: "Ask for an advance", v: "Office clients can pay at the start of the month in place of the end." },
  { icon: PiggyBank, k: "Keep one month aside", v: "Save one month of fixed costs, ₹41,000 here, before you give anybody credit." },
  { icon: CalendarClock, k: "Track what came in", v: "Write “money received” in its own column, every week, away from sales." },
];

/* 4. Profit and cash: the courses page comparison table with two columns; the bank column is the highlighted one. */
export function FITable() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Profit and cash are not the same")} className="pt-16">
      <SectionHeading kicker="If you read only one part, read this" title="Profit Is Not Cash" aside={<p className="max-w-xl text-base leading-relaxed text-mist">{t("A tiffin service in Pune sends 60 tiffins a day for 26 days. Twenty of them go to an office that pays one month later. The food, the rent and the helper have to be paid now.")}</p>} />
      <motion.div {...rise(0, 30)} className="gutter">
        <table className="w-full border-separate border-spacing-0 text-left">
          <caption className="sr-only">{t("One month of a tiffin service, on paper and in the bank")}</caption>
          <thead>
            <tr>
              <th scope="col" className={`w-[38%] pb-4 pr-3 align-bottom text-smoke sm:w-[46%] ${tiny}`}>{t("One month")}</th>
              <th scope="col" className="px-2 pb-4 pt-4 text-center align-bottom font-display text-[clamp(1.4rem,2.6vw,2.4rem)] font-normal leading-none tracking-wide text-bone">{t("On paper")}</th>
              <th scope="col" className="rounded-t-2xl bg-crimson-2/[0.07] px-2 pb-4 pt-4 text-center align-bottom font-normal ring-1 ring-inset ring-crimson-2/30">
                <span className="mb-2 hidden text-sm font-semibold text-crimson-2 sm:block">{t("What you can spend")}</span>
                <span className="block font-display text-[clamp(1.4rem,2.6vw,2.4rem)] leading-none tracking-wide text-bone">{t("In the bank")}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.k} className="group">
                <th scope="row" className="border-t border-veil/10 py-4 pr-3 text-base font-semibold leading-snug text-bone">{t(r.k)}</th>
                <td className="border-t border-veil/10 px-2 py-4 text-center text-base tabular-nums text-mist transition-colors group-hover:bg-veil/[0.03] sm:text-lg">{t(r.a)}</td>
                <td className="border-t border-veil/10 bg-crimson-2/[0.07] px-2 py-4 text-center text-base font-semibold tabular-nums text-bone sm:text-lg">{t(r.b)}</td>
              </tr>
            ))}
            <tr>
              <th scope="row" className="border-t border-veil/10 py-5 pr-3 text-lg font-semibold text-bone">{t("What is left")}</th>
              <td className="border-t border-veil/10 px-2 py-5 text-center font-display text-[clamp(1.6rem,4vw,3.6rem)] leading-none tracking-wide text-bone">₹29,200</td>
              <td className="rounded-b-2xl border-t border-veil/10 bg-crimson-2/[0.07] px-2 py-5 text-center font-display text-[clamp(1.6rem,4vw,3.6rem)] leading-none tracking-wide text-crimson-2">− ₹17,600</td>
            </tr>
          </tbody>
        </table>
        <div className="mt-9 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-14">
          <div>
            <p className="font-serif text-[clamp(1.6rem,2.8vw,2.4rem)] italic leading-[1.15] text-bone">{t("Nothing is wrong with this business. The office will pay next month.")}</p>
            <p className="mt-4 text-base leading-relaxed text-mist">{t("An owner who does not see the gap may think the business is failing, or borrow at a high rate to fill it. Three simple rules close it. The figures are an example.")}</p>
          </div>
          <ul className="border-t border-veil/10">
            {closeGap.map((c) => (
              <li key={c.k} className="group flex items-center gap-5 border-b border-veil/10 py-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-veil/15 text-bone/80 transition-colors group-hover:border-crimson-2/50 group-hover:text-crimson-2"><c.icon className="size-5" aria-hidden /></span>
                <span>
                  <span className="block text-lg font-semibold leading-snug text-bone">{t(c.k)}</span>
                  <span className="mt-0.5 block text-base leading-relaxed text-mist">{t(c.v)}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}

const shops: { icon: LucideIcon; name: string; line: string; days: string[][]; end: string; t: string; hot?: boolean }[] = [
  { icon: Banknote, name: "Paid the same day", line: "Customers pay when they buy.", days: [["Day 1", "Buys stock for ₹60", "₹40"], ["Day 7", "Pays people ₹25", "₹15"], ["Day 15", "Sells for ₹120, in cash", "₹135"]], end: "₹135 on day 15", t: "He can buy stock again the next morning, and sell a second time in the same month." },
  { icon: CalendarClock, name: "Paid after 30 days", line: "Customers take the goods on credit.", days: [["Day 1", "Buys stock for ₹60", "₹40"], ["Day 7", "Pays people ₹25", "₹15"], ["Day 15", "Sells for ₹120, on credit", "₹15"]], end: "₹135 on day 45", t: "For a whole month he has ₹15 in hand. He has the same profit, and still he borrows from relatives.", hot: true },
];

/* 11. Two shops, as "Courses or Mentorship?" on the courses page: a plain panel beside a crimson one, and a dashed strip below. */
export function FIMoves() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("How money moves through a small business")} className="pt-16">
      <SectionHeading kicker="The same ₹100, all month" title="Which Shop Are You?" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Both begin with ₹100. Both have the same sales and the same profit. Your money always goes out first. The difference is how long it takes to come back.")}</p>} />
      <div className="gutter grid gap-4 lg:grid-cols-2">
        {shops.map((p, k) => (
          <motion.div key={p.name} {...rise(k * 0.08)} className={`relative isolate flex flex-col overflow-hidden rounded-2xl p-6 ring-1 sm:p-8 ${p.hot ? "text-paper ring-white/10" : "bg-ink-2 text-bone ring-veil/10"}`}>
            {p.hot && <PosterBackdrop palette={crimson} className="-z-10" />}
            <span className={`grid size-12 place-items-center rounded-full border ${p.hot ? "border-white/25" : "border-veil/15 text-crimson-2"}`}><p.icon className="size-6" aria-hidden /></span>
            <h3 className="mt-6 font-display text-[clamp(2.4rem,4vw,3.4rem)] leading-[0.9] tracking-wide">{t(p.name)}</h3>
            <p className="mt-3 text-base leading-relaxed opacity-90">{t(p.line)}</p>
            <table className="mt-6 w-full text-left text-base">
              <caption className="sr-only">{t("What is left of ₹100 when the shop is {name}").replace("{name}", t(p.name).toLowerCase())}</caption>
              <thead className="sr-only"><tr><th scope="col">{t("Day")}</th><th scope="col">{t("What happens")}</th><th scope="col">{t("Left in hand")}</th></tr></thead>
              <tbody>
                {p.days.map(([d, w, v]) => (
                  <tr key={d} className={`border-t ${p.hot ? "border-white/20" : "border-veil/10"}`}>
                    <th scope="row" className="w-16 whitespace-nowrap py-3 pr-3 font-semibold">{t(d)}</th>
                    <td className="py-3 pr-3 opacity-85">{t(w)}</td>
                    <td className="whitespace-nowrap py-3 text-right font-display text-3xl leading-none tracking-wide">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={`border-t pt-5 text-lg font-semibold ${p.hot ? "border-white/20" : "border-veil/10"}`}>{t(p.end)}</p>
            <p className="mt-1 text-base leading-relaxed opacity-85">{t(p.t)}</p>
          </motion.div>
        ))}
      </div>
      <motion.div {...rise(0.12)} className="gutter mt-4">
        <div className="flex flex-col gap-5 rounded-2xl border border-dashed border-veil/20 p-6 sm:flex-row sm:items-center sm:p-7">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-crimson text-white"><MessageCircle className="size-5" aria-hidden /></span>
          <p className="flex-1 text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("Not sure which one you are?")}</span> {t("Ask other owners in the free Growth Community on WhatsApp how they collect their money.")}</p>
          <Link href="/growth" className="inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-crimson px-6 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep sm:self-auto">
            {t("JOIN FREE")} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

type Question = { q: string; who: string; facts: string[]; problem: string; doThis: string; close: string; palette: Palette; img: { src: string; alt: string; pos: string }; over: string; big: string; line: string };
const questions: Question[] = [
  {
    q: "Am I charging enough?",
    who: "A masala maker",
    facts: ["₹63 to make and pack", "Shop keeps 20%"],
    problem: "She sees a competitor at ₹80 and prints ₹80 in place of ₹90. The packet, the work and the cost stay the same. Her share falls from ₹9 to ₹1.",
    doThis: "Work out the full cost of one unit, with a share of rent and salaries. Check what people already pay, because that is your upper limit. Then ask what the result is worth to them.",
    close: "At 3,000 packets a month, that is ₹27,000 or ₹3,000.",
    palette: gold,
    img: { src: "/images/course-s4.webp", alt: "Sagar Babar at his desk with his hands folded", pos: "61% 50%" },
    over: "What she keeps on one packet",
    big: "₹9 or ₹1",
    line: "Print ₹90 and she keeps ₹9. Print ₹80 and ₹1 is left.",
  },
  {
    q: "How much must I sell?",
    who: "A small bakery",
    facts: ["₹60,000 fixed costs", "Average bill ₹150"],
    problem: "₹67.50 of every bill is left after flour, butter and packing. At 25 bills a day she loses about ₹16,000 a month, and she calls it bad luck.",
    doThis: "Divide your fixed costs by what one sale leaves you. That gives you a target for every day. If too few people come, work on that. If the bills are small, work on the bill.",
    close: "With a combo at ₹180, she needs only 29 bills a day.",
    palette: crimson,
    img: { src: "/images/course-linkedin.webp", alt: "Sagar Babar standing in the office", pos: "40% 20%" },
    over: "Before the first rupee of profit",
    big: "34 bills a day",
    line: "At 25 bills, about ₹16,000 is lost every month.",
  },
  {
    q: "Where is my money stuck?",
    who: "A packaging manufacturer",
    facts: ["₹10 lakh sales a month", "15 days of stock"],
    problem: "Dealers pay after 60 days, so ₹20 lakh is always outside. Another ₹3 lakh sits in raw material. He needs ₹23 lakh only to keep the work going.",
    doThis: "Shorten the credit, collect on time and clear slow stock before you look for more orders. New orders on 60 days’ credit lock up even more money.",
    close: "Fifteen days less credit, and not one extra box sold.",
    palette: ember,
    img: { src: "/images/course-bundle.webp", alt: "Sagar Babar sitting by a window above the city", pos: "32% 30%" },
    over: "Back in the bank",
    big: "₹5 lakh",
    line: "Dealers pay in 45 days in place of 60.",
  },
  {
    q: "Where did it go?",
    who: "Any shop, any week",
    facts: ["Ten minutes a day", "Three columns"],
    problem: "Sales, receipts and expenses sit in one notebook, or in somebody’s head. At the end of the month the money is gone and nobody can say where.",
    doThis: "Keep three columns: sold, received and spent. Fill them in on the same day. Use a separate bank account for the business, and pay yourself a fixed salary from it.",
    close: "You see it the same week, not at the end of the month.",
    palette: silver,
    img: { src: "/images/course-canvas.webp", alt: "Sagar Babar at an office desk with a laptop", pos: "52% 20%" },
    over: "More out than in, in one week",
    big: "₹8,100",
    line: "Sold ₹32,400. Received ₹21,600. Spent ₹29,700.",
  },
];

function QuestionCard({ d, i, n, progress, stack }: { d: Question; i: number; n: number; progress: MotionValue<number>; stack: boolean }) {
  const { t } = useLanguage();
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.035]);
  const dim = useTransform(progress, [(i + 0.4) / n, (i + 1) / n], [0, i === n - 1 ? 0 : 0.5]);
  return (
    <li className="lg:sticky" style={{ top: `calc(6.5rem + ${i * 1.4}rem)` }}>
      <motion.article style={stack ? { scale, transformOrigin: "50% 0%" } : undefined} className="relative grid overflow-hidden rounded-2xl bg-[#0b0a0d] ring-1 ring-white/10 lg:h-[min(36rem,calc(100svh-9rem))] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:shadow-[0_-24px_50px_-20px_rgba(0,0,0,0.7)]">
        <div className="relative h-[23rem] overflow-hidden lg:order-last lg:h-auto">
          <Image src={d.img.src} alt={d.img.alt} fill sizes="(max-width: 1024px) 158vw, 90vw" quality={90} className="object-cover" style={{ objectPosition: d.img.pos }} />
          <span aria-hidden className="absolute inset-0" style={{ background: `linear-gradient(to top, #07070a 0%, ${d.palette.from}e6 28%, transparent 62%)` }} />
          <div className="absolute inset-x-0 bottom-0 p-5 text-paper sm:p-7">
            <p className="text-sm font-semibold text-paper/85">{t(d.over)}</p>
            <p className="mt-1 whitespace-nowrap font-display text-[clamp(3rem,4.8vw,4.6rem)] leading-none tracking-wide" style={{ color: d.palette.accent }}>{t(d.big)}</p>
            <p className="mt-2 text-base leading-relaxed text-paper/90">{t(d.line)}</p>
          </div>
        </div>
        <div className="flex flex-col p-5 sm:p-7 lg:p-9">
          <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em]">
            <span className="font-display text-3xl leading-none tracking-normal text-[#ff3d5a]">{pad(i + 1)}</span>
            <span className="text-haze">{t("of {n}").replace("{n}", pad(n))}</span>
          </p>
          <h3 className="mt-3 font-display text-[clamp(2.3rem,4vw,3.6rem)] leading-[0.9] tracking-wide text-paper">{t(d.q)}</h3>
          <ul className="mt-4 flex flex-wrap items-center gap-2 text-sm text-paper/85">
            <li className="mr-2 text-lg font-semibold text-paper">{t(d.who)}</li>
            {d.facts.map((f) => (
              <li key={f} className="rounded-full border border-white/20 px-3 py-1">{t(f)}</li>
            ))}
          </ul>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 sm:gap-6">
            {[
              { icon: CircleAlert, h: "What happens", t: d.problem },
              { icon: Check, h: "What to do", t: d.doThis },
            ].map((b) => (
              <div key={b.h} className="border-t border-white/10 pt-4">
                <p className={`flex items-center gap-2 text-haze ${tiny}`}><b.icon className="size-4 text-[#ff3d5a]" aria-hidden /> {t(b.h)}</p>
                <p className="mt-2 text-base leading-relaxed text-paper/85">{t(b.t)}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-base font-semibold text-[#ff3d5a] lg:mt-auto lg:pt-4">{t(d.close)}</p>
        </div>
        {stack && <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 z-10 bg-black" />}
      </motion.article>
    </li>
  );
}

/* 3. Four questions: the stacking cards of the courses page, each a poster of him with that business’s key number across it. */
export function FIQuestions() {
  const { t } = useLanguage();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const desktop = useDesktopLayout();
  const reduced = useReducedMotionPref();
  return (
    <section aria-label={t("Four questions about money")} className="pt-16">
      <SectionHeading kicker="4 questions, 4 businesses" title="Ask These in Order" aside={<p className="max-w-xl text-base leading-relaxed text-mist">{t("Each card is one question, one small business and one sum. The numbers are round and made up, so that you can check them and put in your own.")}</p>} />
      <ol ref={ref} className="gutter flex flex-col gap-5 lg:gap-[12vh]">
        {questions.map((d, i) => (
          <QuestionCard key={d.q} d={d} i={i} n={questions.length} progress={scrollYProgress} stack={desktop && !reduced} />
        ))}
      </ol>
    </section>
  );
}

const decisions: { q: string; tag: string; sum: string; ans: string; t: string; img: string; pos: string }[] = [
  { q: "One more helper?", tag: "People", sum: "₹12,000 salary ÷ 30% margin", ans: "₹40,000", t: "more sales every month. Below this, you are paying the helper from your own pocket.", img: "course-canvas", pos: "52% 20%" },
  { q: "A big order on credit?", tag: "Credit", sum: "₹1,50,000 at 18% for 2 months", ans: "₹4,500", t: "interest on a ₹2 lakh order, paid after 60 days. It still pays, if the customer does.", img: "course-business-1", pos: "50% 20%" },
  { q: "A bigger shop?", tag: "Rent", sum: "₹20,000 more rent ÷ 25% margin", ans: "₹80,000", t: "more sales a month. Can the new place bring that many people in?", img: "course-sales-marketing", pos: "50% 15%" },
];

/* 7. Decisions, as "The Order Matters" on the courses page: posters of him beside outline numerals, then two note panels. */
export function FIDecisions() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section aria-label={t("Three decisions your numbers can answer")} className="pt-16">
      <SectionHeading kicker="Before you say yes" title="Do the Sum First" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Three common decisions, each with one short sum.")}</p>} />
      <ol className="rail gutter flex snap-x snap-mandatory gap-2 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible">
        {decisions.map((d, i) => (
          <motion.li key={d.q} className="group relative flex h-[500px] w-[86vw] shrink-0 snap-start items-end sm:h-[520px] sm:w-[60vw] lg:w-auto" initial={{ opacity: 0, x: reduced ? 0 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "0px -5% 0px 0px" }} transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}>
            <span aria-hidden className="text-outline -mr-4 select-none font-display leading-[0.78] transition duration-500 group-hover:[-webkit-text-stroke-color:rgba(255,61,90,0.85)] sm:-mr-5" style={{ fontSize: "clamp(11rem, 16vw, 17rem)" }}>{i + 1}</span>
            <div className="relative z-10 h-[90%] min-w-0 flex-1 overflow-hidden rounded-xl bg-[#07070a] text-paper ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-white/30 lg:shadow-[-12px_0_30px_rgba(0,0,0,0.6)]">
              <span className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                <span className="absolute inset-x-0 top-0 h-[74%]">
                  <Image src={`/images/${d.img}.webp`} alt={photoAlt(`/images/${d.img}.webp`)} fill sizes="(max-width: 1024px) 96vw, 40vw" quality={90} className="object-cover" style={{ objectPosition: d.pos }} />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-[#07070a]/60 via-25% to-transparent to-55%" />
                </span>
              </span>
              <div className="absolute inset-0 flex flex-col justify-between p-5">
                <p className="text-sm font-semibold text-paper/90">{t(d.tag)}</p>
                <div>
                  <h3 className="font-display text-[2.2rem] leading-[0.9] tracking-wide">{t(d.q)}</h3>
                  <p className="mt-2 text-sm font-semibold text-paper/85">{t(d.sum)}</p>
                  <p className="mt-2 font-display text-5xl leading-none tracking-wide text-[#ff3d5a]">{d.ans}</p>
                  <p className="mt-1 text-base leading-snug text-paper/90">{t(d.t)}</p>
                </div>
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
      <div className="gutter mt-10 grid gap-4 lg:grid-cols-2">
        <motion.div {...rise()} className="rounded-2xl bg-crimson-2/[0.06] p-6 ring-1 ring-crimson-2/25 sm:p-7">
          <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.26em] text-crimson-2"><TriangleAlert className="size-4" aria-hidden /> {t("The expensive mistake")}</p>
          <p className="mt-4 font-serif text-[clamp(1.4rem,2.2vw,1.8rem)] italic leading-snug text-bone">{t("Saying yes to a big order, and finding the money afterwards.")}</p>
          <p className="mt-3 text-base leading-relaxed text-mist">{t("A ₹2 lakh order needs about ₹1.5 lakh from you before the customer pays anything. If you cannot put that in for two months, ask for an advance or take a smaller part of the order.")}</p>
        </motion.div>
        <motion.div {...rise(0.08)} className="flex flex-col rounded-2xl border border-dashed border-veil/25 p-6 sm:p-7">
          <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-smoke">{t("If you want to do these with guidance")}</p>
          <p className="mt-4 font-display text-4xl leading-none tracking-wide text-bone">{t("Business 1.0")}</p>
          <p className="mt-3 flex-1 text-base leading-relaxed text-mist">{t("The course teaches pricing and cash flow in simple Marathi. You also get an Excel sheet for your own cash.")}</p>
          <Link href="/courses/business-1.0" className="mt-5 inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-veil/25 px-5 text-sm font-bold text-bone transition hover:border-bone hover:bg-veil/10">{t("₹999 · View course")} <ArrowRight className="size-4" aria-hidden /></Link>
        </motion.div>
      </div>
    </section>
  );
}

const leaks: { icon: LucideIcon; h: string; t: string }[] = [
  { icon: CalendarClock, h: "Judging the year by Diwali", t: "The best month has to carry the slow ones. Look at the average of twelve." },
  { icon: HandCoins, h: "Giving credit to everyone", t: "Credit is a loan at zero interest. Decide who gets it, how much and for how long." },
  { icon: Percent, h: "Never changing the price", t: "Gas, rent and material go up every year. If the price stays, your margin shrinks." },
  { icon: Boxes, h: "Counting stock as profit", t: "It is money on a shelf until somebody pays for it." },
  { icon: Landmark, h: "Taking a loan to cover a loss", t: "Below break-even, a loan delays the problem and adds an EMI." },
  { icon: UserRound, h: "Forgetting your own salary", t: "If you work ten hours a day unpaid, part of that profit is your missing wage." },
  { icon: ReceiptText, h: "Keeping records only for the CA", t: "You need them for your decisions first. Tax comes second." },
];

/* 8. Leaks: the numbered icon list from the courses page, with the eighth leak worked out in a panel beside it. */
export function FILeaks() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Common money mistakes")} className="pt-16">
      <SectionHeading kicker="Eight common mistakes" title="Where Small Owners Lose Money" />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
        <ol className="border-t border-veil/10">
          {leaks.map((h, i) => (
            <motion.li key={h.h} {...rise(0, 16)} className="group grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-5 border-b border-veil/10 py-4 sm:grid-cols-[3rem_auto_minmax(0,1fr)] sm:items-center">
              <span className="hidden font-display text-3xl leading-none text-crimson-2/80 group-hover:text-crimson-2 sm:block">{pad(i + 1)}</span>
              <span className="grid size-11 place-items-center rounded-full border border-veil/15 text-bone/80 transition-colors group-hover:border-crimson-2/50 group-hover:text-crimson-2"><h.icon className="size-5" aria-hidden /></span>
              <span>
                <span className="block text-lg font-semibold leading-snug text-bone">{t(h.h)}</span>
                <span className="mt-0.5 block text-base leading-relaxed text-mist">{t(h.t)}</span>
              </span>
            </motion.li>
          ))}
        </ol>
        <motion.div {...rise(0.1, 30)} className="flex flex-col justify-center rounded-2xl bg-ink-2 p-7 ring-1 ring-veil/10 sm:p-9">
          <span className="flex items-center gap-4">
            <span className="font-display text-3xl leading-none text-crimson-2">08</span>
            <span className="grid size-11 place-items-center rounded-full border border-veil/15 text-bone/80"><Trash2 className="size-5" aria-hidden /></span>
          </span>
          <h3 className="mt-5 font-display text-[clamp(2.4rem,4.4vw,4rem)] leading-[0.9] tracking-wide text-bone">{t("Ignoring ₹200 a day")}</h3>
          <p className="mt-4 font-serif text-[clamp(1.3rem,2vw,1.7rem)] italic leading-snug text-mist">{t("A little waste, a small discount, a few free items.")}</p>
          <dl className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-veil/10">
            {[["₹5,200", "in a month"], ["₹62,400", "in a year"]].map(([v, k]) => (
              <div key={k} className="flex flex-col-reverse bg-ink-3 p-4 sm:p-5">
                <dt className="mt-1 text-base text-mist">{t(k)}</dt>
                <dd className="font-display text-4xl leading-none tracking-wide text-bone">{v}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}

const review: { icon: LucideIcon; k: string; f: string; w: string }[] = [
  { icon: Percent, k: "Gross margin", f: "(Sales − cost of goods) ÷ sales", w: "Falls when material gets costly or staff give quiet discounts." },
  { icon: Wallet, k: "Net profit", f: "Gross profit − fixed costs, with your salary", w: "Shows if the business earns, or only keeps running." },
  { icon: Scale, k: "Break-even cover", f: "Sales ÷ break-even sales", w: "Below 1 means you lost money this month." },
  { icon: Clock3, k: "Collection days", f: "Customer dues ÷ monthly sales × 30", w: "Rises when customers pay later than they agreed." },
  { icon: Boxes, k: "Stock days", f: "Stock value ÷ monthly cost of goods × 30", w: "Rises when slow items are holding your cash." },
  { icon: Landmark, k: "EMI share", f: "Total EMI ÷ profit before EMI", w: "Tells you when a loan has become too heavy." },
];

/* 5. Monthly review, as "How the Courses Are Built" on the courses page: joined tiles with a number, an icon, the figure and its formula. */
export function FIReview() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Six figures to review every month")} className="pt-16">
      <SectionHeading kicker="Once a month, half an hour" title="Six Figures to Watch" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Write them side by side for three months. When a figure moves the same way three times, believe it.")}</p>} />
      <div className="gutter">
        <ol className="grid gap-px overflow-hidden rounded-2xl bg-veil/10 sm:grid-cols-2 lg:grid-cols-3">
          {review.map((r, i) => (
            <motion.li key={r.k} {...rise((i % 3) * 0.06)} className="group bg-ink-2 p-6 transition-colors duration-500 hover:bg-ink-3 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <span className="font-display text-4xl leading-none text-crimson-2/80 transition-colors group-hover:text-crimson-2">{pad(i + 1)}</span>
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-veil/15 text-bone/80 transition-colors group-hover:border-crimson-2/50 group-hover:text-crimson-2"><r.icon className="size-5" aria-hidden /></span>
              </div>
              <h3 className="mt-5 text-lg font-semibold leading-snug text-bone">{t(r.k)}</h3>
              <p className="mt-1 text-base font-semibold leading-relaxed text-bone/80">{t(r.f)}</p>
              <p className="mt-2 text-base leading-relaxed text-mist">{t(r.w)}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const order = [
  ["I know last month’s sales without checking", "Write down every sale on the same day."],
  ["I know how much money really came in", "Keep a second column for money received."],
  ["I know what customers owe me today", "Make one list with names, amounts and dates."],
  ["The business has its own bank account", "Open one this week."],
  ["I pay myself a fixed amount", "Decide a salary and take only that."],
  ["I know my fixed costs for a month", "Add rent, salaries, EMI and electricity."],
  ["I know my break-even sales", "Use the bakery’s sum with your own numbers."],
  ["I know the margin on my top five items", "Work out the full cost of each one."],
  ["I raised a price in the last 18 months", "Compare today’s costs with last year’s."],
  ["One month of fixed costs is kept aside", "Save a little from every good week."],
  ["My GST filing is on time", "Fix a date every month with your CA."],
  ["I could show a bank 12 months of records", "Start this month. In a year you will have them."],
];

/* 10. Self-check, as "How Buying Works" on the courses page: crimson numbers on a line, four to a row, with a note strip below. */
export function FIOrder() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Is your money in order")} className="pt-16">
      <SectionHeading kicker="Twelve steps, in order" title="Begin at Your First “No”" />
      <div className="gutter">
        <ol className="grid gap-y-8 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4 lg:gap-y-11">
          {order.map(([k, v], i) => (
            <motion.li key={k} {...rise((i % 4) * 0.08, 20)} className="relative grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 lg:block">
              <span aria-hidden className={`absolute left-[1.4rem] top-6 h-[calc(100%+2rem)] w-px bg-veil/15 sm:hidden lg:left-6 lg:top-[1.4rem] lg:block lg:h-px lg:w-full lg:bg-gradient-to-r lg:from-crimson-2/60 ${i === order.length - 1 ? "max-sm:hidden" : ""}`} />
              <span className="relative grid size-11 place-items-center rounded-full bg-crimson font-display text-xl leading-none text-white ring-4 ring-ink">{i + 1}</span>
              <div className="lg:mt-5">
                <h3 className="text-lg font-semibold leading-snug text-bone">{t(k)}</h3>
                <p className="mt-1.5 text-base leading-relaxed text-mist"><span className="font-semibold text-crimson-2">{t("If not:")}</span> {t(v)}</p>
              </div>
            </motion.li>
          ))}
        </ol>
        <div className="mt-12 flex flex-col gap-4 rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 sm:flex-row sm:items-center sm:gap-6 sm:p-7">
          <span className="grid size-12 shrink-0 place-items-center rounded-full border border-veil/15 text-crimson-2"><ListChecks className="size-5" aria-hidden /></span>
          <p className="flex-1 text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("Read from step one, and stop at the first one that is not true for you.")}</span> {t("That is your work for this month. The later steps are hard to answer without the earlier ones.")}</p>
          <Link href="/courses/worksheet-books" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full border border-veil/25 px-6 text-sm font-bold text-bone transition hover:border-bone hover:bg-veil/10">{t("See the worksheet books")}</Link>
        </div>
      </div>
    </section>
  );
}

/* 9. Learner reviews, the same block as on the courses page. */
export function FIVoices() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("What learners say")} className="pt-16">
      <Reviews />
    </section>
  );
}

const prepare = ["Compare the EMI with your monthly profit. A large sales figure can make a heavy loan look small.", "Look at CMEGP and PMEGP, which carry a subsidy, and at Mudra loans, which need no collateral up to a limit. Check the current rules on the official portals.", "Prepare a proper project report. If a bank has refused you before, find out why and correct that first."];

/* 6. Loans: the can and cannot panel from the courses page, with three things to do before applying on the right. */
export function FILoan() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Before you apply for a loan")} className="pt-16">
      <SectionHeading kicker="Before you sign" title="Do You Need the Loan?" />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
        <motion.div {...rise(0, 30)} className="grid gap-px self-start overflow-hidden rounded-2xl bg-veil/10 sm:grid-cols-2">
          <div className="bg-ink-2 p-6 sm:p-8">
            <h3 className="flex items-center gap-3 text-lg font-semibold text-bone"><span className="grid size-8 place-items-center rounded-full bg-crimson text-white"><Check className="size-4" strokeWidth={3} aria-hidden /></span> {t("A loan helps")}</h3>
            <p className="mt-4 text-base leading-relaxed text-mist">{t("When the money brings back more than it costs you.")}</p>
            <p className="mt-3 text-base leading-relaxed text-bone/85">{t("A second machine for orders that you are already refusing is a good example. You know the customer, the price and the margin before you borrow.")}</p>
          </div>
          <div className="bg-ink-2 p-6 sm:p-8">
            <h3 className="flex items-center gap-3 text-lg font-semibold text-bone"><span className="grid size-8 place-items-center rounded-full border border-veil/25 text-mist"><Minus className="size-4" strokeWidth={3} aria-hidden /></span> {t("A loan hurts")}</h3>
            <p className="mt-4 text-base leading-relaxed text-mist">{t("When it covers a gap that the business cannot close.")}</p>
            <p className="mt-3 text-base leading-relaxed text-bone/85">{t("Next month the gap is still there, and now there is an EMI as well. Fix the price, the credit or the sales first.")}</p>
          </div>
        </motion.div>
        <motion.div {...rise(0.1)}>
          <p className="font-serif text-[clamp(1.6rem,2.8vw,2.4rem)] italic leading-[1.15] text-bone">{t("If the answer is yes, do these three things before you apply.")}</p>
          <ol className="mt-5 border-t border-veil/10">
            {prepare.map((p, i) => (
              <li key={p} className="grid grid-cols-[2.5rem_minmax(0,1fr)] border-b border-veil/10 py-4 text-base leading-relaxed text-mist">
                <span className="font-display text-3xl leading-none text-crimson-2">{i + 1}</span> {t(p)}
              </li>
            ))}
          </ol>
          <Link href="/courses/business-1.0" className="group mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep">
            {t("SEE THE CASH FLOW MODULE")} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* The site's standard FAQ. */
export function FIFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions about business finance")} className="py-14 sm:py-20">
      <Faq items={fiFaqs} kicker="Before you decide" title="Questions About Money" intro="Profit, cash, accounts and loans, answered simply." />
    </section>
  );
}
