"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { crimson, gold } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { EASE, SectionHeading } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useRise } from "@/components/mentorship/MT";
import { areas, desk, msFaqs, program } from "./data";

/* 5. The handover: fourteen jobs on the owner's desk and four people to take them. The room gets brighter as the desk clears. */
export function MSDesk() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  const [given, setGiven] = useState<string[]>([]);
  const jobs = desk.people.flatMap((p) => p.tasks.map((t) => ({ t, who: p.who })));
  const left = jobs.filter((j) => !given.includes(j.who));
  const clear = left.length === 0;
  const toggle = (w: string) => setGiven((g) => (g.includes(w) ? g.filter((x) => x !== w) : [...g, w]));
  return (
    <section aria-label={t("Build a second line")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Build your second line" title="Clear Your Desk" aside={<p className="max-w-sm text-base leading-relaxed text-mist">{t("Four people, each with one clear area. Hand it over and see what is left for you.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative isolate overflow-hidden rounded-3xl bg-[#0a0705] text-paper ring-1 ring-white/10">
          <div aria-hidden className="absolute inset-0 -z-10 lg:left-[46%]">
            <Image src={desk.img} alt={photoAlt(desk.img)} fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover object-[50%_74%] transition-[filter] duration-1000 max-lg:opacity-40 lg:[mask-image:linear-gradient(to_right,transparent,black_30%)]" style={{ filter: `brightness(${0.4 + given.length * 0.2})` }} />
          </div>
          <div className="flex min-h-[25rem] flex-col p-5 sm:p-8 lg:min-h-[23rem] lg:w-[60%] lg:p-10">
            <p aria-live="polite" className="font-serif text-2xl italic text-[#d9b46a]">{clear ? t("Nothing is waiting for you") : t("{n} jobs waiting for you").replace("{n}", String(left.length))}</p>
            {clear ? (
              <motion.div initial={{ opacity: 0, y: reduced ? 0 : 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }} className="mt-3">
                <p className="font-display text-[clamp(3rem,4.6vw,4.6rem)] leading-[0.9] tracking-wide">{t("Take the week off")}</p>
                <p className="mt-4 max-w-md text-base leading-relaxed text-paper/90">{t("Each of them needs a clear area, a rupee limit to decide alone, a monthly review with you, and pay that grows with the business.")}</p>
                <button type="button" onClick={() => setGiven([])} className="mt-5 inline-flex min-h-11 items-center gap-2 text-base font-bold underline decoration-white/50 underline-offset-4 hover:decoration-white">
                  <RotateCcw className="size-4" aria-hidden /> {t("Put it all back")}
                </button>
              </motion.div>
            ) : (
              <ul className="mt-5 flex flex-wrap content-start gap-2.5">
                <AnimatePresence mode="popLayout">
                  {left.map((j) => (
                    <motion.li key={j.t} layout={!reduced} exit={{ opacity: 0, y: reduced ? 0 : 70, scale: 0.9 }} transition={{ duration: reduced ? 0 : 0.4, ease: EASE }} className="rounded-full bg-paper px-4 py-2.5 text-base font-bold text-[#0b0a0d]">
                      {t(j.t)}
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2 p-2 lg:grid-cols-4">
            {desk.people.map((p) => {
              const on = given.includes(p.who);
              return (
                <button key={p.who} type="button" aria-pressed={on} onClick={() => toggle(p.who)} className={`rounded-2xl p-4 text-left transition-colors duration-300 lg:p-5 ${on ? "bg-crimson text-white" : "bg-black/70 text-paper ring-1 ring-inset ring-white/15 hover:bg-white/10"}`}>
                  <span className="block font-display text-[clamp(1.9rem,2.8vw,2.7rem)] leading-[0.9] tracking-wide">{t(p.who)}</span>
                  <span className="mt-2 flex items-center gap-2 text-sm font-semibold">
                    {on ? <Check className="size-4" strokeWidth={3} aria-hidden /> : <ArrowRight className="size-4" aria-hidden />}
                    {t(on ? "Has your {n} jobs" : "Hand over {n} jobs").replace("{n}", String(p.tasks.length))}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* 6. Why him: his own office, and two builders of large companies he has met. Captions say only what the photos show. */
export function MSWhy() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const met = [
    { src: "/images/gallery/people-03.webp", name: "Deepak Parekh", org: "Banker, HDFC", pos: "50% 30%" },
    { src: "/images/gallery/people-10.webp", name: "Anand Deshpande", org: "Founder, Persistent Systems", pos: "50% 45%" },
  ];
  return (
    <section aria-label={t("Why Sagar Babar")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Your coach" title="He Runs One Himself" />
      <div className="gutter grid grid-cols-2 gap-3 text-paper lg:grid-cols-[2.3fr_1fr_1fr]">
        <motion.div {...rise(0, 40)} className="relative isolate col-span-2 flex min-h-[34rem] flex-col justify-end overflow-hidden rounded-3xl p-5 sm:p-8 lg:col-span-1 lg:min-h-[min(36rem,74vh)] lg:p-10">
          <Image src="/images/sagar-office-team.webp" alt="Sagar Babar in the office, with the team at work behind" fill sizes="(max-width: 1024px) 144vw, 70vw" quality={90} className="-z-20 object-cover object-[27%_0%] lg:object-[40%_10%]" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a] from-15% via-[#07070a]/75 via-45% to-transparent to-70%" />
          <h3 className="font-display text-[clamp(2.4rem,4.4vw,4.6rem)] leading-[0.9] tracking-wide">{t("100+ clients in five countries")}</h3>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-paper/90">{t("Sagar co-founded Comsense Technologies in 2014. At that size, written processes, monthly reports and clear limits do the checking. Your unit in Bhosari or your trading firm in Nashik needs the same three habits, in a smaller size.")}</p>
        </motion.div>
        {met.map((m, k) => (
          <motion.figure key={m.name} {...rise(0.1 + k * 0.1, 40)} className="relative isolate min-h-[19rem] overflow-hidden rounded-3xl">
            <Image src={m.src} alt={`Sagar Babar with ${m.name}`} fill sizes="(max-width: 1024px) 50vw, 28vw" quality={90} style={{ objectPosition: m.pos }} className="-z-20 object-cover" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 to-transparent to-45%" />
            <figcaption className="absolute inset-x-0 bottom-0 p-4 lg:p-6">
              <span className="block font-serif text-lg italic text-[#d9b46a]">{t("With")}</span>
              <span className="block font-display text-[clamp(1.6rem,2.3vw,2.3rem)] leading-[0.92] tracking-wide">{t(m.name)}</span>
              <span className="mt-1 block text-sm text-paper/85">{t(m.org)}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}

/* 7. What the six months cover: six tall frames hung at two heights. On phones they swipe. */
export function MSAreas() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("What we work on in six months")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="On your own numbers" title="What We Fix in Six Months" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("We do not work on everything at once. The first session shows which of these six is costing you the most, and that one comes first.")}</p>} />
      <ul className="rail gutter flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-6 lg:overflow-visible lg:pb-10">
        {areas.map((a, k) => (
          <motion.li key={a.title} {...rise(k * 0.07, 50)} className="w-[62vw] shrink-0 snap-start sm:w-[36vw] lg:w-auto">
            <div className={`group relative isolate flex h-[25rem] flex-col justify-end overflow-hidden rounded-2xl p-5 text-paper lg:h-[min(29rem,58vh)] ${k % 2 ? "lg:translate-y-10" : ""}`}>
              <Image src={a.img} alt={photoAlt(a.img)} fill sizes="(max-width: 1024px) 80vw, 40vw" style={{ objectPosition: a.pos }} className="-z-20 object-cover transition-transform duration-1000 ease-out group-hover:scale-105" />
              <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black from-10% via-black/60 via-45% to-transparent" />
              <h3 className="font-display text-[clamp(2.1rem,2.7vw,2.8rem)] leading-[0.92] tracking-wide">{t(a.title)}</h3>
              <p className="mt-2 text-base leading-snug text-paper/90 lg:min-h-[4.2rem]">{t(a.text)}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

/* 8. The program, with the words of a learner who runs an agency. */
export function MSProgram() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("The six-month mentorship")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Small batch, by application" title="The 6-Month Mentorship" />
      <div className="gutter grid gap-3 text-paper lg:grid-cols-[1.25fr_1fr]">
        <motion.div {...rise(0, 40)} className="relative overflow-hidden rounded-3xl p-5 ring-1 ring-white/10 sm:p-10">
          <PosterBackdrop palette={crimson} />
          <ul className="relative">
            {program.map((p) => (
              <li key={p.unit} className="grid grid-cols-[5rem_1fr] items-center gap-x-4 border-b border-white/20 py-5 first:pt-0 sm:grid-cols-[7.5rem_1fr]">
                <span className="font-display text-[4.6rem] leading-[0.85]">{p.n}</span>
                <span>
                  <span className="block font-display text-[clamp(1.7rem,2.6vw,2.4rem)] leading-[0.95] tracking-wide">{t(p.unit)}</span>
                  <span className="mt-1 block text-base leading-snug text-paper/90">{t(p.text)}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="relative mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/mentorship" className="inline-flex min-h-14 items-center gap-2 rounded-full bg-paper px-7 text-sm font-bold text-[#0b0a0d] transition hover:bg-white">
              {t("Apply for the mentorship")} <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link href="/courses/ultimate-business-bundle" className="inline-flex min-h-11 items-center text-base font-bold underline decoration-white/50 underline-offset-4 hover:decoration-white">
              {t("Learn first, ₹3,499")}
            </Link>
          </div>
        </motion.div>
        <motion.figure {...rise(0.1, 40)} className="relative flex flex-col justify-between gap-10 overflow-hidden rounded-3xl p-6 ring-1 ring-white/10 sm:p-10">
          <PosterBackdrop palette={gold} />
          <blockquote className="relative font-serif text-[clamp(1.7rem,2.9vw,2.8rem)] italic leading-[1.15]">&ldquo;{t("I was struggling to scale my agency, but the frameworks provided by Sagar Sir gave me a new perspective.")}&rdquo;</blockquote>
          <figcaption className="relative text-base text-paper/90">
            <strong className="block text-lg text-paper">{t("Rohan Deshmukh")}</strong> {t("Digital marketing agency, Mumbai. Course learner.")}
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}

export function MSFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions from MSME owners")} className="pt-16 lg:pt-24">
      <Faq items={msFaqs} kicker="Time, accounts, managers" title="Questions Owners Ask" intro="On time, your accounts, your CA and what to learn first." />
    </section>
  );
}
