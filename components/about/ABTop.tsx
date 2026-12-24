"use client";

import { useLanguage } from "@/app/i18n";
import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import { EASE, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import Link from "@/components/shared/SiteLink";
import { useCinema } from "@/components/videos/VICinema";
import { photoAlt } from "@/lib/photo-alt";
import { heroFacts, onScreen, steps, story, storyVideo } from "./data";

/* 1. Hero: a large photo of him at his company, three short lines about what he has done, and his numbers. His own story on video starts from the corner. */
export function ABHero() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const open = useCinema();
  const fade = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 26 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: reduced ? 0 : d, ease: EASE } });
  return (
    <section aria-labelledby="about-title" className="relative isolate overflow-hidden bg-ink text-bone">
      <div className="lg:flex lg:min-h-[calc(100svh-4.5rem)] lg:flex-col lg:justify-end">
        <div className="relative h-[27rem] overflow-hidden sm:h-[36rem] lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:h-auto lg:w-[66%]">
          <motion.div className="absolute inset-0 origin-[45%_30%]" initial={{ scale: reduced ? 1 : 1.1 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: EASE }}>
            <Image src="/images/course-linkedin.webp" alt="Sagar Babar in a light blue blazer at the Comsense office" fill preload sizes="(max-width: 1024px) 110vw, 75vw" quality={90} className="object-cover object-[38%_22%]" />
          </motion.div>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink to-transparent to-25% lg:bg-gradient-to-r lg:from-ink lg:from-2% lg:via-ink/60 lg:via-20% lg:to-40%" />
          <div aria-hidden className="absolute inset-x-0 top-0 hidden h-40 bg-gradient-to-b from-ink via-ink/65 to-transparent lg:block" />
        </div>
        <div className="gutter relative -mt-12 pb-9 lg:mt-0 lg:w-[56%] lg:pb-12 lg:pt-28">
          <h1 id="about-title" className="font-display uppercase tracking-wide">
            <motion.span {...fade(0.05)} className="block font-sans text-lg font-semibold normal-case tracking-normal text-crimson-2">
              {t("Sagar Babar, business coach")}
            </motion.span>{" "}
            <motion.span {...fade(0.12)} className="hero-line mt-2 block text-[clamp(4rem,7.6vw,7.4rem)] max-[374px]:text-[3.5rem] leading-[0.86]">
              {t("Worked at IBM.")}
            </motion.span>{" "}
            <motion.span {...fade(0.22)} className="hero-line block text-[clamp(4rem,7.6vw,7.4rem)] max-[374px]:text-[3.5rem] leading-[0.86]">
              {t("Built Comsense.")}
            </motion.span>{" "}
            <motion.span {...fade(0.32)} className="hero-line block text-[clamp(4rem,7.6vw,7.4rem)] max-[374px]:text-[3.5rem] leading-[0.86] text-crimson-2">
              {t("Now I teach you.")}
            </motion.span>
          </h1>
          <motion.p {...fade(0.42)} className="mt-5 max-w-md text-base leading-relaxed text-mist">
            {t("I grew up in Junnar, a small town. Today I run a technology company in Pune, and I teach business in Marathi, the language you think in.")}
          </motion.p>
          <motion.div {...fade(0.5)} className="mt-6 flex flex-wrap gap-2.5">
            <Link href="/courses/business-1.0" className="inline-flex min-h-14 items-center gap-2 rounded-full bg-crimson px-7 text-base font-bold text-white transition hover:bg-blaze-deep">
              {t("Start with Business 1.0")} <ArrowRight className="size-4" aria-hidden />
            </Link>
          </motion.div>
          <motion.dl {...fade(0.58)} className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-veil/20 pt-5 sm:grid-cols-4">
            {heroFacts.map((f) => (
              <div key={f.big} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-sm leading-snug text-mist">{t(f.text)}</dt>
                <dd className="whitespace-nowrap font-display text-4xl leading-none xl:text-5xl tracking-wide">{t(f.big)}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
        <button
          type="button"
          onClick={(e) => open({ video: storyVideo, list: [], from: e.currentTarget.getBoundingClientRect() })}
          className="group flex w-full items-center gap-5 bg-[#0e0e13] px-5 py-5 text-left text-paper transition-colors hover:bg-[#16161d] sm:px-8 lg:absolute lg:bottom-[4.5rem] lg:right-0 lg:w-auto lg:py-6"
        >
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-crimson text-white transition-transform duration-500 group-hover:scale-110">
            <Play className="size-5 fill-current" aria-hidden />
          </span>
          <span>
            <span className="block font-display text-[1.9rem] leading-none tracking-wide">{t("Why I left my job abroad")}</span>
            <span className="mt-1.5 block text-base text-haze">{t("Watch the interview,")} {storyVideo.len}</span>
          </span>
        </button>
      </div>
      <p className="gutter flex min-h-[4.5rem] items-center bg-[#6e0d1d] py-4 font-serif text-[clamp(1.25rem,1.9vw,1.6rem)] italic leading-snug text-paper">{t("“An invoice is not money until it is paid.”")}</p>
    </section>
  );
}

/* 2. Journey: he stands large at the left by a window, and a line with years grows down the other side as you scroll. */
export function ABJourney() {
  const { t } = useLanguage();
  const { rise, reduced } = useRise();
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 0.75", "end 0.6"] });
  const grow = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section aria-labelledby="ab-journey-title" className="bg-ink text-bone">
      <div className="lg:grid lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
        <div>
          <div className="relative h-[26rem] overflow-hidden sm:h-[34rem] lg:sticky lg:top-0 lg:h-[100svh]">
            <Image src="/images/course-business-1.webp" alt="Portrait of Sagar Babar by a window" fill sizes="(max-width: 1024px) 130vw, 110vw" quality={90} className="object-cover object-[44%_60%]" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink to-transparent to-20% lg:bg-gradient-to-l lg:to-18%" />
          </div>
        </div>
        <div className="gutter pb-16 pt-6 lg:pb-28 lg:pl-10 lg:pt-28">
          <motion.h2 {...rise()} id="ab-journey-title" className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.88] tracking-wide">
            {t("From Junnar")} <span className="block text-crimson-2">{t("to Five Countries")}</span>
          </motion.h2>
          <ol ref={list} className="relative mt-9 lg:mt-14">
            <span aria-hidden className="absolute bottom-0 left-[0.4375rem] top-3 w-0.5 bg-veil/15" />
            <motion.span aria-hidden style={{ scaleY: reduced ? 1 : grow }} className="absolute bottom-0 left-[0.4375rem] top-3 w-0.5 origin-top bg-crimson" />
            {steps.map((s) => (
              <motion.li key={s.when} {...rise(0, 30)} className="relative pb-10 pl-10 last:pb-0 lg:pb-14 lg:pl-14">
                <span aria-hidden className="absolute left-0 top-2.5 size-4 rounded-full border-[3px] border-ink bg-crimson ring-2 ring-crimson" />
                <p className="font-display text-[clamp(2.4rem,3.8vw,3.7rem)] leading-[0.9] tracking-wide">{t(s.when)}</p>
                <h3 className="mt-1.5 text-lg font-semibold leading-snug text-crimson-2">{t(s.title)}</h3>
                <p className="mt-2 max-w-lg text-base leading-[1.7] text-mist">{t(s.text)}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* 3. Why: the question he keeps hearing, set large over him at his desk. */
export function ABWhy() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-labelledby="ab-why-title" className="relative isolate overflow-hidden bg-[#0b0a0d] text-paper lg:flex lg:min-h-[56rem] lg:items-end">
      <div className="relative h-[26rem] sm:h-[36rem] lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
        <Image src="/images/course-s4.webp" alt="Sagar Babar at his desk, ready to record a lesson" fill sizes="(max-width: 1024px) 190vw, 110vw" quality={90} className="object-cover object-[64%_40%] lg:object-[50%_35%]" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0b0a0d] to-transparent to-35% lg:bg-[linear-gradient(to_right,#0b0a0d_8%,rgba(11,10,13,0.72)_38%,transparent_66%)]" />
      </div>
      <div className="gutter relative -mt-8 pb-14 lg:mt-0 lg:pb-20 lg:pt-28">
        <motion.h2 {...rise(0, 40)} id="ab-why-title" className="max-w-[14ch] font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.88] tracking-wide lg:max-w-[12ch]">
          {t("“My shop is full.")} <span className="text-[#ff3d5a]">{t("Where does the money go?”")}</span>
        </motion.h2>
        <motion.div {...rise(0.12, 30)} className="mt-6 max-w-lg lg:mt-8">
          <p className="text-base leading-[1.7]">{t("I hear this from owners every time I go home. They run shops, farms, agencies and home kitchens, and they know their trade well. Nobody had taught them pricing, hiring or cash flow. The good lessons were in English, for big-city startups. The Marathi ones were mostly motivation.")}</p>
          <p className="mt-4 text-lg font-semibold">{t("So I started teaching in Marathi.")}</p>
          <Link href="/videos" className="mt-6 inline-flex min-h-14 items-center gap-2.5 rounded-full bg-paper px-7 text-base font-bold text-[#0b0a0d] transition hover:bg-white">
            <Play className="size-4 fill-current" aria-hidden /> {t("Watch a free lesson")}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* 4. The story, and where people have heard it: real interviews that play here, then four short parts in his own words. */
export function ABStory() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const open = useCinema();
  const [first, ...rest] = onScreen;
  const start = (v: (typeof onScreen)[number]) => (e: { currentTarget: HTMLElement }) => open({ video: v.video, list: [], from: e.currentTarget.getBoundingClientRect() });
  return (
    <section aria-labelledby="ab-story-title" className="bg-ink py-16 text-bone lg:py-28">
      <motion.div {...rise()} className="gutter flex flex-wrap items-end justify-between gap-5">
        <h2 id="ab-story-title" className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.88] tracking-wide">
          {t("Hear Me")} <span className="text-crimson-2">{t("on Other Stages")}</span>
        </h2>
        <p className="max-w-sm text-base leading-relaxed text-mist">{t("One TEDxPune talk and four interviews. Press any of them and it plays here, on this page.")}</p>
      </motion.div>
      <motion.div {...rise(0, 50)} className="gutter mt-7 grid gap-6 lg:mt-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <button type="button" onClick={start(first)} aria-label={`${t("Play video:")} ${t(first.video.title)} (${first.video.len})`} className="group relative block min-h-[20rem] w-full overflow-hidden rounded-2xl bg-[#0b0a0d] text-left text-paper sm:min-h-[27rem]">
          <Image src={first.img} alt={photoAlt(first.img)} fill sizes="(max-width: 1024px) 130vw, 75vw" quality={90} style={{ objectPosition: first.pos }} className="object-cover brightness-125 transition-transform duration-700 group-hover:scale-[1.04]" />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent to-55%" />
          <span className="absolute inset-x-0 bottom-0 flex items-center gap-4 p-5 lg:p-8">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-crimson text-white">
              <Play className="size-5 fill-current" aria-hidden />
            </span>
            <span>
              <span className="block font-display text-[clamp(2.2rem,3.6vw,3.4rem)] leading-none tracking-wide">{t(first.show)}</span>
              <span className="mt-1 block text-base">
                {t(first.line)}, {first.video.len}
              </span>
            </span>
          </span>
        </button>
        <div className="grid grid-cols-2 gap-x-4 gap-y-6">
          {rest.map((v) => (
            <button key={v.show} type="button" onClick={start(v)} aria-label={`${t("Play video:")} ${t(v.video.title)} (${v.video.len})`} className="group block self-start text-left">
              <span className="relative block aspect-video overflow-hidden rounded-xl bg-[#0b0a0d]">
                <Image src={v.img} alt={photoAlt(v.img)} fill sizes="(max-width: 1024px) 50vw, 25vw" quality={90} className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              </span>
              <span className="mt-3 flex items-start gap-2.5">
                <Play className="mt-1 size-4 shrink-0 fill-crimson-2 text-crimson-2" aria-hidden />
                <span>
                  <span className="block text-lg font-semibold leading-tight text-bone transition-colors group-hover:text-crimson-2">{t(v.show)}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-mist">
                    {t(v.line)}, {v.video.len}
                  </span>
                </span>
              </span>
            </button>
          ))}
        </div>
      </motion.div>
      <div className="gutter mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {story.map((s, k) => (
          <motion.div key={s.head} {...rise(k * 0.07)} className="border-t border-veil/20 pt-5">
            <h3 className="text-balance font-display text-[clamp(1.9rem,2.4vw,2.3rem)] leading-[0.92] tracking-wide">{t(s.head)}</h3>
            {s.text.map((line) => (
              <p key={line} className="mt-3 text-base leading-[1.7] text-mist">
                {t(line)}
              </p>
            ))}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
