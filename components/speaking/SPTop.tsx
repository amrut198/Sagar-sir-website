"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { crimson } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { useLanguage } from "@/app/i18n";
import { PlayerProvider, Screen } from "@/components/videos/Player";
import { audiences, stagesSpoken, talks, topics, type Audience } from "./data";

const TopicContext = createContext<{ topic: string; setTopic: (t: string) => void }>({ topic: "", setTopic: () => {} });
export const useTopic = () => useContext(TopicContext);

/* The talk chosen in the list is also the one selected in the booking form. */
export function TopicProvider({ children }: { children: ReactNode }) {
  const [topic, setTopic] = useState(topics[0].title);
  return <TopicContext.Provider value={{ topic, setTopic }}>{children}</TopicContext.Provider>;
}

/* 1. Hero: the stage across the whole screen, and the title in one line under it. */
export function SPHero() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const fade = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: reduced ? 0 : d, ease: EASE } });
  return (
    <section aria-labelledby="speaking-title" className="relative isolate overflow-hidden bg-[#07070a] text-paper lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-end">
      <div className="relative h-[24rem] sm:h-[30rem] lg:absolute lg:inset-x-0 lg:top-0 lg:-z-10 lg:h-[78svh]">
        <Image src="/images/course-s1.webp" alt="Sagar Babar holding a microphone, in conversation on stage at an MEDC event" fill preload sizes="(max-width: 1024px) 180vw, 115vw" quality={90} className="object-cover object-[21%_20%] lg:object-[50%_10%]" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] to-transparent to-45%" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#07070a]/90 via-[#07070a]/70 via-45% to-transparent lg:h-44" />
      </div>
      <div className="gutter relative -mt-16 pb-8 lg:mt-0 lg:pb-10">
        <motion.h1 {...fade(0.15)} id="speaking-title" className="font-display text-[clamp(4rem,9.6vw,11rem)] uppercase leading-[0.84] tracking-wide lg:whitespace-nowrap">
          {t("Marathi business speaker")}
        </motion.h1>
        <div className="mt-5 lg:mt-6 lg:flex lg:items-end lg:justify-between lg:gap-12">
          <motion.p {...fade(0.28)} className="max-w-2xl text-balance font-serif text-[clamp(1.5rem,2.3vw,2.3rem)] leading-tight">
            {t("Your audience gives up an hour. Sagar Babar sends them home with something to try the next morning.")}
          </motion.p>
          <motion.div {...fade(0.38)} className="mt-6 flex shrink-0 flex-wrap gap-3 lg:mt-0">
            <a href="#booking" className="inline-flex min-h-14 items-center gap-2 rounded-full bg-crimson px-7 text-base font-bold text-white transition hover:bg-blaze-deep">
              {t("Invite Sagar")} <ArrowRight className="size-5" aria-hidden />
            </a>
            <a href="#topics" className="inline-flex min-h-14 items-center rounded-full border border-white/35 px-7 text-base font-bold transition hover:border-white hover:bg-white/10">
              {t("See the 7 talks")}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* 2. Proof: two full talks to watch, then his stages set like film credits. */
