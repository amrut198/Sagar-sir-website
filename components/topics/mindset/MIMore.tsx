"use client";

import { useLanguage } from "@/app/i18n";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { Building2, FileCheck, MessagesSquare, NotebookPen, UserCheck, UserCog, UserPlus, Users, type LucideIcon } from "lucide-react";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { crimson, ember, gold, rose, silver, type Palette } from "@/components/home/sections/data";
import { RailButtons } from "@/components/home/sections/Rail";
import { EASE, SectionHeading, useFinePointer, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useRise } from "@/components/mentorship/MT";
import { Screen } from "@/components/videos/Player";
import { miFaqs } from "./data";

/* The rupee sign is missing from the serif font, so it is set in the body font. */
const rupee = (text: string) =>
  text.split("₹").flatMap((part, i) => (i ? [<span key={i} className="mr-[0.04em] font-sans text-[0.8em] not-italic">₹</span>, part] : [part]));

const wrote = [
  { k: "Why", v: "Food costs went up 12% this year." },
  { k: "What I expect", v: "I will sell 10% fewer thalis at most." },
  { k: "I will check on", v: "5 April" },
];
const found = [
  { k: "Before", n: "100", v: "₹12,000" },
  { k: "What he expected", n: "90", v: "₹12,150" },
  { k: "What happened", n: "94", v: "₹12,690" },
];

