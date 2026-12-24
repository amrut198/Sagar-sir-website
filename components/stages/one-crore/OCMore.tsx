"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { crimson, ember, gold, silver, type Palette } from "@/components/home/sections/data";
import { EASE, SectionHeading } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import PosterRail from "@/components/course-page/PosterRail";
import { useRise } from "@/components/mentorship/MT";
import { Screen } from "@/components/videos/Player";
import { ocFaqs } from "./data";

const dues = [
  { k: "One fixed day a week", v: "Every Tuesday morning, one person calls everybody who is late. It takes an hour, and it is the best-paid hour of the week." },
  { k: "An advance on new work", v: "Ask for 30 to 50 percent before you begin. Send the next bill when a part of the work is finished, and not at the very end." },
  { k: "Stop after thirty days late", v: "Give one polite warning, then pause the work. You may lose a client or two. Look at how much they owed you before you feel bad." },
];

/* 5. Dues: his photo as a poster with the stuck amount across it, joined to three rules on the right. */
export function OCDues() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Collect the money you are owed")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Before you look for a loan" title="Four Months of Salaries, Sitting With Clients" />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="grid overflow-hidden rounded-2xl ring-1 ring-veil/10 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
          <div className="relative isolate flex min-h-[27rem] flex-col justify-end overflow-hidden p-6 text-paper sm:p-9 lg:order-last">
            <Image src="/images/course-s4.webp" alt="Sagar Babar in a yellow T-shirt at his desk in the evening" fill sizes="(max-width: 1024px) 194vw, 130vw" quality={90} className="-z-20 object-cover object-[66%_50%]" />
            <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a] from-12% via-[#07070a]/75 via-36% to-transparent to-64%" />
            <p className="text-base font-semibold text-paper/90">{t("Bills the consultancy had sent, unpaid for over 60 days")}</p>
            <p className="mt-1 font-display text-[clamp(3.4rem,6vw,4.6rem)] leading-[0.9] tracking-wide">₹6,00,000</p>
            <p className="mt-2 max-w-md text-base leading-relaxed text-paper/90">{t("In a business of ₹45 lakh a year. The work was finished and the clients were happy. Nobody had asked for the money twice.")}</p>
          </div>
          <dl className="bg-ink-2 p-6 sm:p-9">
            {dues.map((d) => (
              <div key={d.k} className="border-t border-veil/15 py-5 first:border-t-0 first:pt-0 last:pb-0">
                <dt className="font-display text-[clamp(1.9rem,2.7vw,2.5rem)] leading-none tracking-wide text-bone">{t(d.k)}</dt>
                <dd className="mt-2 text-base leading-relaxed text-mist">{t(d.v)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </motion.div>
    </section>
  );
}

const lines: { k: string; m: string; t: string; palette: Palette; drop: string }[] = [
  { k: "Small functions", m: "8%", t: "Thirty percent of all the work. Late nights, extra transport, and almost none of the profit.", palette: silver, drop: "lg:mt-20" },
  { k: "Corporate lunches", m: "14%", t: "Smaller bills, but they come every week, and the kitchen can plan for them.", palette: gold, drop: "lg:mt-10" },
  { k: "Weddings", m: "22%", t: "The best margin. Only in the season, so they cannot carry the whole year alone.", palette: crimson, drop: "" },
];

/* 6. Margins: three rising posters, the home page's Who I Work With, one for each kind of work a caterer does. */
export function OCMargins() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Know the margin of each kind of work")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="A caterer in Pune, ₹70 lakh a year, an example" title="Which Work Pays for Your Team?" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Thin margins are fine while you do most of the work for free. They stop working when salaries begin. Find what is left from each kind of work, after staff and transport.")}</p>} />
      <ol className="gutter grid gap-4 text-paper lg:-mt-6 lg:grid-cols-3 lg:gap-5">
        {lines.map((l, i) => (
          <motion.li key={l.k} {...rise(i * 0.1, 50)} className={`relative flex min-h-[19rem] flex-col justify-end overflow-hidden rounded-2xl p-6 ring-1 ring-white/10 sm:p-8 ${l.drop}`}>
            <PosterBackdrop palette={l.palette} />
            <p className="relative font-display text-[clamp(3.8rem,6vw,4.6rem)] leading-[0.85] tracking-wide" style={{ color: l.palette.accent }}>{l.m}</p>
            <h3 className="relative mt-4 font-display text-[clamp(2rem,2.8vw,2.6rem)] leading-[0.95] tracking-wide">{t(l.k)}</h3>
            <p className="relative mt-2 text-base leading-relaxed text-paper/90 lg:min-h-[4.9rem]">{t(l.t)}</p>
          </motion.li>
        ))}
      </ol>
      <motion.p {...rise()} className="gutter mt-8 text-base leading-relaxed text-mist"><span className="block max-w-3xl"><span className="font-semibold text-bone">{t("What he did:")}</span> {t("he raised the minimum order for small functions and spent that time on companies that order lunch every week. Turnover went down a little for two months. Then it crossed the old figure, with more profit and fewer late nights.")}</span></motion.p>
    </section>
  );
}

