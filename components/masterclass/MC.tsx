"use client";

import { photoAlt } from "@/lib/photo-alt";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useRise } from "@/components/mentorship/MT";
import { Screen } from "@/components/videos/Player";
import { mcFaqs, parts, session } from "./data";

/* 1. Hero: his teaching is the picture. The title is on the left, one of his own two-minute lessons plays on the right, and the facts of the session run along the bottom with the date first. */
export function MCHero() {
  const reduced = useReducedMotionPref();
  const { lang, t } = useLanguage();
  const rise = (delay: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });
  const facts = [
    { k: "Date", v: session ? session.date : "Not fixed yet", hot: !session },
    { k: "Duration", v: "About 90 minutes" },
    { k: "Language", v: "Marathi" },
    { k: "Place", v: session ? `${session.time}, ${session.where}` : "Online" },
    { k: "Fee", v: "Free" },
  ];
  return (
    <section aria-labelledby="mc-title" className="pt-28 lg:flex lg:min-h-[100svh] lg:flex-col lg:pt-24">
      <div className="gutter grid w-full gap-9 lg:flex-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12">
        <div>
          <motion.p {...rise(0)} lang={lang} className="flex items-center gap-3 text-base font-semibold text-crimson-2">
            <span aria-hidden className="h-px w-8 shrink-0 bg-crimson-2" />
            {t("With Sagar Babar")}
          </motion.p>
          <motion.h1 {...rise(0.08)} id="mc-title" className="mt-4 font-display text-[clamp(3.4rem,6vw,6rem)] leading-[0.88] tracking-wide text-bone">
            {t("Free Business Masterclass")} <span className="mt-1.5 block text-balance font-serif text-[0.56em] normal-case italic leading-[1.06] tracking-normal text-crimson-2">{t("in Marathi, for your next move")}</span>
          </motion.h1>
          <motion.p {...rise(0.16)} className="mt-5 max-w-lg text-base leading-relaxed text-bone/85">
            {t("The counter was busy all month, and the account is almost empty on the day the rent is due. Bring that problem. One evening on your idea, your price, your cash and your customers.")}
          </motion.p>
          <motion.div {...rise(0.24)} className="mt-6 flex flex-wrap gap-3">
            <Link href="/growth" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep">
              {t(session ? "GET THE JOINING LINK" : "HEAR THE DATE FIRST")} <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a href="#ninety-minutes" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-veil/25 px-7 text-sm font-bold tracking-[0.12em] text-bone transition hover:border-bone">
              {t("TRY IT NOW")} <ArrowDown className="size-4" aria-hidden />
            </a>
          </motion.div>
        </div>
        <motion.div {...rise(0.18)}>
          <Screen slot="mc-hero" video={parts[2].video} preload sizes="(max-width: 1024px) 100vw, 58vw" />
          <p className="mt-3 text-base text-mist"><span className="font-semibold text-bone">{t("See how he teaches.")}</span> {t("A two-minute lesson on cash flow, in Marathi.")}</p>
        </motion.div>
      </div>
      <motion.dl {...rise(0.3)} className="gutter mt-9 grid grid-cols-2 gap-x-6 pb-6 sm:grid-cols-3 lg:mt-6 lg:grid-cols-5 lg:pb-8">
        {facts.map((f) => (
          <div key={f.k} className={`border-t-2 py-3 ${f.hot ? "border-crimson-2" : "border-veil/20"}`}>
            <dt className="text-base text-mist">{t(f.k)}</dt>
            <dd className={`text-lg font-semibold leading-snug ${f.hot ? "text-crimson-2" : "text-bone"}`}>{t(f.v)}</dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}

const people = [
  { k: "You Have an Idea", v: "Or five, and no clear way to choose. You will learn how to test one on paying customers before you touch your savings.", img: "/images/women/tiffin.webp", pos: "38% 50%" },
  { k: "Your Business Is Stuck", v: "It pays the bills, and the turnover has looked the same for three years. You will see where the money leaks, and what to repair first.", img: "/images/msme/workshop.webp", pos: "42% 45%" },
  { k: "You Have a Job", v: "The salary pays the EMI, so courage alone is not enough. We talk about evenings, Sundays, and the numbers to check before you resign.", img: "/images/course-linkedin.webp", pos: "46% 15%" },
  { k: "You Work From Home", v: "If you charge for the cloth and forget your four hours, the price is too low. You will work out one that pays for you as well.", img: "/images/women/sewing.webp", pos: "50% 50%" },
];

/* 3. Who it is for: four tall photos of real work side by side, and one honest line about who should not come. */
export function MCWho() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Who the masterclass is for")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="Four kinds of people" title="Do You See Yourself Here?" />
      <ul className="gutter grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {people.map((p, i) => (
          <motion.li key={p.k} {...rise(i * 0.08, 40)} className="relative isolate flex min-h-[29rem] flex-col justify-end overflow-hidden rounded-2xl p-6 text-paper ring-1 ring-white/10 lg:min-h-[32rem]">
            <Image src={p.img} alt={photoAlt(p.img)} fill sizes="(max-width: 640px) 115vw, (max-width: 1024px) 90vw, 55vw" quality={90} style={{ objectPosition: p.pos }} className="-z-20 object-cover" />
            <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a] from-28% via-[#07070a]/75 via-50% to-transparent to-74%" />
            <h3 className="font-display text-[clamp(2.3rem,2.9vw,2.8rem)] leading-[0.92] tracking-wide">{t(p.k)}</h3>
            <p className="mt-2.5 text-base leading-snug text-paper/90 lg:min-h-[8.4rem]">{t(p.v)}</p>
          </motion.li>
        ))}
      </ul>
      <motion.p {...rise()} className="gutter mt-7 text-base leading-relaxed text-mist"><span className="block max-w-3xl"><span className="font-semibold text-bone">{t("Who should not come?")}</span> {t("Somebody who is looking for a quick income trick or a guaranteed result. What changes in your business afterwards depends on the work that you put in.")}</span></motion.p>
    </section>
  );
}

