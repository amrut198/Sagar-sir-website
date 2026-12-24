"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { proof, weeks } from "./data";

/* 1. Hero: him at his desk on the right, and ten customers who pay one by one. */
export function SUHero() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const up = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 26 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: reduced ? 0 : d, ease: EASE } });
  return (
    <section aria-labelledby="startup-title" className="relative isolate overflow-hidden bg-[#0b0a0d] text-paper lg:flex lg:min-h-[100svh] lg:items-center">
      <div className="relative h-[24rem] sm:h-[32rem] lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:h-auto lg:w-[62%]">
        <Image src="/images/course-canvas.webp" alt="Sagar Babar at an office desk with a laptop" fill preload sizes="(max-width: 1024px) 96vw, 70vw" quality={90} className="object-cover object-[50%_18%] lg:object-[50%_20%]" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0b0a0d] to-transparent to-40% lg:-left-px lg:bg-gradient-to-r lg:from-3% lg:to-50%" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0b0a0d]/90 via-[#0b0a0d]/70 via-45% to-transparent lg:h-40" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 hidden h-1/4 bg-gradient-to-t from-[#0b0a0d] to-transparent lg:block" />
      </div>
      <div className="gutter relative -mt-12 w-full pb-12 lg:mt-0 lg:pb-10 lg:pt-28">
        <div className="lg:w-[52%]">
          <h1 id="startup-title">
            <motion.span {...up(0.08)} className="block font-serif text-[clamp(1.4rem,2vw,1.9rem)] italic leading-tight text-[#ff3d5a]">
              {t("Startup mentor for first-time founders")}
            </motion.span>{" "}
            <motion.span {...up(0.16)} className="hero-line mt-2 block text-balance font-display text-[clamp(3.4rem,6.8vw,7rem)] uppercase leading-[0.87] tracking-wide">
              {t("First, find someone who will pay")}
            </motion.span>
          </h1>
          <motion.p {...up(0.26)} className="mt-5 max-w-lg text-base leading-relaxed text-paper/90 lg:text-lg">
            {t("Many founders start with a pitch deck. Few start with ten paying customers. I help you test the idea and make the first sales before you spend your savings.")}
          </motion.p>
          <motion.div {...up(0.34)} className="mt-6 flex flex-wrap gap-3">
            <Link href="/courses/business-canvas" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-6 text-base font-bold text-white transition hover:bg-blaze-deep">
              {t("Business Canvas, ₹499")} <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a href="#proof" className="inline-flex min-h-12 items-center rounded-full border border-white/35 bg-[#0b0a0d]/50 px-6 text-base font-bold transition hover:border-white">
              {t("Test my idea")}
            </a>
          </motion.div>
          <motion.div {...up(0.42)} className="mt-9 lg:mt-12">
            <div aria-hidden className="flex gap-1.5 sm:gap-2">
              {Array.from({ length: 10 }, (_, k) => (
                <span key={k} className="relative grid aspect-square w-full max-w-11 place-items-center rounded-full border border-white/30 text-base font-bold text-white/40">
                  ₹
                  <motion.span className="absolute inset-[-1px] grid place-items-center rounded-full bg-[#d9b46a] text-[#0b0a0d]" initial={{ scale: reduced ? 1 : 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 380, damping: 20, delay: reduced ? 0 : 1 + k * 0.22 }}>
                    ₹
                  </motion.span>
                </span>
              ))}
            </div>
            <p className="mt-3 text-base font-semibold">{t("Your first ten paying customers. Start here.")}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* 2. Proof: two photos of real people side by side, talk in black and white, money in colour. */
export function SUProof() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section id="proof" aria-label={t("How strong is your proof")} className="scroll-mt-16 pt-16 lg:pt-24">
      <SectionHeading kicker="Which step are you on?" title="How Strong Is Your Proof?" aside={<p className="max-w-sm text-base leading-relaxed text-mist">{t("Most founders stop at step 2 and call it traction. Believe it from step 4.")}</p>} />
      <div className="gutter grid gap-3 lg:grid-cols-2 lg:gap-4">
        {proof.map((p, k) => (
          <motion.div key={p.name} {...rise(k * 0.12, 40)} className="relative isolate flex min-h-[37rem] flex-col justify-end overflow-hidden rounded-2xl text-paper ring-1 ring-white/10 lg:min-h-[41rem]">
            <Image src={p.img} alt={photoAlt(p.img)} fill sizes="(max-width: 1024px) 137vw, 95vw" quality={90} style={{ objectPosition: p.pos }} className={`-z-20 object-cover ${k ? "" : "contrast-110 grayscale"}`} />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black from-25% via-black/80 via-50% to-transparent to-80%" />
            <div className="p-5 sm:p-8">
              <h3 className="font-display text-[clamp(3rem,4.6vw,4.6rem)] leading-[0.88] tracking-wide">{t(p.name)}</h3>
              <p className={`mt-2 font-serif text-[clamp(1.35rem,1.8vw,1.7rem)] italic leading-tight ${k ? "text-[#d9b46a]" : "text-paper/85"}`}>{t(p.note)}</p>
              <ol start={k * 3 + 1} className="mt-5">
                {p.steps.map((x, n) => (
                  <li key={x.step} className="flex items-center gap-4 border-t border-white/25 py-3.5 lg:gap-5">
                    <span aria-hidden className={`grid size-10 shrink-0 place-items-center rounded-full text-lg font-bold ${k ? "bg-[#d9b46a] text-[#0b0a0d]" : "border border-white/50"}`}>
                      {k * 3 + n + 1}
                    </span>
                    <span className="flex-1 sm:flex sm:items-baseline sm:justify-between sm:gap-4">
                      <span className="block text-lg font-semibold leading-tight">{t(x.step)}</span>
                      <span className="mt-0.5 block text-base text-paper/85 sm:mt-0 sm:text-right">{t(x.say)}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-2 text-xs text-paper/70">{t(p.caption)}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* 3. The test: four weeks, then the only question that matters. */
export function SUWeeks() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  const [paid, setPaid] = useState<boolean | null>(null);
  return (
    <section aria-label={t("A four-week test")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Four weeks" title="Test It Before You Build It" aside={<p className="max-w-sm text-base leading-relaxed text-mist">{t("It costs mostly travel and phone calls. Compare that with six months of a developer’s salary.")}</p>} />
      <ol className="gutter grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
        {weeks.map((w, k) => (
          <motion.li key={w.head} {...rise(k * 0.08, 40)} className="overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-veil/10">
            <div className="relative h-44 overflow-hidden lg:h-52">
              <Image src={w.img} alt={photoAlt(w.img)} fill sizes="(max-width: 640px) 96vw, (max-width: 1024px) 60vw, 40vw" style={{ objectPosition: w.pos }} className="object-cover" />
              <span className="absolute left-4 top-4 rounded-full bg-black/75 px-3.5 py-1.5 text-sm font-bold text-paper">{t(`Week ${k + 1}`)}</span>
            </div>
            <div className="p-5">
              <h3 className="font-display text-[clamp(1.8rem,2.3vw,2.3rem)] leading-[0.95] tracking-wide text-bone">{t(w.head)}</h3>
              <p className="mt-2 text-base leading-relaxed text-mist">{t(w.text)}</p>
            </div>
          </motion.li>
        ))}
      </ol>
      <motion.div {...rise(0, 30)} className="gutter mt-3 lg:mt-4">
        <div className="flex flex-col gap-5 rounded-2xl bg-[#0e0e13] p-5 text-paper ring-1 ring-white/10 sm:p-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <p className="font-display text-[clamp(2.1rem,3.4vw,3.4rem)] leading-[0.95] tracking-wide lg:shrink-0">{t("Did five people pay?")}</p>
          {paid === null ? (
            <div className="flex gap-3">
              {[true, false].map((v) => (
                <button key={String(v)} type="button" onClick={() => setPaid(v)} className={`min-h-12 min-w-24 rounded-full px-7 text-base font-bold transition ${v ? "bg-[#d9b46a] text-[#0b0a0d] hover:brightness-110" : "bg-crimson text-white hover:bg-blaze-deep"}`}>
                  {t(v ? "Yes" : "No")}
                </button>
              ))}
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, x: reduced ? 0 : 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, ease: EASE }} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <p aria-live="polite" className="max-w-md text-base leading-relaxed">
                {t(paid ? "You have something people want. Learn cash flow, pricing and selling next, because serving fifty customers is harder than serving five." : "It is better to know this after four weeks than after a year. Go back to week one with what you have learned.")}
              </p>
              <div className="flex shrink-0 items-center gap-3">
                <Link href={paid ? "/courses/business-1.0" : "/courses/business-canvas"} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-paper px-6 text-base font-bold text-[#0b0a0d] transition hover:bg-white">
                  {t(paid ? "Business 1.0, ₹999" : "Business Canvas, ₹499")}
                </Link>
                <button type="button" onClick={() => setPaid(null)} aria-label={t("Answer again")} className="grid size-12 shrink-0 place-items-center rounded-full border border-white/30 transition hover:border-white">
                  <RotateCcw className="size-5" aria-hidden />
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
