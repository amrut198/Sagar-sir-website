"use client";

import { photoAlt } from "@/lib/photo-alt";
import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { crimson } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { useRise } from "@/components/mentorship/MT";
import { formats, nextEvent, past } from "./data";

const photo = (id: string) => `/images/gallery/${id}.webp`;
const never = () => () => {};
const isOver = () => Date.now() > Date.parse(`${nextEvent.ends}T23:59:59+05:30`);
const useEventOver = () => useSyncExternalStore(never, isOver, () => false);

/* 1. Hero: a full hall behind the title, and the next confirmed date along the bottom. */
export function EVHero() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const over = useEventOver();
  const fade = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: reduced ? 0 : d, ease: EASE } });
  return (
    <section aria-labelledby="events-title" className="relative isolate overflow-hidden bg-[#07070a] text-paper lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-end">
      <div className="relative h-[19rem] sm:h-[26rem] lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
        <motion.div className="absolute inset-0" initial={{ scale: reduced ? 1 : 1.08 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: EASE }}>
          <Image src={photo("conclave-02")} alt="A full hall of founders at the Global Entrepreneurs Conclave in Dubai" fill preload sizes="(max-width: 1024px) 108vw, 100vw" quality={90} className="object-cover object-[40%_60%]" />
        </motion.div>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] to-transparent to-60% lg:from-10% lg:via-[#07070a]/75 lg:via-50% lg:to-[#07070a]/20 lg:to-100%" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#07070a]/85 to-transparent" />
      </div>
      <div className="gutter relative -mt-10 lg:mt-0 lg:pt-40">
        <motion.h1 id="events-title" {...fade(0.1)} className="font-serif text-balance text-[clamp(1.4rem,2.6vw,2.5rem)] italic leading-tight text-[#ff3d5a]">
          {t("Business meetups in Pune and near you")}
        </motion.h1>
        <motion.p {...fade(0.2)} className="hero-line mt-2 max-w-[15ch] text-balance font-display text-[clamp(3.5rem,9.4vw,9.6rem)] uppercase leading-[0.86] tracking-wide">
          {t("Meet owners who get it")}
        </motion.p>
        <motion.p {...fade(0.3)} className="mt-4 max-w-xl text-base leading-relaxed text-paper/90 lg:text-lg">
          {t("When a customer has not paid for three months, who do you ask? Spend a day with owners who have faced the same thing.")}
        </motion.p>
      </div>
      <motion.div {...fade(0.4)} className="gutter relative pb-8 pt-6 lg:pb-10 lg:pt-10">
        <a href="#upcoming" className="group flex items-center justify-between gap-4 rounded-2xl bg-crimson px-5 py-4 text-white transition-colors hover:bg-blaze-deep lg:px-8 lg:py-5">
          <span className="flex flex-col gap-1 lg:flex-row lg:items-baseline lg:gap-6">
            <span className="font-display text-[clamp(1.7rem,3vw,3rem)] leading-none tracking-wide">{t(over ? "Hear about the next date first" : nextEvent.dates)}</span>
            <span className="text-base font-semibold">{over ? t("Dates go to the free community first") : `${t(nextEvent.short)}, ${t(nextEvent.venue)}`}</span>
          </span>
          <ArrowRight className="size-6 shrink-0 rotate-90 transition-transform group-hover:translate-y-1" aria-hidden />
        </a>
      </motion.div>
    </section>
  );
}

