"use client";

import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";

/* 1. Hero: two photos meet on one slanted line. He sits by a window on one side; on the other, in the dark behind the title, the office keeps working. */
export function OPHero() {
  const reduced = useReducedMotionPref();
  const { lang, t } = useLanguage();
  const rise = (delay: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });
  return (
    <section aria-labelledby="op-title" className="relative isolate overflow-hidden bg-[#07070a] text-paper lg:h-[clamp(44rem,100svh,58rem)]">
      <motion.div className="relative mt-20 h-80 [clip-path:polygon(0_0,100%_0,100%_78%,0_100%)] sm:h-[30rem] lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:h-auto lg:w-[62%] lg:[clip-path:polygon(34%_0,100%_0,100%_100%,0_100%)]" initial={{ opacity: 0, x: reduced ? 0 : 80 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2, ease: EASE }}>
        <Image src="/images/sagar-lounge.webp" alt="Sagar Babar sitting back in a chair by the window" fill preload sizes="(max-width: 1024px) 108vw, 90vw" quality={90} className="object-cover object-[16%_40%] lg:object-[8%_50%]" />
        <span aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#07070a]/70 to-transparent to-25%" />
      </motion.div>
      <motion.span aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden w-[62%] origin-top bg-crimson [clip-path:polygon(34%_0,34.7%_0,0.7%_100%,0_100%)] lg:block" initial={{ opacity: 0, scaleY: reduced ? 1 : 0 }} animate={{ opacity: 1, scaleY: 1 }} transition={{ duration: 1.1, delay: reduced ? 0 : 0.5, ease: EASE }} />
      <div aria-hidden className="absolute inset-y-0 left-0 -z-10 hidden w-[60%] lg:block">
        <Image src="/images/topics/office-staff.webp" alt="Two young men working at their desks in an office" fill sizes="60vw" quality={90} className="object-cover object-[60%_50%]" />
        <span className="absolute inset-0 bg-gradient-to-r from-[#07070a] via-[#07070a]/88 to-[#07070a]/60" />
      </div>
      <div className="gutter relative flex h-full flex-col justify-center pb-12 pt-6 lg:w-[56%] lg:pb-6 lg:pt-24">
        <motion.p {...rise(0)} lang={lang} className="flex items-center gap-3 text-sm font-semibold text-[#ff3d5a]">
          <span className="h-px w-8 shrink-0 bg-[#ff3d5a]" />
          {t("Does the business stop when you are not there?")}
        </motion.p>
        <motion.h1 {...rise(0.08)} id="op-title" className="mt-4 font-display text-[clamp(3rem,7vw,6.4rem)] leading-[0.88] tracking-wide">
          {t("Business Systems")} <span className="block whitespace-nowrap font-serif text-[0.8em] normal-case italic tracking-normal text-[#ff3d5a]">{t("in Marathi")}</span>
        </motion.h1>
        <motion.p {...rise(0.16)} className="mt-6 max-w-[31rem] text-base leading-relaxed text-paper/90">
          {t("You are at a cousin’s wedding in Satara, and the phone rings eleven times. Where is the key? What rate do we give this customer? Has the supplier been paid? If only you can answer, the business cannot grow past your own working hours.")}
        </motion.p>
        <motion.div {...rise(0.24)} className="mt-7 flex max-w-[34rem] flex-wrap gap-3 lg:max-xl:max-w-[20rem]">
          <a href="#three-day-test" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep">
            {t("TAKE THE THREE-DAY TEST")} <ArrowDown className="size-4" aria-hidden />
          </a>
          <a href="#sop" className="inline-flex min-h-12 items-center rounded-full border border-white/30 px-7 text-sm font-bold tracking-[0.12em] transition hover:border-white hover:bg-white/10">
            {t("SEE A SAMPLE SOP")}
          </a>
        </motion.div>
      </div>
    </section>
  );
}

