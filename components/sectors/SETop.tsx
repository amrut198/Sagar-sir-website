"use client";

import { photoAlt } from "@/lib/photo-alt";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { EASE, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { groups } from "./data";

const wall: { id: string; img: string; pos: string; cls: string }[] = [
  { id: "food", img: "/images/women/thali.webp", pos: "70% 50%", cls: "lg:col-start-3 lg:row-span-2 lg:row-start-1" },
  { id: "making", img: "/images/msme/press.webp", pos: "50% 45%", cls: "lg:col-start-4 lg:row-start-1" },
  { id: "services", img: "/images/sagar-office-team.webp", pos: "36% 12%", cls: "lg:col-start-4 lg:row-start-2" },
  { id: "retail", img: "/images/msme/racks.webp", pos: "50% 50%", cls: "lg:col-start-1 lg:row-start-3" },
  { id: "agriculture", img: "/images/women/spoon.webp", pos: "55% 55%", cls: "lg:col-start-2 lg:row-start-3" },
  { id: "property", img: "/images/msme/sparks.webp", pos: "40% 45%", cls: "lg:col-span-2 lg:col-start-3 lg:row-start-3" },
];

/* 1. Hero: one wall made of six photos and the title. Every photo is a group of trades and leads to it; the food photo is twice as tall and the property photo twice as wide. */
export function SEHero() {
  const reduced = useReducedMotionPref();
  const { lang, t } = useLanguage();
  const rise = (delay: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });
  return (
    <section aria-labelledby="se-title" className="pt-24 lg:pt-[5.6rem]">
      <div className="gutter grid grid-cols-2 gap-2.5 sm:gap-3 lg:h-[calc(100svh-6.6rem)] lg:min-h-[36rem] lg:grid-cols-4 lg:grid-rows-[1fr_1fr_0.85fr]">
        <div className="col-span-2 flex flex-col justify-center pb-5 lg:row-span-2 lg:pb-0 lg:pr-8">
          <motion.p {...rise(0)} lang={lang} className="flex items-center gap-3 text-base font-semibold text-crimson-2">
            <span aria-hidden className="h-px w-8 shrink-0 bg-crimson-2" />
            {lang === "mr" ? "उद्योगानुसार व्यवसाय मार्गदर्शन" : t("24 trades in six groups")}
          </motion.p>
          <motion.h1 {...rise(0.08)} id="se-title" className="mt-3 font-display text-[clamp(3.6rem,6.2vw,6.4rem)] leading-[0.88] tracking-wide text-bone">
            <span className="hero-line block">{t("Business Guide")} <span className="block">{t("by Industry")}</span></span> <span className="mt-1.5 block text-balance font-serif text-[0.52em] normal-case italic leading-[1.06] tracking-normal text-crimson-2">{t("where the money gets stuck in yours")}</span>
          </motion.h1>
          <motion.p {...rise(0.16)} className="mt-4 max-w-xl text-base leading-relaxed text-bone/85">
            {t("Advice that worked for your cousin’s agency may do nothing for your restaurant. One loses money in unpaid invoices, the other in wasted food. Choose your trade.")}
          </motion.p>
          <motion.div {...rise(0.24)} className="mt-5">
            <a href="#cash-is-short" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep">
              {t("WHY CASH IS SHORT")} <ArrowDown className="size-4 shrink-0" aria-hidden />
            </a>
          </motion.div>
        </div>
        {wall.map((w, i) => {
          const g = groups.find((x) => x.id === w.id)!;
          return (
            <motion.a key={w.id} href={`#${w.id}`} initial={{ opacity: 0, scale: reduced ? 1 : 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: reduced ? 0 : 0.1 + i * 0.07, ease: EASE }} className={`group relative isolate flex h-44 flex-col justify-end overflow-hidden rounded-xl p-4 text-paper sm:h-56 sm:p-5 lg:h-auto lg:rounded-2xl ${w.cls}`}>
              <Image src={w.img} alt={photoAlt(w.img)} fill preload={i < 3} sizes="(max-width: 1024px) 90vw, 50vw" quality={90} style={{ objectPosition: w.pos }} className="-z-20 object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
              <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a]/95 to-transparent to-70%" />
              <span className="font-display text-[clamp(1.7rem,2.5vw,2.5rem)] leading-[0.94] tracking-wide">{t(g.name)}</span>
              <span className="mt-1 flex items-center gap-2 text-base font-semibold text-paper/90">{t("{n} trades").replace("{n}", String(g.trades.length))} <ArrowDown className="size-4 transition-transform group-hover:translate-y-1" aria-hidden /></span>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}

/* 2 to 7. One chapter for each group: a wide photo with the name and how money moves, and the trades in columns below it, each with the number to watch. */
export function SEGroup({ index }: { index: number }) {
  const { t } = useLanguage();
  const { rise } = useRise();
  const g = groups[index];
  return (
    <section aria-labelledby={`se-${g.id}`} className={index ? "pt-24 lg:pt-32" : "pt-20 lg:pt-28"}>
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0b0a0d] text-paper">
          <div className="relative h-60 sm:h-80 lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
            <Image src={g.img} alt={g.alt} fill sizes="(max-width: 1024px) 101vw, 96vw" quality={90} style={{ objectPosition: g.pos }} className="object-cover" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0b0a0d] to-transparent to-55% lg:via-[#0b0a0d]/65 lg:via-32% lg:to-66%" />
          </div>
          <div className="px-6 pb-7 sm:px-9 lg:grid lg:min-h-[27rem] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-12 lg:p-10">
            <div>
              <p className="font-serif text-[clamp(1.4rem,2vw,1.8rem)] italic leading-tight">{t(g.line)}</p>
              <h2 id={`se-${g.id}`} className="mt-1.5 font-display text-[clamp(2.8rem,6vw,5rem)] leading-[0.88] tracking-wide">{t(g.name)}</h2>
            </div>
            <p className="mt-4 text-base leading-relaxed text-paper/95 lg:mt-0">{t(g.money)}</p>
          </div>
        </div>
      </motion.div>
      <ul className={`gutter mt-8 grid gap-x-10 gap-y-9 sm:grid-cols-2 ${g.trades.length === 2 ? "" : "lg:grid-cols-3"}`}>
        {g.trades.map((x, i) => (
          <motion.li key={x.k} {...rise((i % 3) * 0.07)} className="flex flex-col border-t border-veil/20 pt-4">
            <h3 className="font-display text-[clamp(1.9rem,2.4vw,2.3rem)] leading-none tracking-wide text-bone">{t(x.k)}</h3>
            <p className="mt-2.5 text-base leading-relaxed text-mist">{t(x.v)}</p>
            <p className="mt-3 text-base leading-snug text-bone"><span className="font-semibold text-crimson-2">{t("Watch:")} </span><span className="font-semibold">{t(x.watch)}</span></p>
            {x.link && (
              <Link href={x.link.href} className="mt-1 inline-flex min-h-11 items-center gap-2 self-start text-base font-semibold text-bone underline decoration-crimson-2 decoration-2 underline-offset-4">
                {t(x.link.label)} <ArrowRight className="size-4" aria-hidden />
              </Link>
            )}
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
