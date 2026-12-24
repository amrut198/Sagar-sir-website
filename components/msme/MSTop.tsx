"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight, Check, Plus } from "lucide-react";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { buyer, dues, duesPhoto, hero, signs } from "./data";

/* 1. Hero: a workshop at full speed, with a switch for the owner. On leave, the floor goes dark and the jobs start to wait.
   It shows this once by itself, then comes back to full colour. */
export function MSHero() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const [away, setAway] = useState(false);
  const [touched, setTouched] = useState(false);
  useEffect(() => {
    if (touched) return;
    const ids = [window.setTimeout(() => setAway(true), 3400), window.setTimeout(() => setAway(false), 8600)];
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, [touched]);
  const pick = (v: boolean) => {
    setTouched(true);
    setAway(v);
  };
  const up = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 26 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: reduced ? 0 : d, ease: EASE } });

  return (
    <section aria-labelledby="msme-title" className="relative isolate overflow-hidden bg-[#07070a] text-paper lg:flex lg:min-h-[100svh] lg:items-end">
      <div aria-hidden className="relative h-[21rem] sm:h-[28rem] lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
        <motion.div className="absolute inset-0" initial={{ scale: reduced ? 1 : 1.1 }} animate={{ scale: 1 }} transition={{ duration: 2.6, ease: EASE }}>
          <Image src={hero.img} alt={photoAlt(hero.img)} fill priority sizes="(max-width: 1024px) 101vw, 100vw" className={`object-cover object-[40%_50%] transition-[filter] duration-[1400ms] ${away ? "brightness-[0.38] grayscale" : "brightness-110 saturate-[1.15]"}`} />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] to-transparent to-50% lg:bg-[linear-gradient(to_top,#07070a_6%,rgba(7,7,10,0.62)_46%,rgba(7,7,10,0.05)_76%,rgba(7,7,10,0.6))]" />
      </div>

      <div className="gutter relative grid w-full gap-8 pb-12 lg:grid-cols-[minmax(0,1fr)_25rem] lg:items-end lg:gap-14 lg:pb-14 lg:pt-28">
        <div>
          <motion.p {...up(0.1)} className="max-w-2xl font-serif text-[clamp(1.4rem,2.5vw,2.4rem)] italic leading-tight text-paper">
            {t(hero.line)}
          </motion.p>
          <motion.h1 {...up(0.2)} id="msme-title" className="mt-3 font-display text-[clamp(3.6rem,8.5vw,9.5rem)] uppercase leading-[0.82] tracking-[0.02em]">
            {t("MSME Business Coach")}
          </motion.h1>
          <motion.p {...up(0.3)} className="mt-5 max-w-xl text-base leading-relaxed text-paper/90">
            {t(hero.sub)}
          </motion.p>
          <motion.div {...up(0.4)} className="mt-6 flex flex-wrap gap-3">
            <Link href="/mentorship" className="sb-slide-btn inline-flex min-h-14 items-center gap-2 rounded-full px-7 text-sm font-bold text-white">
              {t("Apply for the mentorship")} <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a href="#signs" className="inline-flex min-h-14 items-center rounded-full border border-white/40 bg-black/40 px-7 text-sm font-bold text-paper transition hover:border-white">
              {t("Is this my business?")}
            </a>
          </motion.div>
        </div>

        <motion.div {...up(0.5)} className="rounded-3xl bg-[#0e0e13]/90 p-5 ring-1 ring-white/15 sm:p-6">
          <div role="group" aria-label={t("Where is the owner?")} className="grid grid-cols-2 rounded-full bg-black/50 p-1">
            {[false, true].map((v) => (
              <button key={String(v)} type="button" aria-pressed={away === v} onClick={() => pick(v)} className={`relative min-h-11 rounded-full text-sm font-bold transition-colors ${away === v ? (v ? "text-white" : "text-[#0b0a0d]") : "text-paper/75 hover:text-paper"}`}>
                {away === v && <motion.span layoutId="ms-switch" className={`absolute inset-0 rounded-full ${v ? "bg-crimson" : "bg-paper"}`} transition={{ duration: reduced ? 0 : 0.45, ease: EASE }} />}
                <span className="relative">{t(v ? "You are on leave" : "You are in office")}</span>
              </button>
            ))}
          </div>
          <ul className="mt-4">
            {hero.jobs.map((j, k) => (
              <li key={j.job} className="flex items-center justify-between gap-4 border-b border-white/10 py-2.5 last:border-0 last:pb-0">
                <span className="text-base font-semibold">{t(j.job)}</span>
                <span className={`flex items-center gap-2 text-sm font-semibold transition-colors duration-300 ${away ? "text-[#ff3d5a]" : "text-[#d9b46a]"}`} style={{ transitionDelay: reduced ? "0s" : `${k * 0.16}s` }}>
                  {t(away ? j.away : "Running")}
                  <span aria-hidden className="size-2 rounded-full bg-current" />
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

/* 2. The signs as a wall of photos. Tap what is true; the line below answers. Nothing is saved. */
export function MSSigns() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const [on, setOn] = useState<number[]>([]);
  const toggle = (k: number) => setOn((o) => (o.includes(k) ? o.filter((x) => x !== k) : [...o, k]));
  const stuck = on.length >= 3;
  return (
    <section id="signs" aria-label={t("Signs your business depends on you")} className="scroll-mt-16 pt-16 lg:pt-24">
      <SectionHeading kicker="Tap what is true for you" title="Does It All Wait for You?" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("These are common in a business that one person built from nothing. Be honest while you choose, because nobody else will see your answers.")}</p>} />
      <ul className="gutter grid grid-cols-2 gap-3 lg:grid-cols-12">
        {signs.map((s, k) => {
          const sel = on.includes(k);
          return (
            <motion.li key={s.text} {...rise((k % 3) * 0.08, 40)} className={s.span}>
              <button type="button" aria-pressed={sel} onClick={() => toggle(k)} className={`group relative isolate flex h-56 w-full flex-col justify-end overflow-hidden rounded-2xl p-4 text-left text-paper ring-inset transition-shadow sm:p-6 lg:h-[min(19rem,38vh)] ${sel ? "ring-4 ring-crimson" : "ring-1 ring-white/10"}`}>
                <Image src={s.img} alt={photoAlt(s.img)} fill sizes="(max-width: 1024px) 60vw, 45vw" style={{ objectPosition: s.pos }} className={`-z-20 object-cover transition duration-700 ease-out group-hover:scale-105 ${sel ? "" : "brightness-75"}`} />
                <span aria-hidden className={`absolute inset-0 -z-10 transition-colors duration-500 ${sel ? "bg-[#b30f22]/60" : "bg-transparent"}`} />
                <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/45 to-transparent" />
                <span aria-hidden className={`absolute right-3 top-3 grid size-10 place-items-center rounded-full transition-colors duration-300 sm:right-5 sm:top-5 ${sel ? "bg-paper text-crimson" : "bg-black/50 text-paper ring-1 ring-white/40"}`}>
                  {sel ? <Check className="size-5" strokeWidth={3.5} /> : <Plus className="size-5" />}
                </span>
                <span className="font-display text-[clamp(1.6rem,2.9vw,2.8rem)] leading-[0.94] tracking-wide">{t(s.text)}</span>
              </button>
            </motion.li>
          );
        })}
      </ul>
      <div className="gutter mt-3">
        <div className={`flex flex-wrap items-center gap-x-8 gap-y-4 rounded-2xl p-5 transition-colors duration-500 sm:p-7 ${stuck ? "bg-crimson text-white" : "bg-ink-2 text-bone ring-1 ring-veil/10"}`}>
          <p aria-live="polite" className="flex min-w-0 flex-1 basis-72 items-center gap-5">
            <span className="font-display text-[4.6rem] leading-[0.8]">
              {on.length}
              <span className="sr-only"> {t("signs chosen.")}</span>
            </span>
            <span className="text-base font-semibold leading-relaxed sm:text-lg">
              {t(on.length === 0 ? "Three or more means your own effort is holding the business together." : stuck ? "Your own effort is holding it together. From here, more sales bring more chaos, not more profit." : "Not stuck yet. Fix these now, while they are few.")}
            </span>
          </p>
          {on.length > 0 && (
            <Link href={stuck ? "/mentorship" : "/courses/ultimate-business-bundle"} className="inline-flex min-h-14 items-center gap-2 rounded-full bg-paper px-7 text-sm font-bold text-[#0b0a0d] transition hover:bg-white">
              {t(stuck ? "See the mentorship" : "Start with the bundle, ₹3,499")} <ArrowRight className="size-4" aria-hidden />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

/* 3. Money outside: ₹42 lakh cut by age, each block as wide as its amount. Pick a block to see what to do with it. */
export function MSDues() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const [i, setI] = useState(3);
  return (
    <section aria-label={t("Money your customers owe you")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Sales grow, cash does not" title="₹42 Lakh Is With Your Customers" aside={<p className="max-w-sm text-base leading-relaxed text-mist">{t("The total tells you little. The age tells you who to call. An example, in round numbers.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div role="group" aria-label={t("Money owed, by age")} className="flex h-[30rem] flex-col gap-2 lg:h-[min(23rem,46vh)] lg:flex-row">
          {dues.map((d, k) => {
            const on = k === i;
            return (
              <button key={d.age} type="button" aria-pressed={on} onClick={() => setI(k)} style={{ flexGrow: d.v }} className={`group relative isolate flex min-h-[4.6rem] basis-0 items-center justify-between overflow-hidden rounded-2xl px-5 text-left text-paper ring-inset transition-shadow lg:min-w-[9rem] lg:flex-col lg:items-start lg:justify-end lg:p-6 ${on ? "ring-4 ring-paper" : "ring-1 ring-white/10 hover:ring-white/40"}`}>
                <Image src={duesPhoto} alt={photoAlt(duesPhoto)} fill sizes="(max-width: 1024px) 96vw, 60vw" style={{ objectPosition: `${[4, 45, 72, 96][k]}% 55%` }} className={`-z-20 object-cover transition duration-700 ease-out group-hover:scale-105 ${on ? "" : "brightness-[0.7]"}`} />
                <span aria-hidden className="absolute inset-0 -z-10 opacity-60 mix-blend-multiply" style={{ background: d.palette.accent }} />
                <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/60 to-black/40 lg:bg-gradient-to-t lg:from-black lg:via-black/50 lg:to-transparent" />
                <span className="text-base font-semibold">{t(d.age)}</span>
                <span className="font-display text-[clamp(2.4rem,4.4vw,4.6rem)] leading-[0.9] tracking-wide" style={{ color: d.palette.accent }}>
                  ₹{d.v}
                  <span className="ml-1.5 text-[0.45em] text-paper">{t("lakh")}</span>
                </span>
              </button>
            );
          })}
        </div>
        <div aria-live="polite" className="mt-8 grid gap-2 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-12">
          <p className="font-display text-[clamp(2.4rem,4.6vw,4.6rem)] leading-[0.9] tracking-wide text-bone">{t(dues[i].act)}</p>
          <p className="max-w-xl text-base leading-relaxed text-mist">
            <strong className="text-bone">₹{dues[i].v} {t("lakh")}.</strong> {t(dues[i].text)}
          </p>
        </div>
      </motion.div>
    </section>
  );
}

/* 4. One buyer, to scale: the big photo is 60% of the wall and eight small buyers share the rest. Then 30% of the big one leaves. */
export function MSBuyer() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  const [gone, setGone] = useState(false);
  const [seen, setSeen] = useState(false);
  return (
    <section aria-label={t("When one customer is most of your sales")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="A ₹1.5 crore fabrication unit" title="One Buyer. 60% of Sales." aside={<p className="max-w-sm text-base leading-relaxed text-mist">{t("An example. One automobile company buys ₹90 lakh a year, then gives 30% of its orders to another vendor.")}</p>} />
      <motion.div
        className="gutter"
        onViewportEnter={() => {
          if (seen) return;
          setSeen(true);
          window.setTimeout(() => setGone(true), 1100);
        }}
        viewport={{ amount: 0.6 }}
      >
        <div className="flex flex-col gap-2 text-paper lg:h-[min(33rem,64vh)] lg:flex-row">
          <div className="relative isolate h-[24rem] overflow-hidden rounded-2xl bg-[#07070a] lg:h-auto lg:basis-0 lg:grow-[6]">
            <Image src={buyer.big} alt="A lathe in a small workshop" fill sizes="(max-width: 1024px) 96vw, 60vw" className="-z-20 object-cover" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/35 to-transparent" />
            <div className="absolute bottom-0 left-0 p-5 lg:p-8">
              <p className="font-serif text-2xl italic">{t("One customer")}</p>
              <p className="font-display text-[clamp(3rem,4.6vw,4.6rem)] leading-[0.9] tracking-wide">{t(gone ? "₹63 lakh" : "₹90 lakh")}</p>
            </div>
            <div className={`absolute inset-y-0 right-0 flex w-[30%] flex-col justify-end bg-crimson p-3 pb-5 lg:p-6 lg:pb-8 ${reduced ? "" : "transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"} ${gone ? "translate-y-0" : "translate-y-[101%]"}`}>
              <p className="font-serif text-xl italic lg:text-2xl">{t("Gone")}</p>
              <p className="font-display text-[clamp(2rem,3.8vw,4rem)] leading-[0.9] tracking-wide">{t("₹27 lakh")}</p>
            </div>
          </div>
          <div className="relative h-[16rem] lg:h-auto lg:basis-0 lg:grow-[4]">
            <div aria-hidden className="grid h-full grid-cols-4 grid-rows-2 gap-2">
              {Array.from({ length: 8 }, (_, k) => (
                <div key={k} className="relative overflow-hidden rounded-2xl">
                  <div className="absolute h-[calc(200%+0.5rem)] w-[calc(400%+1.5rem)]" style={{ left: `calc(${-(k % 4) * 100}% - ${(k % 4) * 0.5}rem)`, top: k > 3 ? "calc(-100% - 0.5rem)" : 0 }}>
                    <Image src={buyer.small} alt={photoAlt(buyer.small)} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover brightness-75" />
                  </div>
                </div>
              ))}
            </div>
            <div className="absolute bottom-3 left-3 rounded-xl bg-[#07070a]/90 px-4 py-3 lg:bottom-5 lg:left-5 lg:px-6 lg:py-5">
              <p className="font-serif text-xl italic lg:text-2xl">{t("Eight others, together")}</p>
              <p className="font-display text-[clamp(2.4rem,3.8vw,4rem)] leading-[0.9] tracking-wide">{t("₹60 lakh")}</p>
            </div>
          </div>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.5fr] lg:gap-12">
          <motion.div {...rise(0, 24)}>
            <p className="font-serif text-[clamp(1.5rem,2.4vw,2.2rem)] italic leading-snug text-bone">{t("Salaries, rent and EMIs stay the same.")}</p>
            <button type="button" aria-pressed={gone} onClick={() => setGone((g) => !g)} className="mt-3 inline-flex min-h-11 items-center text-base font-bold text-bone underline decoration-crimson-2 decoration-2 underline-offset-4">
              {t(gone ? "Bring the orders back" : "Move 30% of the orders")}
            </button>
          </motion.div>
          <ul className="grid gap-3 sm:grid-cols-3">
            {buyer.protect.map((x, k) => (
              <motion.li key={x} {...rise(k * 0.08, 24)} className="rounded-2xl bg-ink-2 p-5 text-base font-semibold leading-snug text-bone ring-1 ring-veil/10">
                <Check className="mb-3 size-6 text-crimson-2" strokeWidth={3} aria-hidden />
                {t(x)}
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