/* 7. The big order: the joined panels of "Courses or Mentorship?" on the courses page. The same order, seen without a forecast and with one. */
export function OCOrder() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Plan the cash for a big order")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="An electrical contractor in Nagpur, an example" title="The Order That Could Stop Salaries" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Bigger customers pay later. He does ₹85 lakh a year and has just won an order of ₹30 lakh, to be paid in three parts over five months. Material alone costs ₹14 lakh, most of it in the first two months.")}</p>} />
      <div className="gutter">
        <div className="grid overflow-hidden rounded-2xl lg:grid-cols-2">
          <motion.div {...rise()} className="bg-ink-2 p-6 sm:p-10">
            <h3 className="font-display text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[0.92] tracking-wide text-bone">{t("He says yes and hopes")}</h3>
            <p className="mt-6 font-display text-[clamp(3.4rem,5.6vw,4.6rem)] leading-none tracking-wide text-crimson-2">{t("₹11 lakh short")}</p>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-mist">{t("in the second month. He finds out when the supplier calls. In the third month salaries are late, in the best year his business has had.")}</p>
          </motion.div>
          <motion.div {...rise(0.08)} className="bg-crimson p-6 text-white sm:p-10">
            <h3 className="font-display text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[0.92] tracking-wide">{t("He writes six months first")}</h3>
            <p className="mt-6 font-display text-[clamp(3.4rem,5.6vw,4.6rem)] leading-none tracking-wide">{t("15% advance")}</p>
            <p className="mt-3 max-w-lg text-base leading-relaxed">{t("He sees the gap before he signs. So he asks the developer for an advance, arranges a limit with his bank, and only then begins the work.")}</p>
          </motion.div>
        </div>
        <motion.p {...rise()} className="mt-6 max-w-3xl text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("You need only three columns:")}</span> {t("what will come in, what will go out, and what will be left at the end of each month. Fill it for the next six months. Before you accept a big order, add it to the sheet and see which month turns red. For the working, see")} <Link href="/topics/finance" className="font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 hover:text-crimson-2">{t("business finance")}</Link>.</motion.p>
      </div>
    </section>
  );
}

const week: { h: string; t: string; need: string; tag: string; palette: Palette }[] = [
  { h: "8", t: "Answering the same enquiries", need: "Needs you very little, once the answers are written down.", tag: "Give it away", palette: crimson },
  { h: "7", t: "Bills, entries and reminders", need: "Does not need you at all. It needs somebody careful.", tag: "Give it away", palette: crimson },
  { h: "6", t: "Preparing quotations", need: "Only the large orders need you. The rest follow the price list.", tag: "Next in line", palette: gold },
  { h: "22", t: "Doing the work itself", need: "Teach one part of it at a time. Check the result once a week.", tag: "Little by little", palette: silver },
  { h: "5", t: "Prices, people and big customers", need: "This is your real job, and it gets five hours.", tag: "Keep it", palette: ember },
];