const testDays = [
  { d: "Day one", t: "The morning", qs: ["Would the shop open on time?", "Would the orders be packed and sent correctly?"], shade: "bg-[#5e4512]/45" },
  { d: "Day two", t: "The afternoon", qs: ["Would somebody know what price to give a new customer?", "Would suppliers be paid, and would customers pay you?"], shade: "bg-transparent" },
  { d: "Day three", t: "The night", qs: ["Would anybody know what to do when a customer complains?"], shade: "bg-[#07070a]/70" },
];

/* 2. The three-day test: one wide photo passes through morning, afternoon and night, and the questions stand under the day they belong to. */
export function OPTest() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section aria-label={t("The three-day test")} className="pt-20 lg:pt-24">
      <SectionHeading kicker="No phone, no WhatsApp" title="Disappear for Three Days" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("You do not have to go anywhere. Only imagine it, and write down what would happen in the business.")}</p>} />
      <div className="gutter">
        <div className="relative overflow-hidden rounded-2xl bg-[#0b0a0d] text-paper ring-1 ring-white/10">
          <div className="relative h-56 sm:h-80 lg:h-[24rem]">
            <div className="absolute inset-y-0 left-[-28%] w-[128%]"><Image src="/images/course-s4.webp" alt="Sagar Babar at his desk with his hands folded" fill sizes="(max-width: 1024px) 144vw, 125vw" quality={90} className="object-cover object-[61%_18%]" /></div>
            <div aria-hidden className="absolute inset-0 grid grid-cols-3">
              {testDays.map((d, i) => (
                <motion.span key={d.d} className={`border-white/30 ${i ? "border-l" : ""} ${d.shade}`} initial={{ opacity: reduced ? 1 : 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 1, delay: reduced ? 0 : 0.3 + i * 0.35 }} />
              ))}
            </div>
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0b0a0d] to-transparent to-45%" />
          </div>
          <ol className="grid lg:grid-cols-3">
            {testDays.map((d, i) => (
              <motion.li key={d.d} {...rise(0.15 + i * 0.15)} className={`border-white/20 px-5 pb-7 sm:px-8 lg:pb-9 ${i ? "border-t pt-6 lg:border-l lg:border-t-0 lg:pt-0" : ""}`}>
                <h3 className="font-display text-[clamp(2.2rem,3.2vw,3rem)] leading-none tracking-wide">{t(d.d)}</h3>
                <p className="mt-1 text-sm text-paper/75">{t(d.t)}</p>
                <ul className="mt-4 space-y-3">
                  {d.qs.map((q) => (
                    <li key={q} className="text-lg font-semibold leading-snug">{t(q)}</li>
                  ))}
                </ul>
              </motion.li>
            ))}
          </ol>
        </div>
        <motion.p {...rise()} className="mt-7 max-w-3xl text-base leading-relaxed text-mist"><span className="text-lg font-semibold text-bone">{t("Every “no” is a task that lives only in your head.")}</span> {t("Do not blame the staff yet. Nobody can follow a rule that nobody has written.")}</motion.p>
      </div>
    </section>
  );
}

const ring = [
  { k: "Write it", v: "Put 5 to 10 steps on one page, in the words your staff use every day." },
  { k: "Let them correct it", v: "Give the page to the person who does the work. They know the step you forgot." },
  { k: "Put it up", v: "Keep it where the work happens: by the counter, the oven or the packing table." },
  { k: "Look again", v: "Sit with it after one month. Change what did not work, then choose the next task." },
];
const corner = ["lg:col-start-1 lg:row-start-1 lg:text-right", "lg:col-start-3 lg:row-start-1", "lg:col-start-3 lg:row-start-2", "lg:col-start-1 lg:row-start-2 lg:text-right"];
const dot = ["left-[14.6%] top-[14.6%]", "left-[85.4%] top-[14.6%]", "left-[85.4%] top-[85.4%]", "left-[14.6%] top-[85.4%]"];