export function SPWatch() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Watch Sagar speak")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Before you invite him" title="Watch Him Speak" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("Two full talks. Watch a few minutes and decide if he suits your audience.")}</p>} />
      <PlayerProvider>
        <div className="gutter grid gap-8 lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)] lg:items-end lg:gap-6">
          {talks.map((talk, k) => (
            <motion.article key={talk.stage} {...rise(k * 0.1, 40)}>
              <Screen slot={`talk-${k}`} video={talk.video} sizes={k ? "(max-width: 1024px) 100vw, 38vw" : "(max-width: 1024px) 100vw, 60vw"} />
              <h3 className={`mt-4 font-display leading-[0.9] tracking-wide text-bone ${k ? "text-[clamp(2.2rem,3.2vw,3.2rem)]" : "text-[clamp(2.6rem,4.6vw,4.6rem)]"}`}>{t(talk.stage)}</h3>
              <p className="mt-2 max-w-xl text-base leading-relaxed text-mist lg:text-lg">{t(talk.title)}</p>
            </motion.article>
          ))}
        </div>
      </PlayerProvider>
      <motion.div {...rise(0, 40)} className="gutter mt-14 text-center lg:mt-20">
        <p className="font-serif text-[clamp(1.6rem,2.6vw,2.5rem)] italic text-crimson-2">{t("100+ talks and speaking platforms")}</p>
        <ul className="mx-auto mt-5 flex max-w-6xl flex-wrap items-start justify-center gap-x-8 gap-y-5 lg:gap-x-12 lg:gap-y-7">
          {stagesSpoken.map((s) => (
            <li key={s.name}>
              <span className="block font-display text-[clamp(1.9rem,4vw,4rem)] leading-[0.9] tracking-wide text-bone">{t(s.name)}</span>
              <span className="mt-1.5 block text-sm text-mist lg:text-base">{t(s.role)}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}

/* 3. The talks: large titles that open into an outline; the filter keeps only what suits the audience. */
export function SPTopics() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  const { setTopic } = useTopic();
  const [who, setWho] = useState<Audience | null>(null);
  const [open, setOpen] = useState<string | null>(topics[0].title);
  const shown = who ? topics.filter((t) => t.fits.includes(who)) : topics;
  const pick = (a: Audience | null) => {
    setWho(a);
    setOpen((a ? topics.find((t) => t.fits.includes(a)) : topics[0])!.title);
  };
  return (
    <section aria-label={t("Talk topics")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="7 talks" title="Who Is in Your Hall?" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("Choose your audience to see the talks that suit them. Most talks can be changed to fit your group, so treat these outlines as a starting point.")}</p>} />
      <div role="group" aria-label={t("Show talks for")} className="gutter flex flex-wrap gap-2">
        {[null, ...audiences].map((a) => (
          <button key={a ?? "all"} type="button" aria-pressed={who === a} onClick={() => pick(a)} className={`min-h-12 rounded-full px-5 text-base font-bold transition-colors ${who === a ? "bg-crimson text-white" : "border border-veil/25 text-bone hover:border-bone"}`}>
            {t(a ?? "Everyone")}
          </button>
        ))}
      </div>
      <motion.ul {...rise(0, 40)} className="gutter mt-6 lg:mt-8">
        {shown.map((talk) => {
          const on = open === talk.title;
          const id = `talk-${topics.indexOf(talk)}`;
          return (
            <li key={talk.title} className={`relative isolate overflow-hidden transition-colors ${on ? "my-3 rounded-2xl text-paper ring-1 ring-white/10" : "border-t border-veil/15 text-bone"}`}>
              {on && <PosterBackdrop palette={crimson} />}
              <h3 className="relative">
                <button type="button" aria-expanded={on} aria-controls={id} onClick={() => setOpen(on ? null : talk.title)} className={`flex w-full items-center justify-between gap-5 text-left transition-[padding] duration-300 ${on ? "p-5 pb-0 lg:p-10 lg:pb-0" : "py-4 hover:text-crimson-2 lg:py-5"}`}>
                  <span className="font-display text-[clamp(2rem,4.6vw,4.6rem)] leading-[0.92] tracking-wide">{t(talk.title)}</span>
                  <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full border border-current">
                    {on ? <Minus className="size-5" /> : <Plus className="size-5" />}
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div id={id} className="relative overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}>
                    <div className="grid gap-6 p-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,3fr)] lg:gap-12 lg:p-10 lg:pt-6">
                      <div>
                        <p className="font-serif text-[clamp(1.5rem,2vw,2rem)] leading-tight">{t(talk.line)}</p>
                        <p className="mt-4 text-base leading-relaxed text-haze">{t("Suits")}: {t(talk.best)}</p>
                      </div>
                      <ul>
                        {talk.outline.map((o) => (
                          <li key={o} className="border-t border-white/20 py-3 text-base leading-snug">{t(o)}</li>
                        ))}
                      </ul>
                      <div className="flex flex-col items-start justify-between gap-5">
                        <p>
                          <span className="block text-base text-[#d9b46a]">{t("They take home")}</span>
                          <span className="mt-1 block text-lg font-semibold leading-snug">{t(talk.take)}</span>
                        </p>
                        <a href="#booking" onClick={() => setTopic(talk.title)} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-paper px-6 text-base font-bold text-[#0b0a0d] transition hover:bg-white">
                          {t("Ask for this talk")} <ArrowRight className="size-4" aria-hidden />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </motion.ul>
    </section>
  );
}
