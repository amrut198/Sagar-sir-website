"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import Image from "next/image";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";

const stages = [
  { size: "₹10 lakh to ₹1 crore", img: "sparks", pos: "40% 50%", w: "lg:w-[26%]", text: "You do the selling, the delivery and the accounts yourself. The work is good and customers are happy, but there is no time left to look for new ones. The first job here is to write down what you repeat every day and hand over one part of it, usually the billing and the follow-up calls." },
  { size: "₹1 crore to ₹2 crore", img: "welding", pos: "55% 50%", w: "lg:w-[38%]", text: "You have hired your first managers, and every decision still comes back to you. Credit to customers grows along with sales, so cash gets tight even in a good month. People need a clear area and a rupee limit up to which they can decide without calling you." },
  { size: "₹2 crore to ₹10 crore", img: "racks", pos: "50% 50%", w: "lg:w-[50%]", text: "Now there are several departments, and each one reports in its own way. Quality slips, and so does service. At this size you need one common report every month and one fixed review, so that problems reach you while they are still small." },
  { size: "₹10 crore and above", img: "warehouse", pos: "60% 50%", w: "lg:w-[62%]", text: "The business needs professional managers and leaders who can run it for a week without you. Planning has to go beyond this year. Most of your own time should go to people, large customers and money." },
];