/* 3. The first three processes: his photo in the middle of a ring, with the four steps on it, read clockwise. */
export function OPRing() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section aria-label={t("Write down three processes first")} className="pt-20 lg:pt-24">
      <div className="gutter text-center">
        <motion.p {...rise()} className="text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson-2">{t("Begin here")}</motion.p>
        <motion.h2 {...rise(0.05)} className="mt-3 font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide text-bone text-balance">{t("Write Down Three Tasks First")}</motion.h2>
        <motion.p {...rise(0.1)} className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-mist">{t("Choose the three that happen most often. In a shop it may be opening, billing and stock entry. In a service business it may be taking an enquiry, sending a quote and delivering the work.")}</motion.p>
      </div>
      <ol className="gutter mt-10 grid gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,1fr)_27rem_minmax(0,1fr)] lg:grid-rows-2 lg:gap-y-0">
        <li aria-hidden className="relative mx-auto mb-4 aspect-square w-[min(76vw,21rem)] list-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mb-0 lg:w-full">
          <svg viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-[135deg] overflow-visible">
            <circle cx="50" cy="50" r="50" fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="0.5" className="text-bone" />
            <motion.circle cx="50" cy="50" r="50" fill="none" stroke="#e5132b" strokeWidth="1" strokeLinecap="round" initial={{ pathLength: reduced ? 1 : 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 2.2, ease: "easeInOut" }} />
          </svg>
          <div className="absolute inset-[7%] overflow-hidden rounded-full">
            <Image src="/images/sagar-about.webp" alt="Sagar Babar smiling with his arms folded, in a light blue blazer" fill sizes="(max-width: 1024px) 80vw, 480px" quality={90} className="object-cover object-[50%_20%]" />
          </div>
          {dot.map((p, i) => (
            <span key={p} className={`absolute grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-crimson font-display text-3xl leading-none text-white ring-8 ring-ink ${p}`}>{i + 1}</span>
          ))}
        </li>
        {ring.map((r, i) => (
          <motion.li key={r.k} {...rise(0.15 + i * 0.12)} className={`flex flex-col justify-center border-t border-veil/15 pt-5 lg:border-0 lg:pt-0 ${corner[i]}`}>
            <h3 className="font-display text-[clamp(2rem,2.8vw,2.6rem)] leading-none tracking-wide text-bone"><span className="mr-3 text-crimson-2 lg:hidden">{i + 1}</span>{t(r.k)}</h3>
            <p className={`mt-2 max-w-sm text-base leading-relaxed text-mist ${i === 0 || i === 3 ? "lg:ml-auto" : ""}`}>{t(r.v)}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

const sop = [
  ["Check the order slip", "Product, pack size, quantity, name and pincode."],
  ["Take the packets", "From the “ready” shelf, oldest batch first."],
  ["Look at each packet", "Seal closed, label straight, batch and expiry printed."],
  ["Put them in the box", "One bubble sheet on the top."],
  ["Add the papers", "The printed invoice and a thank-you card."],
  ["Seal and label", "Write the order number on the side with a marker."],
  ["Weigh the box", "Enter the weight in the dispatch register."],
  ["Place it for pickup", "Mark the order “packed” on WhatsApp or the sheet."],
  ["Something missing?", "Do not send half a box. Tell the owner the same day."],
];
const rows = [sop.slice(0, 3), sop.slice(3, 6), sop.slice(6, 9)];

/* 4. A good SOP: nine packing steps on one path. It runs right, turns, runs left, turns again and ends. */
export function OPSop() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("What a good SOP looks like")} className="pt-20 lg:pt-24">
      <SectionHeading kicker="A sample: packing one masala order" title="Nine Steps, No Phone Call" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("An SOP is a written list of steps for a task you repeat. It works only if a new helper can follow it on the first day without calling you.")}</p>} />
      <ol className="gutter hidden lg:block">
        {rows.map((row, r) => (
          <li key={r}>
            <ol className="relative grid grid-cols-3 px-16 pb-14">
              <span aria-hidden className={`absolute top-6 h-1 bg-crimson ${r === 0 ? "left-16 right-10" : r === 1 ? "left-10 right-10" : "left-10 right-[calc(33%-2rem)]"}`} />
              {r < 2 && <span aria-hidden className={`absolute top-6 h-[calc(100%+0.25rem)] w-10 border-4 border-crimson ${r === 0 ? "right-0 rounded-r-[4rem] border-l-0" : "left-0 rounded-l-[4rem] border-r-0"}`} />}
              {row.map(([k, v], i) => {
                const n = r * 3 + i + 1;
                return (
                  <motion.li key={k} {...rise(i * 0.12, 20)} className="relative pr-10" style={{ gridRow: 1, gridColumn: r === 1 ? 3 - i : i + 1 }}>
                    <span className={`grid size-[3.25rem] place-items-center rounded-full font-display text-3xl leading-none ring-8 ring-ink ${n === 9 ? "bg-bone text-ink" : "bg-crimson text-white"}`}>{n}</span>
                    <h3 className="mt-5 font-display text-[clamp(1.9rem,2.4vw,2.4rem)] leading-none tracking-wide text-bone">{t(k)}</h3>
                    <p className="mt-2 max-w-xs text-base leading-relaxed text-mist">{t(v)}</p>
                  </motion.li>
                );
              })}
            </ol>
          </li>
        ))}
      </ol>
      <ol className="gutter relative lg:hidden">
        {sop.map(([k, v], i) => (
          <motion.li key={k} {...rise(0, 14)} className={`relative w-[86%] pb-6 last:pb-0 ${i % 2 ? "ml-[14%]" : ""}`}>
            <div className="flex gap-4">
              <span className={`grid size-11 shrink-0 place-items-center rounded-full font-display text-2xl leading-none ${i === 8 ? "bg-bone text-ink" : "bg-crimson text-white"}`}>{i + 1}</span>
              <div>
                <h3 className="font-display text-2xl leading-none tracking-wide text-bone">{t(k)}</h3>
                <p className="mt-1.5 text-base leading-relaxed text-mist">{t(v)}</p>
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
      <motion.p {...rise()} className="gutter mt-8 max-w-4xl font-serif text-[clamp(1.6rem,3vw,2.5rem)] italic leading-[1.15] text-bone lg:mt-0">{t("The checks are inside the steps, so nobody has to remember them.")}</motion.p>
    </section>
  );
}

const closing = [
  ["9.00", "Count the cash. It should match the billing app."],
  ["9.05", "Put the cash in the safe, or deposit it on the way home."],
  ["9.10", "Look at the fridge, and switch off the display lights."],
  ["9.12", "Close the gas cylinder and the main switch."],
  ["9.15", "Lock the shutter and send a photo of it to the owner."],
];

/* 5. The closing checklist: a photo of a room after everybody has left, and the five checks beside it with the time each one is done. */
export function OPChecklist() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("A closing checklist")} className="mt-20 bg-[#0c0906] text-paper lg:mt-24">
      <div className="relative lg:min-h-[46rem]">
        <div className="relative h-64 sm:h-96 lg:absolute lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[44%]">
          <Image src="/images/msme/chair.webp" alt="An empty chair in a dark room, with the last light coming through a door" fill sizes="(max-width: 1024px) 96vw, 48vw" quality={90} className="object-cover object-[50%_62%]" />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0c0906] to-transparent to-35% lg:bg-gradient-to-l" />
        </div>
        <div className="gutter relative flex pb-14 pt-6 lg:min-h-[46rem] lg:items-center lg:justify-end lg:py-20">
          <div className="lg:w-[52%]">
            <motion.h2 {...rise()} className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide">{t("Before You Lock Up")}</motion.h2>
            <motion.p {...rise(0.05)} className="mt-4 max-w-xl text-base leading-relaxed text-paper/85">{t("Nobody forgets how to lock a shop. People forget on the day they are tired, or when a relative is waiting outside. So write the last fifteen minutes down.")}</motion.p>
            <ol className="mt-7">
              {closing.map(([time, c]) => (
                <li key={time} className="grid grid-cols-[4rem_minmax(0,1fr)] items-baseline border-t border-white/20 py-3.5 sm:grid-cols-[6rem_minmax(0,1fr)]">
                  <span className="text-base tabular-nums text-paper/70">{time}</span>
                  <span className="text-lg leading-snug">{t(c)}</span>
                </li>
              ))}
            </ol>
            <p className="border-t border-white/20 pt-4 text-base leading-relaxed text-paper/75">{t("Paste it near the shutter. Whoever closes ticks it and signs. Keep the sheets for a month.")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const groups = [
  ["A", "The few items that bring most of your sales", "Often. Never let these run out."],
  ["B", "Items that sell, but not every day", "Once a week"],
  ["C", "Everything else on the shelf", "Once a month, and keep very little"],
];

/* 6. Stock: a tall photo of store shelves on the left. On the right, plain text, a small table of three groups and one sum written out as a sentence. */
export function OPStock() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Stock is money on a shelf")} className="pt-20 lg:pt-24">
      <div className="gutter grid gap-9 lg:grid-cols-[minmax(0,4.6fr)_minmax(0,7.4fr)] lg:gap-16">
        <div className="relative h-72 sm:h-[28rem] lg:h-auto lg:min-h-[46rem]">
          <Image src="/images/msme/aisle.webp" alt="A long aisle between high shelves full of boxes" fill sizes="(max-width: 1024px) 100vw, 42vw" quality={90} className="object-cover object-[50%_70%]" />
        </div>
        <div className="lg:py-4">
          <motion.h2 {...rise()} className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide text-bone">{t("Your Money Is on That Shelf")}</motion.h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-bone/85">{t("Keep too little and a customer goes to the next shop. Keep too much and your cash sits there collecting dust. You cannot watch every item, and you do not need to. Divide them into three.")}</p>
          <table className="mt-7 w-full text-left">
            <caption className="sr-only">{t("Three groups of stock and how often to count each one")}</caption>
            <thead>
              <tr className="border-b-2 border-bone text-sm text-mist">
                <th scope="col" className="w-12 pb-2 font-semibold"><span className="sr-only">{t("Group")}</span></th>
                <th scope="col" className="pb-2 pr-4 font-semibold">{t("What goes in it")}</th>
                <th scope="col" className="w-[38%] pb-2 font-semibold">{t("When to count")}</th>
              </tr>
            </thead>
            <tbody>
              {groups.map(([g, w, c]) => (
                <tr key={g} className="border-b border-veil/20 align-baseline text-base leading-relaxed text-bone">
                  <th scope="row" className="py-3.5 font-display text-3xl font-normal leading-none text-crimson-2">{g}</th>
                  <td className="py-3.5 pr-4">{t(w)}</td>
                  <td className="py-3.5 text-mist">{t(c)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <h3 className="mt-9 text-lg font-semibold text-bone">{t("When should you order again?")}</h3>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-bone/85">{t("Take one brand of tea. The shop sells about 20 packets a day. The distributor needs 3 days to deliver, and the owner keeps 2 more days in hand because he is sometimes late. That is 5 days of 20 packets.")} <strong className="font-semibold text-crimson-2">{t("When 100 packets are left, he places the order.")}</strong> {t("Nobody has to guess in a festival week.")}</p>
          <h3 className="mt-7 text-lg font-semibold text-bone">{t("And what has not sold in 90 days?")}</h3>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-bone/85">{t("Make a list once a month. Sell it cheaper, give it back if the supplier agrees, or stop buying it. Many owners find their easiest cash here. For the rest, see")} <Link href="/topics/finance" className="font-semibold underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{t("business finance")}</Link>.</p>
        </div>
      </div>
    </section>
  );
}