/* 6. Decisions: fast and slow as two joined panels, then one diary entry as a poster: him with the new price on the left, the day it was written and the day it was checked on the right. */
export function MIDecide() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Better decisions")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Dozens every day, a few that matter" title="Can You Undo It Next Week?" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Owners often spend three days on a small decision and three minutes on a big one, because the big one came with a deadline. Ask this question first and you will know how much time to give it.")}</p>} />
      <div className="gutter">
        <div className="grid overflow-hidden rounded-2xl lg:grid-cols-2">
          <motion.div {...rise(0, 30)} className="bg-ink-2 p-6 sm:p-10">
            <h3 className="font-display text-[clamp(2.4rem,4.4vw,4rem)] leading-[0.92] tracking-wide text-bone">{t("Yes. Decide today.")}</h3>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-mist">{t("A new item on the menu, a different opening time, a WhatsApp offer, a changed window display. If it does not work you can take it back next week, and trying it will teach you more than another meeting.")}</p>
          </motion.div>
          <motion.div {...rise(0.1, 30)} className="bg-crimson p-6 text-white sm:p-10">
            <h3 className="font-display text-[clamp(2.4rem,4.4vw,4rem)] leading-[0.92] tracking-wide">{t("No. Sleep on it.")}</h3>
            <p className="mt-4 max-w-lg text-base leading-relaxed">{t("A five-year rent agreement, a loan, a partner, a senior hire. Get the numbers on paper, ask one person who has nothing to gain from your answer, and give it a night. Never sign one of these in a bad week.")}</p>
          </motion.div>
        </div>
        <div className="mt-16 lg:mt-24">
          <motion.div {...rise()} className="grid gap-x-14 gap-y-3 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
            <h3 className="font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.92] tracking-wide text-bone">{t("Keep a Decision Diary")}</h3>
            <p className="max-w-xl text-base leading-relaxed text-mist">{t("Write four lines on the day you make an important decision, and open the same page a month later. Any notebook will do.")}</p>
          </motion.div>
          <motion.div {...rise(0, 40)} className="mt-7 grid overflow-hidden rounded-2xl ring-1 ring-veil/10 lg:mt-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="relative isolate flex min-h-[27rem] flex-col justify-end overflow-hidden p-6 text-paper sm:p-8">
              <Image src="/images/course-s4.webp" alt="Sagar Babar in a yellow T-shirt at his desk in the evening" fill sizes="(max-width: 1024px) 194vw, 115vw" quality={90} className="-z-20 object-cover object-[65%_50%]" />
              <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a] from-12% via-[#07070a]/75 via-36% to-transparent to-62%" />
              <p className="text-base font-semibold text-paper/90">{t("An example from a small restaurant")}</p>
              <p className="mt-1 font-display text-[clamp(3rem,4.7vw,4.6rem)] leading-[0.9] tracking-wide">{t("₹120 to ₹135")}</p>
              <p className="mt-2 text-base text-paper/90">{t("The new price of one thali")}</p>
            </div>
            <div className="bg-ink-2">
              <div className="p-6 sm:p-8 lg:px-10">
                <h4 className="font-display text-[clamp(2rem,2.8vw,2.6rem)] leading-none tracking-wide text-bone">{t("5 March")} <span className="font-serif text-[0.8em] normal-case italic tracking-normal text-mist">{t("he writes it down")}</span></h4>
                <dl className="mt-4">
                  {wrote.map((w) => (
                    <div key={w.k} className="grid gap-x-6 border-t border-veil/15 py-3 sm:grid-cols-[9.5rem_1fr] sm:items-baseline">
                      <dt className="text-base text-mist">{t(w.k)}</dt>
                      <dd className="text-lg font-semibold leading-snug text-bone">{t(w.v)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="border-t border-veil/15 bg-ink-3 p-6 sm:p-8 lg:px-10">
                <h4 className="font-display text-[clamp(2rem,2.8vw,2.6rem)] leading-none tracking-wide text-bone">{t("5 April")} <span className="font-serif text-[0.8em] normal-case italic tracking-normal text-mist">{t("he counts")}</span></h4>
                <dl className="mt-5 grid grid-cols-3 gap-x-3 sm:gap-x-6">
                  {found.map((f, i) => (
                    <div key={f.k}>
                      <dt className="text-sm max-sm:min-h-[2.75em] leading-snug text-mist sm:text-base">{t(f.k)}</dt>
                      <dd className="mt-2">
                        <span className={`block font-display text-[clamp(3rem,5vw,4.6rem)] leading-[0.85] tracking-wide ${i === 2 ? "text-crimson-2" : "text-bone"}`}>{f.n}</span>
                        <span className="mt-1 block text-sm text-mist">{t("thalis a day")}</span>
                        <span className="mt-1 block text-sm font-semibold text-bone sm:text-base">{f.v}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </motion.div>
          <motion.p {...rise()} className="mt-6 max-w-3xl text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("He was more afraid than he needed to be.")}</span> {t("Six customers in a hundred left, and the counter still takes in ₹690 more every day. Next time food costs rise, he will not wait a whole year. After ten entries like this one you will know if you are usually too careful or too hopeful, and no course can tell you that.")}</motion.p>
        </div>
      </div>
    </section>
  );
}

const week = [
  { h: 30, k: "Producing", v: "Cooking, making, fitting, delivering" },
  { h: 20, k: "Firefighting", v: "Urgent problems, staff absence, complaints" },
  { h: 12, k: "Admin", v: "Bills, bank, GST, paperwork" },
  { h: 6, k: "Selling", v: "Meetings, follow-ups, quotes" },
  { h: 2, k: "Planning", v: "Looking at numbers, learning, thinking ahead" },
];

/* 7. The week: a plain table of seventy hours, read from the largest number to the smallest, with him at his desk on the right. */
export function MIWeek() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Where your week goes")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="One restaurant owner, one week" title="Seventy Hours, Two for Planning" />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
        <div>
          <motion.p {...rise()} className="max-w-2xl text-base leading-relaxed text-mist">{t("Ask any owner and they will tell you they are very busy. Few can say with what. For one normal week, write down your time in simple blocks and sort it into five kinds of work. This is an example of what comes out.")}</motion.p>
          <motion.table {...rise(0, 30)} className="mt-6 w-full text-left">
            <caption className="sr-only">{t("Hours spent on five kinds of work in one week")}</caption>
            <thead className="sr-only">
              <tr><th scope="col">{t("Hours")}</th><th scope="col">{t("Kind of work")}</th></tr>
            </thead>
            <tbody>
              {week.map((w) => {
                const last = w.k === "Planning";
                return (
                  <tr key={w.k} className="border-t border-veil/15 last:border-b">
                    <td className={`w-24 py-3 font-display text-[clamp(3rem,4.6vw,4.2rem)] leading-none tracking-wide sm:w-32 ${last ? "text-crimson-2" : "text-bone"}`}>{w.h}</td>
                    <th scope="row" className="py-3 text-left font-normal">
                      <span className={`block text-lg font-semibold ${last ? "text-crimson-2" : "text-bone"}`}>{t(w.k)}</span>
                      <span className="block text-base leading-snug text-mist">{t(w.v)}</span>
                    </th>
                  </tr>
                );
              })}
            </tbody>
          </motion.table>
        </div>
        <motion.div {...rise(0.1, 40)} className="flex flex-col">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-auto lg:min-h-[24rem] lg:flex-1">
            <Image src="/images/course-canvas.webp" alt="Sagar Babar at an office desk with a laptop" fill sizes="(max-width: 1024px) 96vw, 48vw" quality={90} className="object-cover object-[50%_22%]" />
          </div>
          <p className="mt-5 text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("The list is uncomfortable, and that is why it helps.")}</span> {t("Two hours of planning in a week of seventy explains why the same problems keep coming back. This owner protects four hours a week for planning and hands over two kinds of admin work. Within three months there is less firefighting, because problems are noticed earlier.")}</p>
        </motion.div>
      </div>
    </section>
  );
}

const goals: { when: string; title: string; text: string; icon: LucideIcon; span: string }[] = [
  { when: "In three years", title: "400 students in two centres", text: "This is the picture he is working towards. It has a number in it, so on any day he can say how far away it is.", icon: Building2, span: "lg:col-span-3" },
  { when: "In three years", title: "He manages the class", text: "Today he teaches every batch himself. By then other teachers take most of them, and he looks after quality, parents and money.", icon: UserCog, span: "lg:col-span-3" },
  { when: "This quarter", title: "Reach 120 students", text: "A number he can count at the end of ninety days.", icon: Users, span: "lg:col-span-2" },
  { when: "This quarter", title: "Hire and train a second teacher", text: "The second centre cannot open while he is the only one who can teach.", icon: UserPlus, span: "lg:col-span-2" },
  { when: "This quarter", title: "Write lesson plans for two chapters", text: "With a written plan, a new teacher can take the same class the same way.", icon: NotebookPen, span: "lg:col-span-2" },
  { when: "This week", title: "Meet parents in two housing societies", text: "Most new admissions begin with a conversation like this one.", icon: MessagesSquare, span: "lg:col-span-2" },
  { when: "This week", title: "Interview two teachers", text: "Ask each of them to teach for ten minutes, and sit at the back.", icon: UserCheck, span: "lg:col-span-2" },
  { when: "This week", title: "Finish the first lesson plan", text: "One chapter, on paper, by Saturday.", icon: FileCheck, span: "lg:col-span-2" },
];

/* 8. Goals: the joined tiles of "How the Courses Are Built" on the courses page, two wide for three years, three for the quarter and three for this week. */
export function MIGoals() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Goals that guide the week")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="An example: a coaching class" title="From Three Years to This Tuesday" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("“₹1 crore turnover” does not tell you what to do on Tuesday morning. A goal starts to work when you can follow it down to this week.")}</p>} />
      <div className="gutter">
        <ol className="grid gap-px overflow-hidden rounded-2xl bg-veil/10 sm:grid-cols-2 lg:grid-cols-6">
          {goals.map((g, i) => (
            <motion.li key={g.title} {...rise((i % 3) * 0.06)} className={`group bg-ink-2 p-6 transition-colors duration-500 hover:bg-ink-3 sm:p-7 ${g.span}`}>
              <div className="flex items-center justify-between gap-4">
                <span className="font-display text-[2rem] leading-none tracking-wide text-crimson-2">{t(g.when)}</span>
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-veil/15 text-bone/80 transition-colors group-hover:border-crimson-2/50 group-hover:text-crimson-2">
                  <g.icon className="size-5" aria-hidden />
                </span>
              </div>
              <h3 className={`mt-5 font-semibold leading-snug text-bone ${i < 2 ? "text-xl sm:text-2xl" : "text-lg"}`}>{t(g.title)}</h3>
              <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-mist">{t(g.text)}</p>
            </motion.li>
          ))}
        </ol>
        <motion.p {...rise()} className="mt-6 max-w-3xl text-base leading-relaxed text-mist">{t("Read it from the bottom. Meeting parents this week brings the students for this quarter, and a trained teacher makes the second centre possible. Without that line from week to year, a busy owner spends every week on that week’s problems.")}</motion.p>
      </div>
    </section>
  );
}

const five = [
  "What did I expect to happen, and what happened?",
  "Which of my assumptions were wrong?",
  "Which warning signs did I see and ignore?",
  "What could I control, and what was outside my hands?",
  "What will I do differently next time, in one sentence?",
];

/* 9. A setback: a quiet conversation in a brick-walled room on the left with the advice under it, and five questions in large serif on the right. */
export function MISetback() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Learning from a setback")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="A lost customer, a bad hire, a product nobody bought" title="Write It Down Before You Forget" />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-14">
        <div>
          <motion.figure {...rise(0, 40)}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src="/images/gallery/people-11.webp" alt="Sagar Babar standing and listening to Kamlesh Patel, who is seated at his desk" fill sizes="(max-width: 1024px) 100vw, 50vw" quality={90} className="object-cover" />
            </div>
            <figcaption className="mt-3 text-sm text-mist">{t("Listening to Kamlesh Patel of Heartfulness")}</figcaption>
          </motion.figure>
          <motion.p {...rise()} className="mt-6 text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("When you have the answers, tell one person you trust.")}</span> {t("Saying it aloud takes away some of the shame, and it may save them from the same mistake.")}</motion.p>
        </div>
        <div>
          <motion.div {...rise()} className="space-y-4 text-base leading-relaxed text-mist">
            <p>{t("Every owner has setbacks. Many hide them, mostly because relatives and neighbours talk, and then nobody learns anything from the loss, including the owner.")}</p>
            <p>{t("Give it a few days, then sit down and answer these five. Short answers are fine. Be careful with the third one, because it is the easiest to skip.")}</p>
          </motion.div>
          <ol className="mt-6">
            {five.map((q, i) => (
              <motion.li key={q} {...rise(0, 20)} className="flex gap-5 border-t border-veil/15 py-4 last:border-b sm:gap-7">
                <span aria-hidden className="w-6 shrink-0 font-display text-[2.2rem] leading-none text-crimson-2">{i + 1}</span>
                <span className="font-serif text-[clamp(1.5rem,2.2vw,1.9rem)] italic leading-[1.2] text-bone">{t(q)}</span>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

const home = [
  { k: "Share the limit before you start.", v: "Tell them how much money is going in, and that the rest is safe. Explain the plan in ordinary words." },
  { k: "Give a short update every month.", v: "Sales, profit, what is going well and what worries you. Five minutes after dinner is enough." },
  { k: "Agree on what is not to be touched.", v: "The children’s education money, for example, and the evenings that belong to the family." },
  { k: "If they work with you, treat it as work.", v: "Give them a role and a fixed salary, the same as you would for anybody else." },
];

/* 10. Family: running text with bold openings on the left, and one month's message home as a large quotation on the right. */
export function MIFamily() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Talking to your family about the business")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="One person runs it, everyone lives with it" title="Tell Them Before They Ask" />
      <div className="gutter grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <motion.p {...rise()} className="text-base leading-relaxed text-mist">{t("In many Marathi homes a business is a family decision, even when one person runs it. Most of the tension comes from surprises: money moved without a word, a loan nobody knew about, long hours with no explanation.")}</motion.p>
          <ul className="mt-6 space-y-5">
            {home.map((h) => (
              <motion.li key={h.k} {...rise(0, 16)} className="text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t(h.k)}</span> {t(h.v)}</motion.li>
            ))}
          </ul>
        </div>
        <motion.figure {...rise(0.1, 30)} className="self-center">
          <blockquote className="font-serif text-[clamp(1.7rem,3vw,2.6rem)] italic leading-[1.2] text-bone">{rupee(t("“We sold ₹1.8 lakh this month and kept ₹42,000 after all costs. The new cook is good. I am worried about the rent, it goes up in June. We have not touched the six months we kept aside.”"))}</blockquote>
          <figcaption className="mt-5 text-base leading-relaxed text-mist">{t("An example of a monthly update. A family that knows the numbers has far more patience in a slow month than one that only sees your stress.")}</figcaption>
        </motion.figure>
      </div>
    </section>
  );
}

const ask = [
  { q: "Have you run a business yourself?", v: "Or have you only advised other people? Both can help, but you should know which one you are listening to." },
  { q: "What do you want to know about mine?", v: "Somebody who gives advice before asking for your numbers is guessing." },
  { q: "What do you not know about?", v: "A good mentor will answer this easily, and send you to someone else for it." },
  { q: "Will you decide for me?", v: "The right answer is no. They should push you to decide." },
];

/* 11. Mentor: four questions to ask, and under them two podcast talks side by side for a wider view. */
export function MIMentor() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const talks = [
    { video: { id: "C-20CxAVJwI", title: "Prathmesh Rane on business lessons from Shivaji Maharaj’s forts", len: "43:57" }, name: "Prathmesh Rane", t: "Business lessons from Shivaji Maharaj’s forts: why this hill, how food and water were stored, and who was trusted with what." },
    { video: { id: "c_7NsnEfHLU", title: "Sundeep Waslekar: from Maharashtra to global influence", len: "51:20" }, name: "Sundeep Waslekar", t: "From Maharashtra to global influence. A wider view, for a week when you feel buried in daily work." },
  ];
  return (
    <section aria-label={t("Finding a mentor who helps")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Before you follow anyone’s advice" title="Four Questions for a Mentor" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("A mentor helps when they have done something close to what you are trying to do, and when they will tell you what you do not want to hear. Ask me these questions too.")}</p>} />
      <dl className="gutter grid gap-x-14 lg:grid-cols-2">
        {ask.map((a, i) => (
          <motion.div key={a.q} {...rise((i % 2) * 0.08, 20)} className="border-t border-veil/15 py-7">
            <dt className="font-serif text-[clamp(1.6rem,2.6vw,2.2rem)] italic leading-[1.15] text-bone">“{t(a.q)}”</dt>
            <dd className="mt-2 max-w-xl text-base leading-relaxed text-mist">{t(a.v)}</dd>
          </motion.div>
        ))}
      </dl>
      <motion.p {...rise()} className="gutter text-base leading-relaxed text-mist"><span className="block max-w-3xl">{t("Even the best one does not replace your own effort. They help you see your blind spots sooner. If you want that in a fixed form, the")} <Link href="/mentorship" className="font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 hover:text-crimson-2">{t("6-month mentorship")}</Link> {t("has a monthly session and a review call every week.")}</span></motion.p>
      <div className="gutter mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:gap-x-10">
        {talks.map((x, i) => (
          <motion.div key={x.name} {...rise(i * 0.1, 40)}>
            <Screen slot={`mi-talk-${i}`} video={x.video} small sizes="(max-width: 640px) 100vw, 48vw" />
            <h3 className="mt-4 font-display text-[clamp(2rem,2.8vw,2.6rem)] leading-none tracking-wide text-bone">{t(x.name)}</h3>
            <p className="mt-2 max-w-xl text-base leading-relaxed text-mist">{t(x.t)}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const checks: { t: string; l: string; h: string; glyph: string; palette: Palette }[] = [
  { t: "I can list my risks one by one", l: "If not, write the list", h: "#fear", glyph: "Risk", palette: crimson },
  { t: "I know the most I am willing to lose", l: "If not, work out the limit", h: "#limit", glyph: "₹", palette: silver },
  { t: "I have a rule for leaving my job", l: "If not, set the rule", h: "#job", glyph: "Job", palette: gold },
  { t: "I look at my numbers every week", l: "If not, pick a time on Monday", h: "#habits", glyph: "Mon", palette: rose },
  { t: "I write down big decisions and check them", l: "If not, start the diary", h: "#decisions", glyph: "Diary", palette: ember },
  { t: "I know how my week is divided", l: "If not, log one week", h: "#week", glyph: "70", palette: crimson },
  { t: "I keep a few hours a week for planning", l: "If not, protect the hours", h: "#week", glyph: "Plan", palette: silver },
  { t: "My three-year picture connects to this week", l: "If not, join the three", h: "#goals", glyph: "3Y", palette: gold },
  { t: "I have looked at my last setback honestly", l: "If not, answer the five", h: "#setback", glyph: "5Q", palette: rose },
  { t: "My family understands the plan and the money", l: "If not, tell them tonight", h: "#family", glyph: "House", palette: ember },
];

/* The home page's Trusted Excellence row: posters on a sideways rail. The one under the pointer grows, its neighbours move aside, and a crimson line fills under each. */
function CheckRail() {
  const { t } = useLanguage();
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const [hovered, setHovered] = useState<number | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const active = fine && !reduced;
  return (
    <div className="group/rail relative">
      <div ref={rail} className="rail gutter overflow-x-auto scroll-px-[var(--gutter)] py-8 max-lg:snap-x max-lg:snap-mandatory">
        <ol className="flex w-max gap-3 sm:gap-4">
          {checks.map((c, i) => (
            <motion.li
              key={c.t}
              onHoverStart={() => setHovered(i)}
              onHoverEnd={() => setHovered(null)}
              className="group relative w-[78vw] shrink-0 snap-start sm:w-[44vw] lg:w-[max(17.5rem,24vw)]"
              initial={{ opacity: 0, y: reduced ? 0 : 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5% 0px" }}
              animate={{ x: active && hovered !== null && hovered !== i ? (i < hovered ? -14 : 14) : 0, scale: active && hovered === i ? 1.08 : 1, zIndex: hovered === i ? 10 : 1 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <a href={c.h} onFocus={() => setHovered(i)} onBlur={() => setHovered(null)} className="block rounded-lg">
                <span className="relative block aspect-video overflow-hidden rounded-lg ring-1 ring-white/10 transition duration-500 group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,61,90,0.6)]">
                  <span className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                    <PosterBackdrop palette={c.palette}>
                      <span aria-hidden className="absolute -right-2 -top-6 font-display text-[8rem] leading-none text-white/[0.07] sm:text-[9rem]">{t(c.glyph)}</span>
                    </PosterBackdrop>
                  </span>
                  <span className="absolute inset-0 flex flex-col justify-end p-4">
                    <span className="mb-1 text-[10px] font-bold uppercase tracking-[0.3em] text-[#ff3d5a]">{t("Statement")} {String(i + 1).padStart(2, "0")}</span>
                    <span className="text-balance font-display text-[1.7rem] leading-none tracking-wide text-paper transition-transform duration-500 group-hover:-translate-y-1 xl:text-3xl xl:leading-none">{t(c.t)}</span>
                    <span className="mt-1.5 text-sm text-paper/85 underline decoration-white/30 underline-offset-4 group-hover:decoration-white">{t(c.l)}</span>
                  </span>
                  <span aria-hidden className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full border border-white/40 bg-black/40 text-xs text-paper backdrop-blur transition duration-500 group-hover:scale-110 group-hover:border-paper group-hover:bg-paper group-hover:text-[#0b0a0d]">✓</span>
                </span>
                <span aria-hidden className="mt-2 block h-[3px] w-full overflow-hidden rounded bg-veil/15">
                  <motion.span className="block h-full origin-left bg-crimson" initial={{ scaleX: reduced ? 1 : 0.04 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, delay: reduced ? 0 : 0.3 + (i % 4) * 0.12, ease: EASE }} />
                </span>
              </a>
            </motion.li>
          ))}
        </ol>
      </div>
      <RailButtons rail={rail} />
    </div>
  );
}

const traps = [
  "Waiting until you feel fully ready. Nobody does.",
  "Copying somebody’s success without their circumstances.",
  "Taking every setback as proof that you are not a business person.",
  "Making big decisions in a bad week.",
  "Working harder without looking at what is not working.",
  "Hiding a problem from the family until it becomes a crisis.",
  "Watching one more motivational video when a small task is waiting.",
];

/* 12. Self-check: the home page's Trusted Excellence row with ten posters, each one a link to the section that fixes it, then seven traps as a paragraph list. */
export function MICheck() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Check your own thinking")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Ten statements" title="If It Is Not True, Do This" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Go along the row and stop at the first one that is not true for you. That is this week’s work, and the card takes you to it. Leave the rest for later.")}</p>} />
      <CheckRail />
      <div className="gutter mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
        <motion.h3 {...rise()} className="font-display text-[clamp(2.2rem,3.8vw,3.6rem)] leading-[0.95] tracking-wide text-bone">{t("Seven traps to watch for")}</motion.h3>
        <ul className="gap-x-12 sm:columns-2">
          {traps.map((x) => (
            <motion.li key={x} {...rise(0, 14)} className="mb-5 break-inside-avoid text-base leading-relaxed text-bone/90">{t(x)}</motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* The site's standard FAQ. */
export function MIFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions about mindset")} className="pb-14 pt-20 sm:pb-20 lg:pt-28">
      <Faq items={miFaqs} kicker="Fear, failure and time" title="Questions Owners Ask Quietly" intro="Starting again, leaving a job, and finding time to learn." />
      <p className="gutter mt-6 text-base leading-relaxed text-mist"><span className="block max-w-4xl">{t("The Thane savings, the thali price, the restaurant week, the coaching class and the monthly update are teaching examples. Duties and savings differ from one house to the next, so change the limits to suit yours.")}</span></p>
    </section>
  );
}