/* 8. The first hire: the home page's How I Help rail. The giant outlined number is the hours one owner spent on that task last week. */
export function OCHire() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section aria-label={t("Who to hire first")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="One owner’s week, a sample" title="Fifteen Hours You Can Give Away" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Do not begin with a job title. Write down what you did last week, and hire for the work that takes the most time and needs the least of your judgement. The large number is the hours.")}</p>} />
      <ul className="rail gutter flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-2 overflow-x-auto pb-2">
        {week.map((w, i) => (
          <motion.li key={w.t} className="group relative flex h-[340px] shrink-0 snap-start items-end sm:h-[430px]" initial={{ opacity: 0, x: reduced ? 0 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "0px -5% 0px 0px" }} transition={{ duration: 0.7, delay: reduced ? 0 : i * 0.06, ease: EASE }}>
            <span className={`text-outline -mr-6 select-none font-display leading-[0.78] transition duration-500 [font-size:clamp(13rem,29vw,23rem)] sm:-mr-8 ${i < 2 ? "![-webkit-text-stroke-color:#e5132b]" : "group-hover:[-webkit-text-stroke-color:rgba(255,61,90,0.85)]"} ${w.h.length > 1 ? "tracking-[-0.05em]" : ""}`}>
              {w.h}
              <span className="sr-only"> {t("hours:")} </span>
            </span>
            <div className="relative z-10 h-[85%] w-[230px] overflow-hidden rounded-lg shadow-[-12px_0_30px_rgba(0,0,0,0.7)] ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-white/30 light:shadow-none sm:w-[270px]">
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                <PosterBackdrop palette={w.palette} />
              </div>
              <div className="absolute inset-0 flex flex-col justify-between p-5 text-paper">
                <span className={`w-fit rounded-full px-3 py-1 text-sm font-bold ${i < 2 ? "bg-crimson text-white" : "bg-black/40 ring-1 ring-white/25"}`}>{t(w.tag)}</span>
                <div>
                  <h3 className="font-display text-[1.9rem] leading-[0.94] tracking-wide sm:text-[2.2rem]">{t(w.t)}</h3>
                  <p className="mt-2.5 text-base leading-snug text-paper/85">{t(w.need)}</p>
                </div>
              </div>
            </div>
          </motion.li>
        ))}
      </ul>
      <div className="gutter mt-8 grid gap-x-12 gap-y-5 lg:grid-cols-2">
        <motion.p {...rise()} className="text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("The first two are one person.")}</span> {t("Somebody who is polite on the phone and careful with numbers can take both. Write the steps before they join, or your first month together will be spent answering their questions.")}</motion.p>
        <motion.p {...rise(0.08)} className="text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("Then check the work once a week, by its results.")}</span> {t("If you check every call, you have only added a second person to the same job. For writing down the steps, see")} <Link href="/topics/operations" className="font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 hover:text-crimson-2">{t("systems for a small business")}</Link>.</motion.p>
      </div>
    </section>
  );
}

const crore = [
  { n: "16 bills a day", who: "If you run a shop", sum: "The average bill is ₹2,000 and you are open 26 days a month. That is about 417 bills.", team: "People at the counter who can greet, suggest and bill without calling you. A bigger bill helps you more than a bigger crowd.", watch: "Watch the average bill", img: "/images/course-sales-marketing.webp", pos: "52% 16%" },
  { n: "8 projects a month", who: "If you are paid by the project", sum: "One project brings you ₹1 lakh. Eight or nine of them finish every month, all through the year.", team: "One person who follows up quotations and one who runs the sites. Two late projects in the same month will be felt in your bank account.", watch: "Watch the open quotations", img: "/images/course-canvas.webp", pos: "50% 22%" },
  { n: "33 regular clients", who: "If clients pay you every month", sum: "Each one pays ₹25,000. You do not need many new ones, as long as the old ones stay.", team: "Somebody whose only job is to look after the clients you already have. Losing three in a month means finding three only to stand still.", watch: "Watch who is about to leave", img: "/images/course-business-1.webp", pos: "45% 24%" },
];

