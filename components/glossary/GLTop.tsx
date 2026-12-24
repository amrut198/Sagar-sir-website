"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { slug, term, terms, word } from "./data";

/* The words in brackets are explained. "ks" names their entries, in the same order. */
const talks = [
  { who: "The banker", say: "Your [working capital] is low. Bring 10% as [margin money], and we will need some [collateral].", ks: ["Working capital", "Margin money", "Collateral"] },
  { who: "Your CA", say: "The [turnover] is good, but the [net profit] is thin, and your [cash flow] worries me.", ks: ["Turnover", "Net profit", "Cash flow"] },
  { who: "A big buyer", say: "Our [credit period] is 60 days, and we cut [TDS] from every [invoice].", ks: ["Credit period", "TDS", "Invoice"] },
];

/* 1. Hero: a sentence that every owner has nodded at. The hard words are underlined; the one that is touched is explained on the photo of him in conversation. */
export function GLHero() {
  const reduced = useReducedMotionPref();
  const { lang, t } = useLanguage();
  const [at, setAt] = useState(0);
  const [k, setK] = useState(talks[0].ks[0]);
  const now = term(k);
  const rise = (delay: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });
  return (
    <section aria-labelledby="gl-title" className="pt-28 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-8 lg:pt-[6rem]">
      <div className="gutter grid w-full gap-9 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-stretch lg:gap-14">
        <div className="flex flex-col justify-center">
          <motion.p {...rise(0)} lang={lang} className="flex items-center gap-3 text-base font-semibold text-crimson-2">
            <span aria-hidden className="h-px w-8 shrink-0 bg-crimson-2" />
            {t("{n} words, in plain language").replace("{n}", String(terms.length))}
          </motion.p>
          <motion.h1 {...rise(0.08)} id="gl-title" className="mt-3 font-display text-[clamp(3.2rem,5.6vw,5.6rem)] leading-[0.88] tracking-wide text-bone">
            <span className="hero-line block">{t("Business Terms")}</span> <span className="hero-line block">{t("in Marathi")}</span>
          </motion.h1>
          <motion.p {...rise(0.14)} className="mt-4 max-w-xl text-base leading-relaxed text-bone/85">{t("You nod, because asking feels awkward. Then you sign a paper, and you are not sure what you agreed to. Touch the underlined words.")}</motion.p>
          <motion.div {...rise(0.2)} className="mt-6 border-t border-veil/20 pt-5">
            <div role="group" aria-label={t("Who is speaking")} className="flex flex-wrap gap-x-6">
              {talks.map((x, i) => (
                <button key={x.who} type="button" aria-pressed={at === i} onClick={() => { setAt(i); setK(x.ks[0]); }} className={`min-h-11 border-b-2 text-base font-semibold transition-colors ${at === i ? "border-crimson-2 text-bone" : "border-transparent text-mist hover:text-bone"}`}>{t(x.who)}</button>
              ))}
            </div>
            <p className="mt-4 font-serif text-[clamp(1.9rem,3.3vw,3rem)] italic leading-[1.22] text-bone lg:min-h-[3.7em]">
              “{t(talks[at].say).split(/\[|\]/).map((part, i) => {
                if (i % 2 === 0) return part;
                const id = talks[at].ks[(i - 1) / 2];
                return (
                  <button key={i} type="button" aria-pressed={k === id} onClick={() => setK(id)} onPointerEnter={(e) => e.pointerType === "mouse" && setK(id)} className={`rounded px-1 italic underline decoration-2 underline-offset-[0.18em] transition-colors ${k === id ? "bg-crimson text-white decoration-transparent" : "decoration-crimson-2 hover:text-crimson-2"}`}>{part}</button>
                );
              })}”
            </p>
          </motion.div>
        </div>

        <motion.div {...rise(0.16)} className="relative isolate flex min-h-[31rem] flex-col justify-end overflow-hidden rounded-2xl text-paper lg:min-h-[min(38rem,80svh)]">
          <Image src="/images/course-s1.webp" alt="Sagar Babar in conversation on an MEDC stage" fill preload sizes="(max-width: 1024px) 166vw, 130vw" quality={90} className="-z-20 object-cover object-[21%_20%]" />
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a] from-22% via-[#07070a]/80 via-44% to-transparent to-66%" />
          <div aria-live="polite" className="p-6 sm:p-8">
            <p className="font-display text-[clamp(2.6rem,4vw,3.6rem)] leading-[0.92] tracking-wide">{word(k, lang)}</p>
            {lang === "mr" && now.mr && <p lang="en" className="mt-1 text-xl font-semibold text-[#ff8a9b]">{k}</p>}
            <p className="mt-2 text-xl font-semibold leading-snug">{t(now.short)}</p>
            <p className="mt-2 text-base leading-relaxed text-paper/90 lg:min-h-[6.2rem]">{t(now.more)}</p>
            <a href={`#${slug(k)}`} className="mt-2 inline-flex min-h-11 items-center gap-2 text-base font-semibold underline decoration-[#ff3d5a] decoration-2 underline-offset-4">{t("Find it in the list")} <ArrowDown className="size-4" aria-hidden /></a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const month = [
  { k: "Turnover", v: "₹1,00,000", t: "Cakes and biscuits sold in the month.", sign: "" },
  { k: "Variable cost", v: "₹55,000", t: "Flour, butter, eggs, cream and boxes.", sign: "minus" },
  { k: "Gross profit", v: "₹45,000", t: "It looks good, and many owners stop here.", sign: "is" },
  { k: "Fixed cost", v: "₹30,000", t: "Rent, two helpers and electricity.", sign: "minus" },
  { k: "Net profit", v: "₹15,000", t: "This is what the shop earned. The margin is 15%.", sign: "is" },
];

/* 3. One month of a bakery: a photo across the top, and five terms as five joined columns that lead from the sales to the net profit. */
export function GLMonth() {
  const { lang, t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Five terms in one month of a shop")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="A small bakery, an example" title="Five Words, One Month" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Nobody learns these words from a list. Follow one month of one shop from left to right, and you will not mix them up again.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="overflow-hidden rounded-2xl ring-1 ring-veil/10">
          <div className="relative h-56 sm:h-72 lg:h-[17rem]">
            <Image src="/images/women/cake.webp" alt="A chocolate cake with cherries on a plate" fill sizes="(max-width: 1024px) 96vw, 96vw" quality={90} className="object-cover object-[50%_46%]" />
          </div>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-5">
            {month.map((m, i) => {
              const last = i === month.length - 1;
              const cost = m.sign === "minus";
              return (
                <li key={m.k} className={`flex flex-col p-6 ${last ? "bg-crimson text-white sm:col-span-2 lg:col-span-1" : cost ? "bg-ink text-bone" : "bg-ink-2 text-bone"}`}>
                  <p className={`min-h-6 text-base ${last ? "" : "text-mist"}`}>{t(cost ? "Take away" : i ? "This leaves" : "Begin with")}</p>
                  <p className="mt-1 font-display text-[clamp(2.6rem,3.3vw,3.2rem)] leading-none tracking-wide">{m.v}</p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug"><a href={`#${slug(m.k)}`} className="underline decoration-current/30 underline-offset-4 transition hover:decoration-current">{word(m.k, lang)}</a></h3>
                  <p className={`mt-1 text-base leading-snug ${last ? "" : "text-mist"}`}>{t(m.t)}</p>
                </li>
              );
            })}
          </ol>
        </div>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("And cash flow?")}</span> {t("A wedding order of ₹20,000 is in these sales, but the family will pay next month. So the shop earned ₹15,000 this month, and there is less money in the drawer than there was on the first.")}</p>
      </motion.div>
    </section>
  );
}
