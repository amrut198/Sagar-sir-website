"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { EASE, SectionHeading } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useLanguage } from "@/app/i18n";
import { useRise } from "@/components/mentorship/MT";
import { formats, lives, spFaqs, steps } from "./data";

/* 4. Four working lives: his portrait in the middle, two facts on each side. */
export function SPLives() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const fact = (k: number, side: string) => (
    <motion.div key={lives[k].big} {...rise((k % 2) * 0.1, 40)} className={side}>
      <h3 className="font-display text-[clamp(2.4rem,4.2vw,4.4rem)] leading-[0.9] tracking-wide text-bone">{t(lives[k].big)}</h3>
      <p className="mt-3 text-base leading-relaxed text-mist lg:text-lg">{t(lives[k].text)}</p>
    </motion.div>
  );
  return (
    <section aria-label={t("What Sagar speaks from")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="A mixed hall is fine" title="One Speaker, Four Working Lives" />
      <div className="gutter grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10">
        <div className="relative mx-auto aspect-[1134/1200] w-full max-w-[34rem] overflow-hidden rounded-2xl bg-[radial-gradient(90%_70%_at_50%_35%,#6e0d1d,#24060b_60%,#09070a)] ring-1 ring-white/10 lg:order-2">
          <Image src="/images/sagar-blazer.webp" alt="Sagar Babar in a navy blazer and white shirt" fill sizes="(max-width: 1024px) 100vw, 40vw" quality={90} className="object-cover object-top pt-8" />
        </div>
        <div className="grid gap-8 lg:order-1 lg:gap-20 lg:text-right">{[0, 1].map((k) => fact(k, ""))}</div>
        <div className="grid gap-8 lg:order-3 lg:gap-20">{[2, 3].map((k) => fact(k, ""))}</div>
      </div>
    </section>
  );
}

/* 5. Formats as bars on one 90-minute scale. */
export function SPTime() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section aria-label={t("Formats and length")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Four formats" title="How Much Time Do You Have?" />
      <ul className="gutter">
        {formats.map((f, k) => {
          const day = f.from === 100;
          return (
            <motion.li key={f.name} {...rise(k * 0.06)} className="border-t border-veil/15 py-5 lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-center lg:gap-10 lg:py-6">
              <div>
                <h3 className="font-display text-[clamp(2rem,3.4vw,3.4rem)] leading-[0.92] tracking-wide text-bone">{t(f.name)}</h3>
                <p className="mt-1 text-base leading-relaxed text-mist">{t(f.best)}</p>
              </div>
              <div className="relative mt-4 h-14 overflow-hidden rounded-xl bg-[#16161d] text-paper lg:mt-0 lg:h-20">
                {!day && <span aria-hidden className="absolute inset-y-0 left-0 bg-blaze-deep/60" style={{ width: `${f.to}%` }} />}
                <motion.span
                  className="absolute inset-y-0 left-0 rounded-r-xl bg-crimson"
                  style={{ width: `${day ? 100 : f.from}%` }}
                  initial={{ clipPath: reduced ? "inset(0% 0% 0% 0%)" : "inset(0% 100% 0% 0%)" }}
                  whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 1, delay: reduced ? 0 : 0.15, ease: EASE }}
                />
                <span className="absolute inset-y-0 left-0 flex items-center whitespace-nowrap px-4 font-display text-[clamp(1.5rem,2.6vw,2.6rem)] tracking-wide lg:px-6">{t(f.time)}</span>
              </div>
            </motion.li>
          );
        })}
      </ul>
      <p className="gutter max-w-3xl text-base leading-relaxed text-mist">{t("If your audience is hearing about business for the first time, choose a talk with a long question time. Their questions will show you what they really want to know. If they already run a business, a workshop is worth much more to them than a keynote, because they can work on their own numbers in the room.")}</p>
    </section>
  );
}

/* 6. Organiser timeline under one wide photo of a full hall. */
export function SPSteps() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section aria-label={t("From your request to the stage")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="For organisers" title="From Request to Stage" />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative h-[13rem] overflow-hidden rounded-2xl ring-1 ring-white/10 sm:h-[18rem] lg:h-auto lg:aspect-[1280/364]">
          <Image src="/images/gallery/reci-08.webp" alt="Students and guests together after a session at NMIET, March 2026" fill sizes="(max-width: 1024px) 144vw, 96vw" quality={90} className="object-cover" />
        </div>
      </motion.div>
      <div className="gutter relative mt-8 lg:mt-10">
        <ol className="relative grid gap-7 border-l-2 border-veil/15 pl-6 lg:grid-cols-5 lg:gap-6 lg:border-l-0 lg:border-t-2 lg:pl-0">
          <motion.span aria-hidden className="absolute -top-0.5 left-0 hidden h-0.5 w-full origin-left bg-crimson-2 lg:block" initial={{ scaleX: reduced ? 1 : 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: "-15% 0px" }} transition={{ duration: 1.6, ease: EASE }} />
          {steps.map((s, k) => (
            <motion.li key={s.when} {...rise(k * 0.1)} className="relative lg:pt-7">
              <span aria-hidden className="absolute -left-[calc(1.5rem+9px)] top-1 size-4 rounded-full bg-crimson-2 ring-4 ring-ink lg:-top-[9px] lg:left-0" />
              <p className="text-base font-semibold text-crimson-2">{t(s.when)}</p>
              <h3 className="mt-1 font-display text-[clamp(1.9rem,2.4vw,2.5rem)] leading-[0.95] tracking-wide text-bone">{t(s.what)}</h3>
              <p className="mt-2 text-base leading-relaxed text-mist">{t(s.text)}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* The site's standard FAQ. */
export function SPFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions from organisers")} className="pt-16 lg:pt-24">
      <Faq items={spFaqs} kicker="Before you ask" title="Questions From Organisers" intro="Topics, languages, fees, small towns and online sessions." />
    </section>
  );
}