/* 9. Turnover stages: four bands, and the photo in each one is wider than the last. */
export function MSStages() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Where MSMEs get stuck")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Find your size" title="Where Does Your Business Get Stuck?" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("The problem changes as the turnover grows. What helped you reach ₹1 crore will not take you to ₹10 crore.")}</p>} />
      <ol className="gutter grid gap-3">
        {stages.map((s) => (
          <motion.li key={s.size} {...rise(0, 30)} className="overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-veil/10 lg:flex lg:min-h-[13.5rem]">
            <div className={`relative h-44 shrink-0 lg:h-auto ${s.w}`}>
              <Image src={`/images/msme/${s.img}.webp`} alt={photoAlt(`/images/msme/${s.img}.webp`)} fill sizes="(max-width: 1024px) 96vw, 60vw" quality={90} style={{ objectPosition: s.pos }} className="object-cover" />
            </div>
            <div className="p-5 sm:p-7 lg:self-center">
              <h3 className="font-display text-[clamp(1.9rem,2.6vw,2.6rem)] leading-none tracking-wide text-bone">{t(s.size)}</h3>
              <p className="mt-3 max-w-2xl text-base leading-[1.7] text-mist">{t(s.text)}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

const report = [
  ["Sales", "This month, last month, and the same month last year. One number alone tells you nothing."],
  ["Gross margin", "By main product or customer group, so you know which orders really pay."],
  ["Expenses", "What you planned to spend, next to what you spent."],
  ["Bank and loans", "The balance today and what you still owe the bank."],
  ["Money customers owe you", "Grouped by age, like the ₹42 lakh example above."],
  ["Stock", "Its value, also grouped by age. Old stock is cash you cannot use."],
  ["Order book", "Orders that are confirmed but not yet delivered."],
];

/* 10. The monthly report: the seven lines on one pale sheet, lying across a photo of a desk. */
export function MSReport() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("A monthly report")} className="pt-16 lg:pt-24">
      <div className="relative isolate overflow-hidden bg-[#07070a]">
        <Image src="/images/msme/calculator.webp" alt="A calculator and a receipt book on a desk full of papers" fill sizes="(max-width: 1024px) 144vw, 100vw" quality={90} className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[#07070a]/75" />
        <div className="gutter grid gap-8 py-12 text-paper lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:items-center lg:gap-16 lg:py-20">
          <motion.div {...rise()}>
            <h2 className="font-display text-[clamp(2.4rem,5vw,5rem)] leading-[0.9] tracking-wide">{t("One Page, by the 7th of Every Month")}</h2>
            <p className="mt-4 text-base leading-[1.75] lg:text-lg">{t("Large companies call it an MIS. For you it can be a single page that your accounts person prepares. If your CA makes the accounts once a year and nobody looks at the numbers in between, start with this.")}</p>
            <p className="mt-4 text-base leading-[1.75] lg:text-lg">{t("Sit with it for half an hour. Circle one number you do not like, and decide who will work on it before next month.")}</p>
          </motion.div>
          <motion.dl {...rise(0.1, 40)} className="rounded-xl bg-paper p-5 text-[#0b0a0d] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] sm:p-8 lg:-rotate-1">
            {report.map(([k, v]) => (
              <div key={k} className="border-b border-black/15 py-3 last:border-b-0 sm:grid sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
                <dt className="text-lg font-bold leading-snug">{t(k)}</dt>
                <dd className="text-base leading-relaxed text-black/75">{t(v)}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}

const guard = [
  { head: "Keep a cost sheet for each main product", text: "Update it at least every three months. When the purchase manager asks for 5% less, you should know within a minute whether you can afford it." },
  { head: "Link your price to the raw material", text: "Where the buyer agrees, add a line that the price will be revised if steel, plastic or another key input moves beyond a fixed range." },
  { head: "Offer something other than a discount", text: "Faster delivery, smaller batches, better packing or a design change can bring down the buyer’s total cost while your price stays where it is." },
  { head: "Decide where you will stop", text: "Some owners take work below their full cost to keep the relationship. That can slowly empty the company. Fix your lowest price before the meeting." },
];

/* 11. Price pressure: a machine photo on one side, and four notes that step down along its edge. */
export function MSPrice() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("When big buyers push prices down")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="At the yearly rate meeting" title="When a Big Buyer Wants It Cheaper" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("Large companies often ask suppliers to reduce prices every year, while material, power and wages keep going up. These four things help you hold your ground.")}</p>} />
      <div className="gutter relative">
        <motion.div {...rise(0, 40)} className="relative h-64 overflow-hidden rounded-2xl ring-1 ring-white/10 sm:h-96 lg:absolute lg:inset-y-0 lg:left-[var(--gutter)] lg:h-auto lg:w-[46%]">
          <Image src="/images/msme/press.webp" alt="An old green press in a workshop" fill sizes="(max-width: 1024px) 96vw, 60vw" quality={90} className="object-cover" />
        </motion.div>
        <ul className="relative mt-4 grid gap-3 lg:mt-0 lg:py-10">
          {guard.map((g, k) => (
            <motion.li key={g.head} {...rise(k * 0.06)} className="rounded-xl bg-ink-2 p-5 ring-1 ring-veil/15 sm:p-6 lg:w-[52%]" style={{ marginLeft: `max(0px, min(${34 + k * 4}%, (100vw - 1024px) * 99))` }}>
              <h3 className="text-lg font-semibold leading-snug text-bone">{t(g.head)}</h3>
              <p className="mt-1.5 text-base leading-[1.7] text-mist">{t(g.text)}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const common = [
  { head: "The business depends on you", img: "chair", pos: "50% 60%", text: "Take a week off and orders start slipping. Write down how the most repeated jobs are done, and give each one to a person by name. Start with the job that people phone you about most often." },
  { head: "Sales grow but the bank balance does not", img: "reports", pos: "50% 50%", text: "Your customers pay in 60 to 90 days and your suppliers want their money in 30. You are paying for that gap yourself. Shorter credit, smaller stock and a fixed day for collection calls will help more than another loan." },
  { head: "Work slows down when you are not watching", img: "lathe", pos: "50% 50%", text: "People may not know what is expected of them. Give each person one target they can count, and sit with them once a week to look at it. Ten minutes is enough if you do it every week." },
  { head: "Two or three old customers bring most of the sales", img: "aisle", pos: "50% 70%", text: "If one of them leaves, the whole business feels it. Keep a list of possible new customers and contact a few every week, also in the months when the order book is full." },
];

/* 12. Common problems: four round-ended photos hung in pairs, each with its problem and the first thing to do. */
export function MSCommon() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Four common MSME problems")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="What owners tell us" title="Four Problems We Hear Most" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("They turn up in trading as often as in manufacturing. Read all four and choose the one that cost you the most sleep this year.")}</p>} />
      <div className="gutter grid gap-x-16 gap-y-10 lg:grid-cols-2 lg:gap-y-14">
        {common.map((c, k) => (
          <motion.article key={c.head} {...rise((k % 2) * 0.08, 30)} className={`grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8 ${k % 2 ? "lg:translate-y-10" : ""}`}>
            <div className="relative h-60 overflow-hidden rounded-full ring-1 ring-white/10 sm:h-72">
              <Image src={`/images/msme/${c.img}.webp`} alt={photoAlt(`/images/msme/${c.img}.webp`)} fill sizes="(max-width: 640px) 60vw, 28rem" quality={90} style={{ objectPosition: c.pos }} className="object-cover" />
            </div>
            <div>
              <h3 className="text-xl font-semibold leading-snug text-bone lg:text-2xl">{t(c.head)}</h3>
              <p className="mt-2.5 text-base leading-[1.7] text-mist">{t(c.text)}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
