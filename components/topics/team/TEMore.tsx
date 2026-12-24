"use client";

import { useLanguage } from "@/app/i18n";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, CalendarCheck, ChartNoAxesColumn, Check, FileText, Hourglass, ListChecks, LogOut, MessageCircleWarning, Trophy, X } from "lucide-react";
import { Tile, useCycle } from "@/components/growth/GTop";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import Faq from "@/components/home/sections/Faq";
import { crimson, ember, gold, rose, silver, type Palette } from "@/components/home/sections/data";
import { EASE, SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { PlayerProvider, Screen } from "@/components/videos/Player";
import type { Video } from "@/components/videos/data";
import { teFaqs } from "./data";

const reasons = [
  { k: "Nobody told them what was expected", v: "Give a written role on day one." },
  { k: "They were shouted at in front of customers", v: "Correct people in private." },
  { k: "The salary came late, or was cut without a reason", v: "Pay on a fixed date, and explain every change." },
  { k: "Same work and same pay, for years", v: "Add a small raise or a new responsibility every year." },
  { k: "Every family member gave a different order", v: "Let one person give the instructions." },
  { k: "Good work was never noticed", v: "Say “well done” on the day they earn it." },
];

function Reason({ i, right = false }: { i: number; right?: boolean }) {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <motion.li {...rise(0.08 * (i % 3))} className={`border-t border-veil/15 pt-4 ${right ? "" : "lg:text-right"}`}>
      <h3 className="text-lg font-semibold leading-snug text-bone">{t(reasons[i].k)}</h3>
      <p className="mt-1.5 text-base leading-relaxed text-mist">{t(reasons[i].v)}</p>
    </motion.li>
  );
}

/* 7. Why good people leave: he stands in the middle of a red glow, with three real reasons on each side and what to do about each one. */
export function TEWhy() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Why good people leave")} className="relative isolate overflow-hidden pt-20 lg:pt-24">
      <div className="gutter text-center">
        <motion.p {...rise()} className="text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson-2">{t("Why good people leave")}</motion.p>
        <motion.h2 {...rise(0.05)} className="mx-auto mt-3 max-w-5xl font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide text-bone text-balance">{t("“₹2,000 More” Is Only the Last Push")}</motion.h2>
        <motion.p {...rise(0.1)} className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-mist">{t("Look for what happened in the months before. Most of these cost nothing to put right.")}</motion.p>
      </div>
      <div className="gutter mt-6 grid gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center">
        <motion.div {...rise(0, 40)} className="relative mx-auto h-80 w-full max-w-md sm:h-[26rem] lg:order-2 lg:h-[33rem] lg:max-w-none">
          <span aria-hidden className="absolute left-1/2 top-1/2 -z-10 size-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(229,19,43,0.5),rgba(229,19,43,0.14)_55%,transparent)] light:opacity-50" />
          <Image src="/images/sagar-blazer.webp" alt="Sagar Babar in a navy blazer and white shirt" fill sizes="(max-width: 1024px) 96vw, 42vw" quality={90} className="object-cover object-top [mask-image:linear-gradient(to_top,transparent_2%,black_35%)]" />
        </motion.div>
        <ul className="grid content-center gap-6 sm:grid-cols-3 lg:order-1 lg:grid-cols-1 lg:gap-9">{[0, 1, 2].map((i) => <Reason key={i} i={i} />)}</ul>
        <ul className="grid content-center gap-6 sm:grid-cols-3 lg:order-3 lg:grid-cols-1 lg:gap-9">{[3, 4, 5].map((i) => <Reason key={i} i={i} right />)}</ul>
      </div>
    </section>
  );
}

const abc: { l: string; k: string; tag: string; line: string; detail: string; chips: string[]; img: string; alt: string; pos: string; palette: Palette }[] = [
  { l: "A", k: "Keep it", tag: "Only you can do it", line: "Protect time for this work every day.", detail: "Customers, prices and people decide how the business does. If your day is full of small jobs, this is the work that suffers first.", chips: ["Your biggest customers", "Prices", "Hiring"], img: "sagar-about", alt: "Sagar Babar smiling, arms folded", pos: "50% 22%", palette: gold },
  { l: "B", k: "Write it down", tag: "Others could, with written steps", line: "Write the steps for one task a week, then hand that task over.", detail: "One page is enough. Ask somebody who has never done the job to follow it. Where they stop and ask you, the page needs one more line.", chips: ["Ordering stock", "Monthly bills", "Answering complaints"], img: "sagar-lounge", alt: "Sagar Babar sitting by a window", pos: "22% 30%", palette: ember },
  { l: "C", k: "Hand it over", tag: "Others could do it today", line: "Start here, and hand these over this month.", detail: "Choose one person for each task and use the four steps below. After two months, make the list again and compare the two.", chips: ["Deliveries", "Daily entries", "Packing", "Reminder calls"], img: "sagar-office-team", alt: "Sagar Babar in his office, with staff at their desks", pos: "88% 70%", palette: crimson },
];
const steps: { k: string; label: string; v: string; palette: Palette }[] = [
  { k: "I do, you watch", label: "First time", v: "Show the task once, and explain why each step matters.", palette: silver },
  { k: "We do it together", label: "Next few times", v: "They do it. You stand beside them.", palette: gold },
  { k: "You do, I check", label: "Alone", v: "You check only the result. Write the steps down now, so they stay if the person leaves.", palette: ember },
  { k: "You own it", label: "From then on", v: "They report the result. You step in only when the numbers go wrong.", palette: crimson },
];