/* 9. One crore: the stacking cards of the courses page. The same yearly figure as three different businesses, each with its sum, its team and his poster. */
export function OCCrore() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("What ₹1 crore means in a month")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="₹8.3 lakh a month" title="What Does ₹1 Crore Look Like?" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("“I want to reach one crore” does not tell anybody what to do tomorrow. Divide it by your own average bill. These are three very different businesses, and each one needs a different team.")}</p>} />
      <ol className="gutter space-y-6">
        {crore.map((c, i) => (
          <li key={c.n} className="lg:sticky" style={{ top: `${6 + i * 1.1}rem` }}>
            <motion.article {...rise(0, 40)} className="grid overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-veil/10 lg:min-h-[26rem] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <div className="flex flex-col p-6 sm:p-9">
                <p className="text-base text-mist"><span className="mr-2 font-display text-2xl leading-none text-crimson-2">{String(i + 1).padStart(2, "0")}</span>{t(c.who)}</p>
                <h3 className="mt-3 font-display text-[clamp(2.8rem,5vw,4.6rem)] leading-[0.9] tracking-wide text-bone">{t(c.n)}</h3>
                <dl className="mt-auto grid gap-6 border-t border-veil/15 pt-6 max-lg:mt-6 sm:grid-cols-2">
                  <div>
                    <dt className="text-base font-semibold text-bone">{t("The sum")}</dt>
                    <dd className="mt-1.5 text-base leading-relaxed text-mist">{t(c.sum)}</dd>
                  </div>
                  <div>
                    <dt className="text-base font-semibold text-crimson-2">{t("The team you need")}</dt>
                    <dd className="mt-1.5 text-base leading-relaxed text-bone/90">{t(c.team)}</dd>
                  </div>
                </dl>
              </div>
              <div className="relative isolate h-64 overflow-hidden sm:h-80 lg:h-auto">
                <Image src={c.img} alt={photoAlt(c.img)} fill sizes="(max-width: 1024px) 96vw, 45vw" quality={90} style={{ objectPosition: c.pos }} className="-z-20 object-cover" />
                <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a]/90 to-transparent to-45%" />
                <p className="absolute inset-x-6 bottom-5 font-serif text-[1.7rem] italic leading-tight text-paper">{t(c.watch)}</p>
              </div>
            </motion.article>
          </li>
        ))}
      </ol>
      <p className="gutter mt-7">
        <Link href="/stages/1-to-2-crore" className="group inline-flex min-h-11 items-center gap-2 text-base font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 hover:text-crimson-2">
          {t("Already past ₹1 crore? Go to stage 4")} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </p>
    </section>
  );
}

const plan = [
  { when: "Month 1", k: "See Clearly", jobs: ["Write the margin of each kind of work", "List everybody who owes you, and call the oldest", "Raise the price of the weakest line, or stop it"], img: "/images/sagar-lounge.webp", pos: "22% 50%" },
  { when: "Month 2", k: "Hand Over One Call", jobs: ["Write the questions and the ten answers", "Sit beside your team member for the first twenty calls", "Fill the monthly table and a six-month cash sheet"], img: "/images/course-linkedin.webp", pos: "42% 32%" },
  { when: "Month 3", k: "Give Away Ten Hours", jobs: ["Hire one person, or hand over one full task", "Write the steps for the five jobs you repeat most", "Take two days off and see what breaks"], img: "/images/course-bundle.webp", pos: "36% 48%" },
];
const day90 = ["Your overall margin", "Sales closed by somebody else", "Money owed for over 60 days", "Hours you worked last week"];