/* 4. Why it is free: two joined panels as wide as the time they stand for, ninety minutes of teaching and about three of selling. */
export function MCFree() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Why the masterclass is free")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="What do we get out of it?" title="Why Is This Free?" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("You are right to ask. Most owners in Maharashtra never learned pricing, cash or selling in their own language. After one evening you will know if this way of teaching suits you, before you spend a rupee.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="grid overflow-hidden rounded-2xl ring-1 ring-veil/10 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
          <div className="bg-ink-2 p-6 sm:p-10 lg:p-12">
            <p className="font-display text-[4.6rem] leading-none tracking-wide text-bone">{t("90 minutes")}</p>
            <h3 className="mt-2 text-xl font-semibold text-bone">{t("Teaching, and your questions")}</h3>
            <p className="mt-2 max-w-xl text-base leading-relaxed text-mist">{t("Nothing in this time depends on buying something. You leave with one page about your own business, whether you ever take a course or not.")}</p>
          </div>
          <div className="bg-crimson p-6 text-white sm:p-10">
            <p className="font-display text-[4.6rem] leading-none tracking-wide">+ 3</p>
            <h3 className="mt-2 text-xl font-semibold">{t("About the paid courses")}</h3>
            <p className="mt-2 text-base leading-relaxed">{t("At the very end, for people who want the full version. You can close the window before this.")}</p>
          </div>
        </div>
        <ul className="mt-9 grid gap-x-10 gap-y-7 lg:grid-cols-3">
          {[
            { k: "No card details.", v: "There is no fee today, and none tomorrow. If somebody asks you for money to attend, it is not us." },
            { k: "No clock that starts again.", v: "You will not see a timer here that begins from zero each time you open the page, or a “usual price” that never existed." },
            { k: "No invented numbers.", v: "The first session has not happened yet, so you will find no ratings and no “10,000 people attended” on this page." },
          ].map((x) => (
            <li key={x.k} className="border-t border-veil/20 pt-4 text-base leading-relaxed text-mist"><span className="block text-lg font-semibold leading-snug text-bone">{t(x.k)}</span><span className="mt-1.5 block">{t(x.v)}</span></li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}

/* 5. The teacher: his portrait on the right, four short facts as ruled lines, and one course learner's words. */
export function MCTeacher() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const facts = [
    ["Junnar", "He grew up here, and studied computer science at Pune University."],
    ["IBM", "About ten years, in the USA and the UK."],
    ["2014", "He co-founded Comsense Technologies. It now works with 100+ clients in five countries."],
    ["1,698", "People have enrolled in Business 1.0, the course behind this session."],
  ];
  return (
    <section aria-label={t("Who teaches the masterclass")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="The person on the screen" title="Taught by Somebody Who Runs One" />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
        <div>
          <dl>
            {facts.map(([k, v]) => (
              <motion.div key={k} {...rise(0, 16)} className="grid gap-x-8 gap-y-1 border-t border-veil/15 py-5 sm:grid-cols-[11rem_1fr] sm:items-center">
                <dt className="font-display text-[clamp(2.6rem,3.8vw,3.6rem)] leading-none tracking-wide text-bone">{t(k)}</dt>
                <dd className="text-lg leading-snug text-mist">{t(v)}</dd>
              </motion.div>
            ))}
          </dl>
          <motion.figure {...rise()} className="border-t border-veil/15 pt-7">
            <blockquote className="font-serif text-[clamp(1.6rem,2.5vw,2.2rem)] italic leading-[1.2] text-bone">{t("“The Marathi content made it easy to understand business problems and solutions.”")}</blockquote>
            <figcaption className="mt-3 text-base text-mist"><span className="font-semibold text-bone">{t("Rishikesh Mane")}</span>, {t("HR consultancy. He is speaking about a paid course, not about this masterclass.")}</figcaption>
          </motion.figure>
        </div>
        <motion.div {...rise(0.08, 40)} className="relative min-h-[24rem] overflow-hidden rounded-2xl max-lg:order-first sm:min-h-[30rem]">
          <Image src="/images/course-sales-marketing.webp" alt="Sagar Babar in a light blue blazer in a garden" fill sizes="(max-width: 1024px) 96vw, 50vw" quality={90} className="object-cover object-[50%_20%]" />
        </motion.div>
      </div>
    </section>
  );
}

const ready = [
  { k: "Last month’s sales", v: "One figure, from your book or your billing app. A rough one is fine." },
  { k: "One item, with its costs", v: "The bill for the material, the packing, and how long it takes to make or sell." },
  { k: "Who owes you money", v: "Names, amounts and dates. If this takes more than ten minutes to find, you have already learned something." },
  { k: "One question", v: "The thing you ask yourself at night. Write it in one line, so that you can type it quickly." },
];
const after = [
  { d: "The next day", v: "Do the first small part of your change before noon. One call is enough." },
  { d: "Day three", v: "Look at your page again. Cross out what was too big, and make it smaller." },
  { d: "Day seven", v: "Write down what happened, with a number if you can. Then choose the next change." },
];

/* 6. Before and after: a real desk on the left with what to keep ready beside it, and the seven days that follow as three columns below. */
export function MCReady() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("How to prepare, and the week after")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="On the table, next to the tea" title="Keep Four Things Ready" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("If you come with your own figures, you leave with answers about your own shop. If you only listen, you leave with notes about somebody else’s. None of these needs a computer.")}</p>} />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <motion.div {...rise(0, 40)} className="relative min-h-[20rem] overflow-hidden rounded-2xl sm:min-h-[26rem]">
          <Image src="/images/msme/calculator.webp" alt="A calculator and a receipt book on a desk of papers" fill sizes="(max-width: 1024px) 96vw, 70vw" quality={90} className="object-cover object-[50%_50%]" />
        </motion.div>
        <ul>
          {ready.map((r) => (
            <motion.li key={r.k} {...rise(0, 16)} className="border-t border-veil/15 py-5 first:border-t-0 first:pt-0">
              <h3 className="font-display text-[clamp(2.1rem,3vw,2.8rem)] leading-none tracking-wide text-bone">{t(r.k)}</h3>
              <p className="mt-1.5 max-w-xl text-base leading-relaxed text-mist">{t(r.v)}</p>
            </motion.li>
          ))}
        </ul>
      </div>
      <div className="gutter mt-12">
        <h3 className="font-serif text-[clamp(1.7rem,2.6vw,2.2rem)] italic leading-tight text-bone">{t("And in the seven days after it")}</h3>
        <ol className="mt-5 grid gap-x-10 gap-y-7 lg:grid-cols-3">
          {after.map((x) => (
            <li key={x.d} className="border-t-2 border-crimson-2 pt-4 text-base leading-relaxed text-mist"><span className="block text-xl font-semibold leading-snug text-bone">{t(x.d)}</span><span className="mt-1.5 block">{t(x.v)}</span></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const doubts = [
  { q: "I never studied business. Will I follow it?", a: "Yes. If you can run the budget of a house, you can follow this. Every point comes with an example from a shop, a home kitchen or a service." },
  { q: "My business is in a small town.", a: "In Chikhli or in Pune, you have to price above your cost, collect what people owe you, and keep the customers you have. The examples come from both." },
  { q: "What can one free session do?", a: "It can show you where to look first. It cannot replace months of work with somebody who knows your numbers. That is the mentorship." },
];

/* 7. Doubts: one crimson panel with three sentences in large serif, side by side. */
export function MCDoubts() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Doubts people have")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="What stops people" title="Three Honest Doubts" />
      <motion.div {...rise(0, 40)} className="gutter">
        <ul className="grid gap-x-12 gap-y-9 rounded-2xl bg-crimson p-6 text-white sm:p-10 lg:grid-cols-3 lg:p-12">
          {doubts.map((d) => (
            <li key={d.q} className="border-t border-white/40 pt-5">
              <h3 className="font-serif text-[clamp(1.7rem,2.5vw,2.2rem)] italic leading-[1.14] lg:min-h-[2.4em]">“{t(d.q)}”</h3>
              <p className="mt-3 text-base leading-relaxed">{t(d.a)}</p>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}

const ways = [
  { k: "Masterclass", price: "Free", rows: ["One evening, about 90 minutes", "Live and online", "One page about your business", "Seeing if his way of teaching suits you"], href: "/growth", cta: "Hear the date first", hot: true },
  { k: "Business 1.0", price: "₹999", rows: ["15 modules, about 3 hours", "Recorded, so any time you like", "Worksheets and a cash-flow Excel sheet", "Learning all the basics in order"], href: "/courses/business-1.0", cta: "See the course", hot: false },
  { k: "Mentorship", price: "By application", rows: ["Six months", "Six long sessions, and a call every week", "About 20 minutes on your numbers in each session", "Owners who need somebody to follow up"], href: "/mentorship", cta: "See the mentorship", hot: false },
];
const labels = ["How long", "How", "What you get", "Good for"];

/* 8. Three ways: the comparison of the courses page as three joined columns, the free one lit. */
export function MCCompare() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Masterclass, course and mentorship compared")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="If you cannot wait for the date" title="Three Ways to Learn This" />
      <div className="gutter">
        <ul className="grid overflow-hidden rounded-2xl ring-1 ring-veil/10 lg:grid-cols-3">
          {ways.map((w, i) => (
            <motion.li key={w.k} {...rise(i * 0.08)} className={`flex flex-col p-6 sm:p-9 ${w.hot ? "bg-crimson text-white" : i === 1 ? "bg-ink-2 text-bone" : "bg-ink-3 text-bone"}`}>
              <h3 className="font-display text-[clamp(2.5rem,3.8vw,3.6rem)] leading-none tracking-wide">{t(w.k)}</h3>
              <p className="mt-1.5 text-2xl font-bold">{t(w.price)}</p>
              <dl className="mb-7 mt-5">
                {w.rows.map((r, k) => (
                  <div key={r} className={`border-t py-3 lg:min-h-[5.4rem] ${w.hot ? "border-white/35" : "border-veil/15"}`}>
                    <dt className={`text-sm ${w.hot ? "" : "text-mist"}`}>{t(labels[k])}</dt>
                    <dd className="mt-0.5 text-lg font-semibold leading-snug">{t(r)}</dd>
                  </div>
                ))}
              </dl>
              <Link href={w.href} className={`mt-auto inline-flex min-h-12 items-center gap-2 self-start rounded-full px-6 text-base font-bold transition ${w.hot ? "bg-paper text-[#0b0a0d] hover:bg-white" : "border border-veil/30 text-bone hover:border-bone"}`}>{t(w.cta)} <ArrowRight className="size-4" aria-hidden /></Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* The site's standard FAQ. */
export function MCFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions about the masterclass")} className="pb-14 pt-24 sm:pb-20 lg:pt-32">
      <Faq items={mcFaqs} kicker="Date, fee and language" title="Questions Before You Come" intro="When it is, what it costs, and what happens to the things you type here." />
      <p className="gutter mt-6 text-base leading-relaxed text-mist"><span className="block max-w-4xl">{t("The five parts are a plan, and they may change before the first session. The owners in the examples are made up.")}</span></p>
    </section>
  );
}
