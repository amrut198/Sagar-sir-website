"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight, Check, Play } from "lucide-react";
import { EASE, SectionHeading } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useRise } from "@/components/mentorship/MT";
import { fixes, funding, moments, suFaqs, talks, unit } from "./data";

const inr = (n: number) => `₹${(Math.round(n / 10) * 10).toLocaleString("en-IN")}`;

/* 4. Unit economics: a made-up app for kirana shops, and three fixes to switch on. */
export function SUNumbers() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  const [on, setOn] = useState<string[]>([]);
  const v = { ...unit };
  for (const f of fixes) {
    if (!on.includes(f.id)) continue;
    if ("months" in f) v.months = f.months;
    if ("price" in f) v.price = f.price;
    if ("cost" in f) v.cost = f.cost;
  }
  const earn = v.price * v.months * v.margin;
  const ratio = earn / v.cost;
  const good = ratio >= unit.target;
  const top = 10400;
  const bars = [
    { label: "One shop earns you", value: earn, color: good ? "#d9b46a" : "#f4f1ec" },
    { label: "Winning that shop costs", value: v.cost, color: "#e5132b" },
  ];
  return (
    <section aria-label={t("What one customer earns and costs")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="A made-up app for kirana shops" title="Can You Fix These Numbers?" aside={<p className="max-w-sm text-base leading-relaxed text-mist">{t("Each shop pays ₹499 a month and stays a year. 80% is left after costs. It looks fine until you count what it costs to win each shop.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative isolate overflow-hidden rounded-2xl bg-[#101116] text-paper ring-1 ring-white/10 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="relative h-56 sm:h-72 lg:h-auto">
            <Image src="/images/msme/figures.webp" alt="A desk calculator on a black table" fill sizes="(max-width: 1024px) 96vw, 60vw" quality={90} className="object-cover object-[12%_50%]" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#101116] to-transparent to-40% lg:bg-gradient-to-l" />
          </div>
          <div className="p-5 sm:p-8 lg:p-10">
            <div aria-live="polite" className="flex flex-wrap items-end gap-x-5 gap-y-1">
              <p className={`font-display text-[clamp(3.6rem,4.6vw,4.6rem)] leading-[0.85] tracking-wide tabular-nums ${good ? "text-[#d9b46a]" : "text-[#ff3d5a]"}`}>{ratio.toFixed(1)}×</p>
              <p className="max-w-xs text-lg font-semibold leading-snug">{t(good ? "This is healthy. Each shop earns at least three times what it cost to win." : "This is too low. More shops will only use up your cash faster.")}</p>
            </div>
            <div className="mt-7 grid gap-4">
              {bars.map((b) => (
                <div key={b.label}>
                  <p className="flex justify-between gap-4 text-base">
                    {t(b.label)} <strong className="tabular-nums">{inr(b.value)}</strong>
                  </p>
                  <div className="mt-2 h-5 overflow-hidden rounded-full bg-white/10">
                    <motion.div className="h-full rounded-full" initial={false} animate={{ width: `${Math.min(100, (b.value / top) * 100)}%`, backgroundColor: b.color }} transition={{ duration: reduced ? 0 : 0.6, ease: EASE }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-8 text-base font-semibold text-[#d9b46a]">{t("Switch on a fix. One alone is not enough.")}</p>
            <ul className="mt-3 grid gap-2">
              {fixes.map((f) => {
                const sel = on.includes(f.id);
                return (
                  <li key={f.id}>
                    <button type="button" aria-pressed={sel} onClick={() => setOn((o) => (sel ? o.filter((x) => x !== f.id) : [...o, f.id]))} className={`flex min-h-14 w-full items-center justify-between gap-4 rounded-xl px-4 py-2 text-left text-base font-semibold transition-colors ${sel ? "bg-paper text-[#0b0a0d]" : "bg-white/[0.07] hover:bg-white/[0.12]"}`}>
                      {t(f.label)}
                      <span aria-hidden className={`flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors ${sel ? "justify-end bg-crimson" : "bg-white/25"}`}>
                        <motion.span layout={!reduced} className="size-5 rounded-full bg-white" />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* 5. Funding: every source on its own photo, in two groups. One question marks the ones that suit the founder now. */
export function SUFunding() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const [m, setM] = useState(0);
  const card = (f: (typeof funding)[number]) => {
    const fit = f.suits.includes(m);
    return (
      <li key={f.name} className={`relative isolate flex min-h-[19rem] flex-col lg:min-h-[20rem] justify-end overflow-hidden rounded-2xl p-5 text-paper transition-shadow duration-300 ${fit ? "ring-[3px] ring-[#d9b46a]" : "ring-1 ring-white/10"}`}>
        <Image src={f.img} alt={photoAlt(f.img)} fill sizes="(max-width: 640px) 96vw, (max-width: 1024px) 70vw, 45vw" quality={90} style={{ objectPosition: f.pos }} className={`-z-20 object-cover transition duration-700 ${fit ? "" : "brightness-[0.85] grayscale-[0.7]"}`} />
        <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black from-20% via-black/70 via-50% to-transparent to-85%" />
        {fit && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#d9b46a] px-3 py-1.5 text-sm font-bold text-[#0b0a0d]">
            <Check className="size-4" strokeWidth={3} aria-hidden /> {t("Look here first")}
          </span>
        )}
        <h4 className="mt-12 font-display text-[clamp(1.9rem,2.4vw,2.4rem)] leading-none tracking-wide">{t(f.name)}</h4>
        <p className="mt-2 text-base leading-snug">{t(f.give)}</p>
        <p className="mt-2 text-sm leading-snug text-paper/80">{t("Fits when:")} {t(f.fits)}</p>
        {f.keep && (
          <div className="mt-4 flex h-9 overflow-hidden rounded-full text-sm font-bold leading-9">
            <span className="bg-[#d9b46a] pl-4 text-[#0b0a0d]" style={{ width: `${f.keep}%` }}>
              {t("You")} {f.keep}%
            </span>
            <span className="flex-1 bg-crimson text-center text-white">{100 - f.keep}%</span>
          </div>
        )}
      </li>
    );
  };
  const head = "mb-3 font-serif text-[clamp(1.5rem,2vw,1.9rem)] italic leading-tight text-bone";
  return (
    <section aria-label={t("Funding options")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Before you raise money" title="What Do You Give Up?" />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-6">
          <p id="su-paying" className="text-lg font-semibold text-bone">{t("Do customers pay you already?")}</p>
          <div role="group" aria-labelledby="su-paying" className="flex flex-wrap gap-2">
            {moments.map((x, k) => (
              <button key={x} type="button" aria-pressed={k === m} onClick={() => setM(k)} className={`min-h-12 rounded-full px-5 text-base font-bold transition-colors ${k === m ? "bg-crimson text-white" : "border border-veil/25 text-bone hover:border-bone"}`}>
                {t(x)}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-9 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-6">
          <div className="flex flex-col">
            <h3 className={head}>{t("You keep all of it")}</h3>
            <ul className="grid flex-1 auto-rows-fr gap-3 sm:grid-cols-2 lg:gap-4">{funding.filter((f) => !f.keep).map(card)}</ul>
          </div>
          <div className="flex flex-col">
            <h3 className={head}>{t("You share it")}</h3>
            <ul className="grid flex-1 auto-rows-fr gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:gap-4">{funding.filter((f) => f.keep).map(card)}</ul>
          </div>
        </div>
        <p className="mt-4 text-base leading-relaxed text-mist">{t("The amounts and percentages are examples, not offers.")}</p>
      </motion.div>
    </section>
  );
}

/* 6. The mentor, and what he will not promise. */
export function SUMentor() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const points = ["Co-founded Comsense Technologies in 2014", "100+ clients in data, analytics and AI", "Charter member of TiE Pune, where founders meet"];
  return (
    <section aria-label={t("Who is mentoring you")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Who is mentoring you" title="A Founder, Not a Fund" />
      <div className="gutter grid gap-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-16">
        <motion.div {...rise(0, 40)} className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/10 sm:aspect-[4/3] lg:aspect-square">
          <Image src="/images/course-linkedin.webp" alt="Sagar Babar at the Comsense office" fill sizes="(max-width: 1024px) 96vw, 45vw" quality={90} className="object-cover object-[45%_20%]" />
        </motion.div>
        <motion.div {...rise(0.1)}>
          <p className="font-serif text-[clamp(1.6rem,2.6vw,2.5rem)] italic leading-tight text-bone">{t("I have sat on your side of the table: splitting roles with co-founders, and finding the first client.")}</p>
          <ul className="mt-6">
            {points.map((p) => (
              <li key={p} className="flex gap-3 border-t border-veil/15 py-3.5 text-lg font-semibold leading-snug text-bone">
                <Check className="mt-0.5 size-5 shrink-0 text-crimson-2" strokeWidth={3} aria-hidden /> {t(p)}
              </li>
            ))}
          </ul>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-mist">{t("I do not invest through this programme, and I will not promise to get you funded. I can help you build a business that investors take seriously. You may find you need less of their money than you think.")}</p>
          <Link href="/mentorship" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full border border-veil/30 px-6 text-base font-bold text-bone transition hover:border-bone">
            {t("Already have paying customers? See the mentorship")} <ArrowRight className="size-4 shrink-0" aria-hidden />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* 7. Founders from the podcast; each cover opens the podcast page at that conversation. */
export function SUFounders() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Founders to listen to")} className="pt-16 lg:pt-24">
      <SectionHeading
        kicker="From the podcast"
        title="Founders Who Did It"
        aside={
          <Link href="/podcast" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-veil/30 px-6 text-base font-bold text-bone transition hover:border-bone">
            {t("All conversations")} <ArrowRight className="size-4" aria-hidden />
          </Link>
        }
      />
      <ul className="gutter grid gap-x-4 gap-y-7 sm:grid-cols-2 lg:gap-x-5">
        {talks.map((talk, k) => (
          <motion.li key={talk.id} {...rise((k % 2) * 0.08, 40)}>
            <Link href={`/podcast#ep-${talk.id}`} className="group block">
              <span className="relative block aspect-video overflow-hidden rounded-2xl ring-1 ring-white/15">
                <Image src={`/images/videos/${talk.id}.webp`} alt={photoAlt(`/images/videos/${talk.id}.webp`)} fill sizes="(max-width: 640px) 100vw, 48vw" quality={90} className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <span className="absolute bottom-3 left-3 grid size-12 place-items-center rounded-full bg-crimson text-white lg:bottom-5 lg:left-5">
                  <Play className="size-5 fill-current" aria-hidden />
                </span>
              </span>
              <span className="mt-3 block text-xl font-semibold leading-tight text-bone transition-colors group-hover:text-crimson-2">{t(talk.name)}</span>
              <span className="mt-1 block text-base leading-snug text-mist">{t(talk.line)}</span>
            </Link>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

/* The site's standard FAQ. */
export function SUFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions from founders")} className="pt-16 lg:pt-24">
      <Faq items={suFaqs} kicker="Before you start" title="Questions From Founders" intro="Investment, co-founders, students, tech ideas and choosing a mentor." />
    </section>
  );
}