/* 10. Ninety days: the home page's Our Courses track. Three large posters, one for each month, and a last card with the four numbers to compare. */
export function OCPlan() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("A 90-day plan")} className="pt-20 lg:pt-10">
      <PosterRail
        kicker="One thing a month"
        title="Your Next Ninety Days"
        intro="Three months, three jobs in each. Do them in this order, because every month makes the next one easier. Do not begin month two until the first three jobs are finished."
        label="month"
        slides={plan.map((m) => (
          <article key={m.when} className="group relative h-[33rem] w-[84vw] shrink-0 overflow-hidden rounded-2xl text-paper ring-1 ring-white/10 transition-shadow duration-500 hover:ring-white/25 sm:w-[62vw] lg:h-[68vh] lg:w-[44vw] xl:w-[40vw]">
            <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]">
              <Image src={m.img} alt={photoAlt(m.img)} fill sizes="(max-width: 1024px) 96vw, 50vw" quality={90} draggable={false} className="object-cover" style={{ objectPosition: m.pos }} />
            </div>
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] from-20% via-[#07070a]/80 via-48% to-black/5 to-80%" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
              <p className="font-serif text-2xl italic">{t(m.when)}</p>
              <h3 className="mt-1 font-display text-[clamp(2.2rem,min(4.2vw,7vh),3.8rem)] leading-[0.9] tracking-wide">{t(m.k)}</h3>
              <ol className="mt-4">
                {m.jobs.map((j, k) => (
                  <li key={j} className="flex items-baseline gap-3 border-t border-white/20 py-2.5 text-base leading-snug"><span aria-hidden className="w-4 shrink-0 font-display text-xl leading-none text-[#ff3d5a]">{k + 1}</span>{t(j)}</li>
                ))}
              </ol>
            </div>
          </article>
        ))}
        outro={
          <div className="flex h-[33rem] w-[84vw] shrink-0 flex-col justify-end rounded-2xl bg-crimson p-5 text-white sm:w-[50vw] sm:p-7 lg:h-[68vh] lg:w-[30vw]">
            <h3 className="font-display text-[clamp(3.4rem,5.4vw,4.6rem)] leading-[0.88] tracking-wide">{t("Day 90")}</h3>
            <p className="mt-2 text-base font-semibold leading-snug">{t("Compare these four with day 1.")}</p>
            <ul className="mt-4">
              {day90.map((d) => (
                <li key={d} className="border-t border-white/35 py-2.5 text-base leading-snug">{t(d)}</li>
              ))}
            </ul>
          </div>
        }
      />
    </section>
  );
}

const slow = [
  "Turnover is going up, and the bank balance is not.",
  "You borrow to pay salaries or suppliers.",
  "Complaints went up after the last person joined.",
  "One customer is more than a third of your sales.",
  "You have not had one full day off in two months.",
];

/* 11. Slow down: five warning signs as a ruled list, beside a founder who took his company to the share market. */
export function OCSlow() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Signs that you should slow down")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="If two of these are true" title="Slow Down for Three Months" />
      <div className="gutter grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <ul>
            {slow.map((s) => (
              <motion.li key={s} {...rise(0, 16)} className="border-t border-veil/15 py-4 text-lg font-semibold leading-snug text-bone last:border-b">{t(s)}</motion.li>
            ))}
          </ul>
          <motion.p {...rise()} className="mt-5 text-base leading-relaxed text-mist">{t("These usually mean that the growth is ahead of the way you work. Do not push sales for one quarter. Fix the margins, the cash sheet and the written steps, and then push again. For now, also forget about investors, a big brand campaign, and copying what a ₹50 crore company does.")}</motion.p>
        </div>
        <motion.div {...rise(0.1, 40)}>
          <Screen slot="oc-sunil" video={{ id: "Th8L-mwMXKM", title: "Sunil Kulkarni on listing his company on the share market", len: "29:23" }} sizes="(max-width: 1024px) 100vw, 48vw" />
          <h3 className="mt-4 font-display text-[clamp(2rem,2.8vw,2.6rem)] leading-none tracking-wide text-bone">{t("Sunil Kulkarni sells to Japan")}</h3>
          <p className="mt-2 max-w-xl text-base leading-relaxed text-mist">{t("The CEO of Fidel Softech built a company that works with Japanese clients, and listed it on the share market. While you listen, ask what would have to change before such a demanding client could trust your team without you.")}</p>
        </motion.div>
      </div>
    </section>
  );
}