/* 8. Delegation, from the home page: A, B and C are the large opening rows of Multi-Dimensional Expertise; the four steps are the big-number posters of How I Help. */
export function TEDelegate() {
  const { t } = useLanguage();
  const { reduced } = useRise();
  const [open, setOpen] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const openOnHover = (i: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(i), 110);
  };
  return (
    <section aria-label={t("Delegation")} className="pt-20 lg:pt-24">
      <SectionHeading kicker="Handing work over" title="What Can Leave Your Desk?" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("List every task you did last week and put A, B or C against each one.")}</p>} />
      <ol className="gutter" onPointerLeave={() => window.clearTimeout(timer.current)}>
        {abc.map((a, i) => {
          const on = open === i;
          const c = a.palette.accent;
          return (
            <li key={a.l} className="relative border-t border-veil/15 last:border-b" onPointerEnter={(e) => e.pointerType === "mouse" && openOnHover(i)}>
              <motion.span aria-hidden className="absolute inset-x-0 -top-px h-px origin-left" style={{ background: c }} initial={false} animate={{ scaleX: on ? 1 : 0 }} transition={{ duration: 0.7, ease: EASE }} />
              <h3>
                <button type="button" aria-expanded={on} aria-controls={`te-abc-${a.l}`} onClick={() => setOpen(i)} onFocus={() => setOpen(i)} className="flex w-full items-center gap-4 py-5 text-left sm:gap-8 sm:py-7">
                  <span className="w-10 shrink-0 font-display text-3xl leading-none transition-colors sm:w-14 sm:text-4xl" style={{ color: on ? c : "var(--mist)" }}>{a.l}</span>
                  <span className={`relative block min-w-0 flex-1 font-display text-[clamp(2rem,6vw,4.6rem)] uppercase leading-[0.9] tracking-wide transition-opacity ${on ? "" : "opacity-70"}`}>
                    <span className="text-outline block" style={{ WebkitTextStrokeColor: "color-mix(in oklab, var(--bone) 65%, transparent)" }}>{t(a.k)}</span>
                    <motion.span aria-hidden className="absolute inset-0 block text-crimson-2" initial={false} animate={{ clipPath: on ? "inset(-30% 0% -30% 0%)" : "inset(-30% 100% -30% 0%)" }} transition={{ duration: reduced ? 0 : 0.7, ease: EASE }}>{t(a.k)}</motion.span>
                  </span>
                  <motion.span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full border sm:size-14" initial={false} animate={{ rotate: on ? 45 : 0, borderColor: on ? c : "rgba(128,128,128,0.35)", backgroundColor: on ? c : "rgba(0,0,0,0)", color: on ? "#07070a" : "var(--bone)" }} transition={{ duration: 0.45, ease: EASE }}>
                    <ArrowUpRight className="size-5 sm:size-6" />
                  </motion.span>
                </button>
              </h3>
              <motion.div id={`te-abc-${a.l}`} inert={!on} className="overflow-hidden" initial={false} animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }} transition={{ duration: reduced ? 0 : 0.55, ease: EASE }}>
                <div className="flex flex-col gap-5 pb-8 md:flex-row md:items-center md:gap-10 md:pl-[5.5rem]">
                  <div className="relative aspect-[16/10] w-full max-w-md shrink-0 overflow-hidden rounded-xl ring-1 ring-white/15 lg:max-w-[27rem]">
                    <Image src={`/images/${a.img}.webp`} alt={a.alt} fill sizes="(max-width: 768px) 96vw, 760px" quality={90} className="object-cover" style={{ objectPosition: a.pos }} />
                  </div>
                  <div className="max-w-2xl">
                    <p className="inline-flex rounded px-2.5 py-1 text-sm font-bold text-[#0b0a0d]" style={{ background: c }}>{t(a.tag)}</p>
                    <p className="mt-3 text-xl font-medium leading-snug text-bone sm:text-2xl">{t(a.line)}</p>
                    <p className="mt-3 text-base leading-relaxed text-mist">{t(a.detail)}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {a.chips.map((x) => (
                        <li key={x} className="inline-flex items-center gap-1.5 rounded-full border border-veil/20 px-3 py-1.5 text-sm font-semibold text-bone"><Check className="size-3.5 text-crimson-2" strokeWidth={2.5} aria-hidden /> {t(x)}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </li>
          );
        })}
      </ol>
      <p className="gutter mt-12 max-w-4xl font-serif text-[clamp(1.6rem,3vw,2.5rem)] italic leading-[1.15] text-bone">{t("It fails when you say “you handle it” and take it back at the first mistake. Let go in four steps.")}</p>
      <ol className="rail gutter mt-4 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-2 overflow-x-auto pb-3 lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible">
        {steps.map((s, i) => (
          <motion.li key={s.k} className="group relative flex h-[330px] shrink-0 snap-start items-end sm:h-[400px]" initial={{ opacity: 0, x: reduced ? 0 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "0px -5% 0px 0px" }} transition={{ duration: 0.7, delay: reduced ? 0 : i * 0.08, ease: EASE }}>
            <span aria-hidden className="text-outline -mr-5 select-none font-display leading-[0.78] transition duration-500 group-hover:[-webkit-text-stroke-color:rgba(255,61,90,0.85)]" style={{ fontSize: "clamp(12rem, 17vw, 18rem)" }}>{i + 1}</span>
            <div className="relative z-10 h-[88%] w-[220px] min-w-0 overflow-hidden rounded-lg text-paper ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-white/30 lg:w-auto lg:flex-1 lg:shadow-[-12px_0_30px_rgba(0,0,0,0.6)]">
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"><PosterBackdrop palette={s.palette} /></div>
              <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-5">
                <p className="text-sm font-semibold text-paper/85">{t(s.label)}</p>
                <div>
                  <h3 className="font-display text-[1.9rem] leading-[0.92] tracking-wide sm:text-[2.1rem]">{t(s.k)}</h3>
                  <p className="mt-2 text-base leading-snug text-paper/85">{t(s.v)}</p>
                </div>
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

const agenda = [
  { tag: "Problem 1", text: "Monday deliveries were late. Ravi changes the route by Thursday." },
  { tag: "Problem 2", text: "Two bills had the wrong rate. Sunita checks every bill this week." },
  { tag: "Next week", text: "The new shelf can wait. We take only two problems at a time." },
];

/* 9. The weekly meeting: the tiles of "What You Get" on the growth page. The ten-minute part is the large tile with live examples; the monthly figures fill the rest. */
export function TEMeeting() {
  const { t } = useLanguage();
  const now = useCycle(agenda.length, 3400);
  const { reduced } = useRise();
  return (
    <section aria-label={t("A weekly team meeting")} className="pt-20 lg:pt-24">
      <SectionHeading kicker="Same day, same time, every week" title="Meet for 20 Minutes" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Most small businesses have no meeting, or a long one after something goes wrong. A short and fixed one saves you many interruptions. Look at the other five once a month.")}</p>} />
      <ul className="gutter grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
        <Tile palette={crimson} icon={ListChecks} title="10 minutes: two problems" text="Who will solve each one, and by which day. Leave the rest for next week." className="min-h-[26rem] sm:col-span-2 lg:col-span-6 lg:row-span-2">
          <div aria-hidden className="relative mt-6 h-40">
            <span className="absolute left-7 top-0 block h-20 w-full max-w-sm rounded-2xl bg-[#0f0b0d] opacity-45 ring-1 ring-white/20" />
            <AnimatePresence initial={false}>
              <motion.div key={now} className="absolute inset-x-0 top-[46px] max-w-sm rounded-2xl rounded-tl-sm bg-[#0f0b0d]/90 p-4 ring-1 ring-white/15" initial={{ opacity: 0, y: reduced ? 0 : 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.2 } }} transition={{ duration: 0.55, ease: EASE }}>
                <p className="text-sm font-bold text-[#ff3d5a]">{t(agenda[now].tag)}</p>
                <p className="mt-1 text-sm leading-snug text-paper">{t(agenda[now].text)}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </Tile>
        <Tile palette={gold} icon={ChartNoAxesColumn} title="5 minutes: last week" text="Sales, deliveries, complaints and collections." className="lg:col-span-3" delay={0.08} />
        <Tile palette={rose} icon={Trophy} title="5 minutes: one good thing" text="What went well, and who deserves the credit." className="lg:col-span-3" delay={0.14} />
        <Tile palette={ember} icon={LogOut} title="Every month: who left" text="If this number rises, something deeper is wrong. Every six months, sit with each person for a longer talk and ask what they want to learn next." className="sm:col-span-2 lg:col-span-6" delay={0.2} />
        <Tile palette={silver} icon={CalendarCheck} title="Salary paid on time" text="This is where trust starts." className="lg:col-span-3" delay={0.05} />
        <Tile palette={gold} icon={FileText} title="Tasks with written steps" text="How much of the business lives only in your head." className="lg:col-span-3" delay={0.1} />
        <Tile palette={crimson} icon={MessageCircleWarning} title="Complaints about staff" text="They show you where training is missing." className="lg:col-span-3" delay={0.15} />
        <Tile palette={ember} icon={Hourglass} title="Your hours on C tasks" text="Whether you are really handing work over." className="lg:col-span-3" delay={0.2} />
      </ul>
    </section>
  );
}

const pair: { h: string; t: string; items: string[]; note: string; palette: Palette }[] = [
  {
    h: "Your family",
    t: "Family brings trust that nobody else has. Trouble starts when two people give the staff different orders.",
    items: ["Each person has a defined role, like any employee.", "Each person draws a fixed salary. Nobody takes cash from the counter.", "One person has the last word on purchase, one on sales, one on accounts.", "You disagree in private, never in front of staff or customers."],
    note: "This matters most in the year a son, daughter or nephew joins.",
    palette: gold,
  },
  {
    h: "Your partner",
    t: "Friends begin with complete trust and no paper. Later one works more, one has put in more money, or one wants to leave.",
    items: ["How much each partner puts in, and how profit is shared.", "What each partner does, and for how many hours.", "How you decide, and what happens when you cannot agree.", "How a partner can leave, and how their share is valued."],
    note: "Write it before you start, and let a lawyer or CA read it.",
    palette: silver,
  },
];

/* 10. Family and partners: two tall posters side by side, the second one set lower. */
export function TEFamily() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Family members and partners")} className="pt-20 lg:pt-24">
      <SectionHeading kicker="The hardest people to manage" title="Family and Partners" />
      <div className="gutter grid gap-4 lg:grid-cols-2 lg:gap-6">
        {pair.map((p, i) => (
          <motion.div key={p.h} {...rise(i * 0.1, 50)} className={`relative isolate flex flex-col overflow-hidden rounded-2xl p-6 text-paper ring-1 ring-white/10 sm:p-9 ${i ? "lg:mt-16" : "lg:mb-16"}`}>
            <PosterBackdrop palette={p.palette} className="-z-10" />
            <h3 className="font-display text-[clamp(3rem,5.4vw,4.6rem)] leading-[0.9] tracking-wide" style={{ color: p.palette.accent }}>{t(p.h)}</h3>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-paper/90">{t(p.t)}</p>
            <ul className="mt-7 border-t border-white/20">
              {p.items.map((x) => (
                <li key={x} className="flex gap-4 border-b border-white/20 py-4 text-base leading-relaxed"><Check className="mt-1 size-4 shrink-0" strokeWidth={3} style={{ color: p.palette.accent }} aria-hidden /> {t(x)}</li>
              ))}
            </ul>
            <p className="mt-auto pt-6 text-base font-semibold">{t(p.note)}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const talks: { video: Video; name: string; t: string }[] = [
  { video: { id: "KmK1s3d32Gc", title: "Dr. Prasad Pradhaan on going from ₹1 crore to ₹1,000 crore", len: "45:21" }, name: "Dr. Prasad Pradhaan", t: "On taking a company from ₹1 crore to ₹1,000 crore. Listen for how the owner’s own job changes on the way." },
  { video: { id: "Th8L-mwMXKM", title: "Sunil Kulkarni on listing his company on the share market", len: "29:23" }, name: "Sunil Kulkarni", t: "The CEO of Fidel Softech built a company that works with Japan, and listed it on the share market." },
];

/* 11. Listen: two podcast covers of different sizes, the longer one large. */
export function TEListen() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Podcast conversations about teams")} className="pt-20 lg:pt-24">
      <SectionHeading kicker="Conversations That Matter" title="Two Talks on Growing a Company" />
      <PlayerProvider>
        <div className="gutter grid gap-8 lg:grid-cols-[minmax(0,7.4fr)_minmax(0,4.6fr)] lg:gap-10">
          {talks.map((x, i) => (
            <motion.div key={x.name} {...rise(i * 0.1, 40)} className={i ? "lg:self-end" : ""}>
              <Screen slot={`te-${i}`} video={x.video} small={i > 0} sizes={i ? "(max-width: 1024px) 100vw, 40vw" : "(max-width: 1024px) 100vw, 62vw"} />
              <h3 className="mt-4 font-display text-[clamp(2rem,2.8vw,2.6rem)] leading-none tracking-wide text-bone">{t(x.name)}</h3>
              <p className="mt-2 max-w-xl text-base leading-relaxed text-mist">{t(x.t)}</p>
            </motion.div>
          ))}
        </div>
      </PlayerProvider>
    </section>
  );
}

const checks = [
  "Every employee has a written role with clear tasks.",
  "Salaries are paid on the same date every month.",
  "New people get a planned first month, not only a tour.",
  "At least three regular tasks have written steps.",
  "We hold a short team meeting every week.",
  "I know the real reason the last two people left.",
  "Family members have defined roles and fixed salaries.",
  "My partnership, if I have one, has a written deed.",
  "One person can run the business for a day without calling me.",
  "I have talked to each employee about their growth in the last year.",
];
const mistakes = [
  "Hiring a relative because it is easier to say yes",
  "Hiring in a hurry because one person left",
  "Giving responsibility without the power to decide",
  "Correcting people in front of customers",
  "Paying late and expecting loyalty",
  "Doing their work yourself because it is faster",
  "Never writing anything down",
];

/* 12. Self-check: ten statements in two columns, and a crimson panel with seven mistakes beside them. */
export function TECheck() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Is your team working for you")} className="pt-20 lg:pt-24">
      <SectionHeading kicker="Ten statements" title="How Many Are True Today?" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Read them slowly. Take the first one that is not true, and work on only that one this month.")}</p>} />
      <div className="gutter grid gap-8 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-12">
        <ol className="grid content-start gap-x-8 sm:grid-cols-2">
          {checks.map((c, i) => (
            <motion.li key={c} {...rise((i % 2) * 0.06, 16)} className="flex items-center gap-5 border-t border-veil/15 py-4">
              <span aria-hidden className="w-10 shrink-0 font-display text-4xl leading-none text-crimson-2">{i + 1}</span>
              <span className="text-lg font-semibold leading-snug text-bone">{t(c)}</span>
            </motion.li>
          ))}
        </ol>
        <motion.div {...rise(0.1, 40)} className="rounded-2xl bg-crimson p-6 text-white sm:p-8">
          <h3 className="font-display text-[clamp(2.2rem,3vw,2.8rem)] leading-[0.92] tracking-wide">{t("Seven common mistakes")}</h3>
          <ul className="mt-5 space-y-3.5">
            {mistakes.map((m) => (
              <li key={m} className="flex gap-3 text-base font-medium leading-snug"><X className="mt-0.5 size-4 shrink-0" strokeWidth={3} aria-hidden /> {t(m)}</li>
            ))}
          </ul>
        </motion.div>
      </div>
      <motion.div {...rise()} className="gutter mt-10 grid gap-x-12 gap-y-6 sm:grid-cols-2">
        {[
          { k: "Hiring your first or second person?", v: "The Team Building module in Business 1.0 is enough to begin with. It is in Marathi, and it asks you to list your own tasks.", l: "Business 1.0, ₹999", h: "/courses/business-1.0" },
          { k: "Already managing a team?", v: "In the 6-month mentorship you can use your one-on-one time for one person or one role. The team then follows up every week on what you decided.", l: "See the mentorship", h: "/mentorship" },
        ].map((g) => (
          <div key={g.k} className="border-t border-veil/15 pt-5">
            <h3 className="text-lg font-semibold text-bone">{t(g.k)}</h3>
            <p className="mt-1.5 max-w-xl text-base leading-relaxed text-mist">{t(g.v)}</p>
            <Link href={g.h} className="group mt-3 inline-flex min-h-11 items-center gap-2 text-base font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 hover:text-crimson-2">{t(g.l)} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></Link>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

/* The site's standard FAQ. */
export function TEFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions about managing a team")} className="py-14 sm:py-20">
      <Faq items={teFaqs} kicker="Before you hire" title="Questions About Your Team" intro="First hires, family, pay and people who leave, answered simply." />
      <p className="gutter mt-6 text-base leading-relaxed text-mist">{t("The water supplier and the building materials shop on this page are made-up examples with round numbers.")}</p>
    </section>
  );
}