/* 2. The next event as one large date poster. */
export function EVNext() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const over = useEventOver();
  return (
    <section aria-label={t("Upcoming events")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Upcoming" title={over ? "The Next Date" : "Keep These Days Free"} aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("We list an event here only when its date, venue and fee are fixed, because owners plan their week around these. If another organisation is running it, the listing says so, and you register with them.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative isolate overflow-hidden rounded-2xl text-paper ring-1 ring-white/10">
          <PosterBackdrop palette={crimson} />
          {over ? (
            <p className="relative max-w-3xl p-6 font-display text-[clamp(2.4rem,4.6vw,4.6rem)] leading-[0.92] tracking-wide lg:p-12">{t("The next date is being fixed. The community will hear it first.")}</p>
          ) : (
            <div className="relative grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <div className="p-5 sm:p-8 lg:p-12">
                <p className="-ml-[0.04em] flex gap-[0.16em] font-display text-[clamp(5.5rem,16vw,15rem)] leading-[0.8] tracking-tight" aria-label={t(nextEvent.dates)}>
                  {nextEvent.days.map((d, k) => (
                    <motion.span key={d} aria-hidden {...rise(k * 0.12, 60)} className={k ? "border-l border-white/25 pl-[0.16em]" : ""}>
                      {d}
                    </motion.span>
                  ))}
                </p>
                <p className="mt-4 font-display text-[clamp(1.8rem,3.4vw,3.4rem)] leading-none tracking-wide text-[#d9b46a]">{t(nextEvent.month)}</p>
                <h3 className="mt-6 font-display text-[clamp(2.1rem,4.2vw,4.4rem)] leading-[0.92] tracking-wide lg:mt-10">{t(nextEvent.name)}</h3>
                <a href={nextEvent.href} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-14 items-center gap-2 rounded-full bg-paper px-7 text-base font-bold text-[#0b0a0d] transition hover:bg-white">
                  {t("Register on the GEF site")} <ArrowUpRight className="size-5" aria-hidden />
                </a>
              </div>
              <div className="relative flex min-h-[33rem] flex-col justify-end">
                <Image src={photo("conclave-01")} alt="Two guests in conversation on stage at the Global Entrepreneurs Conclave in Dubai" fill sizes="(max-width: 1024px) 100vw, 42vw" quality={90} className="object-cover object-[25%_30%] max-lg:!h-[19rem]" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#09070a] from-45% via-[#09070a]/70 via-60% to-transparent lg:from-35%" />
                <dl className="relative p-5 sm:p-8 lg:p-10">
                  {nextEvent.facts.map((f) => (
                    <div key={f.label} className="flex gap-4 border-t border-white/20 py-3 text-base leading-snug">
                      <dt className="w-28 shrink-0 text-haze">{t(f.label)}</dt>
                      <dd className="font-semibold">{t(f.value)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          )}
        </div>
        <p className="mt-5 flex flex-wrap items-center gap-x-3 text-base leading-relaxed text-mist">
          {t("Workshops and meetups are announced in the free WhatsApp community first.")}
          <Link href="/growth" className="inline-flex min-h-11 items-center gap-2 font-bold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">
            {t("Join the community")} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </p>
      </motion.div>
    </section>
  );
}

/* 3. Formats: four tall photos; the chosen one opens wide. On phones all four are open. */
export function EVFormats() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const [i, setI] = useState(0);
  return (
    <section aria-label={t("Kinds of events")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Four formats" title="Which Room Is Yours?" />
      <motion.ul {...rise(0, 40)} className="gutter flex flex-col gap-3 lg:h-[34rem] lg:flex-row">
        {formats.map((f, k) => (
          <li key={f.name} className={`relative h-[21rem] overflow-hidden rounded-2xl text-paper ring-1 ring-white/10 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:h-full lg:min-w-0 lg:basis-0 ${k === i ? "lg:grow-[3]" : "lg:grow"}`}>
            <button type="button" aria-pressed={k === i} onClick={() => setI(k)} onMouseEnter={() => setI(k)} onFocus={() => setI(k)} className="absolute inset-0 size-full text-left max-lg:pointer-events-none">
              <Image src={photo(f.img)} alt={photoAlt(photo(f.img))} fill sizes="(max-width: 1024px) 96vw, 55vw" quality={90} style={{ objectPosition: f.pos }} className="object-cover" />
              <span aria-hidden className={`absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/10 transition-colors duration-500 ${k === i ? "" : "lg:bg-black/35"}`} />
              <span className="absolute inset-x-0 bottom-0 block p-5 xl:p-7">
                <span className={`block font-display leading-[0.9] tracking-wide ${k === i ? "text-[clamp(2.6rem,4.6vw,4.6rem)] lg:whitespace-nowrap" : "text-[2.6rem] lg:text-[clamp(1.6rem,2.6vw,2.8rem)]"}`}>{t(f.name)}</span>
                <span className={`mt-3 block text-base leading-relaxed lg:w-[30rem] lg:max-w-[38vw] lg:text-lg ${k === i ? "" : "lg:hidden"}`}>
                  <span className="block font-semibold">{t(f.what)}</span>
                  <span className="block text-paper/90">{t(f.why)}</span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </motion.ul>
    </section>
  );
}

/* 4. Past events: places written large over their photos. */
export function EVPast() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Past events")} className="pt-16 lg:pt-24">
      <SectionHeading
        kicker="Past events"
        title="See Who Was in the Room"
        aside={
          <Link href="/gallery" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-veil/30 px-6 text-base font-bold text-bone transition hover:border-bone">
            {t("Open the gallery")} <ArrowRight className="size-4" aria-hidden />
          </Link>
        }
      />
      <div className="gutter grid gap-3 lg:grid-cols-12 lg:gap-4">
        {past.map((p, k) => (
          <motion.div key={p.place} {...rise((k % 3) * 0.08, 40)} className={`h-[17rem] sm:h-[22rem] lg:h-auto lg:min-h-[18rem] ${p.span}`}>
            <Link href={p.href} className="group relative block size-full overflow-hidden rounded-2xl text-paper ring-1 ring-white/10">
              <Image src={photo(p.img)} alt={`${p.place}: ${p.line}`} fill sizes={k % 3 ? "(max-width: 1024px) 96vw, 42vw" : "(max-width: 1024px) 96vw, 96vw"} quality={90} style={{ objectPosition: p.pos }} className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]" />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 lg:p-7">
                <span>
                  <span className={`block font-display leading-[0.88] tracking-wide ${k ? "text-[clamp(2.6rem,4vw,4rem)]" : "text-[clamp(3rem,4.6vw,4.6rem)]"}`}>{t(p.place)}</span>
                  <span className="mt-2 block text-base leading-snug text-paper/90">{t(p.line)}</span>
                </span>
                <ArrowUpRight className="size-6 shrink-0" aria-hidden />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