/* 12. The course: his bundle poster on the left with the price over it, what helps at this stage on the right, and a learner who runs an HR consultancy. */
export function OCCourse() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("The Ultimate Business Bundle")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="For this stage" title="Three Courses for One Problem" />
      <div className="gutter">
        <motion.div {...rise(0, 40)} className="grid overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-veil/10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="relative isolate flex min-h-[24rem] flex-col justify-end overflow-hidden p-6 text-paper sm:p-9">
            <Image src="/images/course-bundle.webp" alt="Sagar Babar in a blue suit, sitting by a window above the city" fill sizes="(max-width: 1024px) 96vw, 48vw" quality={90} className="-z-20 object-cover object-[36%_30%]" />
            <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a] via-[#07070a]/70 via-34% to-transparent to-65%" />
            <h3 className="font-display text-[clamp(2.3rem,3.6vw,3.4rem)] leading-[0.9] tracking-wide">{t("Ultimate Business Bundle")}</h3>
            <p className="mt-2 text-lg font-bold">₹3,499 <span className="text-base font-normal text-paper/80">{t("for all three, ₹4,497 if you buy them one by one")}</span></p>
          </div>
          <div className="flex flex-col items-start p-6 sm:p-9">
            <dl className="w-full">
              {[
                { k: "Sales & Marketing", v: "The funnel, objections, follow-up and the daily sales report. This is the part you need first." },
                { k: "Business 1.0", v: "Team Building and Cash Flow, with the Excel sheet for your six-month forecast." },
                { k: "Business Canvas", v: "One page to decide which customers and which kind of work you will keep." },
              ].map((c) => (
                <div key={c.k} className="border-t border-veil/15 py-4 first:border-t-0 first:pt-0">
                  <dt className="text-lg font-semibold text-bone">{t(c.k)}</dt>
                  <dd className="mt-1 text-base leading-relaxed text-mist">{t(c.v)}</dd>
                </div>
              ))}
            </dl>
            <Link href="/courses/ultimate-business-bundle" className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep">{t("SEE THE BUNDLE")} <ArrowRight className="size-4" aria-hidden /></Link>
            <p className="mt-4 text-base leading-relaxed text-mist">{t("Need only the selling part?")} <Link href="/courses/sales-marketing" className="font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 hover:text-crimson-2">{t("Sales & Marketing is ₹2,999")}</Link>.</p>
          </div>
        </motion.div>
        <motion.figure {...rise()} className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
          <Image src="/images/avatar-rishikesh.webp" alt="Rishikesh Mane, course learner" width={112} height={112} quality={90} className="size-20 shrink-0 rounded-full object-cover sm:size-24" />
          <div>
            <blockquote className="max-w-4xl font-serif text-[clamp(1.5rem,2.4vw,2.1rem)] italic leading-[1.2] text-bone">{t("“Sagar Sir’s course provided clear guidance for my HR consultancy. The Marathi content made it easy to understand business problems and solutions.”")}</blockquote>
            <figcaption className="mt-2 text-base text-mist"><span className="font-semibold text-bone">{t("Rishikesh Mane")}</span>, {t("HR consultancy, Pune. The consultancy in the example above is not his.")}</figcaption>
          </div>
        </motion.figure>
      </div>
    </section>
  );
}

/* The site's standard FAQ. */
export function OCFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions at the ₹10 lakh to ₹1 crore stage")} className="pb-14 pt-20 sm:pb-20 lg:pt-28">
      <Faq items={ocFaqs} kicker="People, loans and branches" title="Questions Growing Owners Ask" intro="Handing over, hiring, borrowing and opening a second branch." />
      <p className="gutter mt-6 text-base leading-relaxed text-mist"><span className="block max-w-4xl">{t("The HR consultancy, the caterer, the contractor and the owner’s week on this page are made-up examples with simple numbers. Take your CA’s advice before you borrow.")}</span></p>
    </section>
  );
}
