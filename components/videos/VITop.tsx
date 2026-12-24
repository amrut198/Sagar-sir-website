"use client";

import { photoAlt } from "@/lib/photo-alt";
import { useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { SOCIAL_PROFILES } from "@/lib/site-config";
import { fifteen, problems, topics } from "./data";
import { Screen, thumb, useSwitchVideo } from "./Player";

/* 1. Hero: one cinema screen, and four problems that change what is on it. */
export function VIHero() {
  const reduced = useReducedMotionPref();
  const [i, setI] = useState(0);
  const switchTo = useSwitchVideo("hero");
  const fade = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: reduced ? 0 : d, ease: EASE } });
  return (
    <section aria-labelledby="videos-title" className="relative isolate overflow-hidden pb-4 pt-24 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:pb-10 lg:pt-28">
      <div aria-hidden className="absolute inset-0 -z-10 hidden lg:block">
        <Image key={problems[i].video.id} src={thumb(problems[i].video.id)} alt={photoAlt(thumb(problems[i].video.id))} fill sizes="30vw" className="scale-110 object-cover opacity-45 blur-3xl light:opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink from-15% via-ink/50 via-60% to-ink/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink" />
      </div>
      <div className="gutter grid items-center gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <div>
          <motion.p {...fade(0.05)} className="font-serif text-[clamp(1.5rem,2.4vw,2.3rem)] italic leading-tight text-crimson-2">
            Free business videos in Marathi
          </motion.p>
          <motion.h1 {...fade(0.12)} id="videos-title" className="mt-2 font-display uppercase leading-[0.86] tracking-wide text-bone">
            <span className="block text-[clamp(1.6rem,2.6vw,2.6rem)] leading-none">Sagar Babar YouTube</span>{" "}
            <span className="mt-2 block text-balance text-[clamp(3.6rem,8vw,8.4rem)]">One problem at a time</span>
          </motion.h1>
          <motion.p {...fade(0.2)} className="mt-4 max-w-md text-base leading-relaxed text-bone/90 lg:mt-6">
            Ten minutes between customers is enough. Pick what is troubling you and press play.
          </motion.p>
          <motion.a {...fade(0.28)} href={SOCIAL_PROFILES.youtube} target="_blank" rel="noopener noreferrer" className="mt-6 hidden min-h-12 items-center gap-2 rounded-full border border-veil/30 px-6 text-base font-bold text-bone transition hover:border-bone lg:inline-flex">
            Subscribe on YouTube <ArrowUpRight className="size-4" aria-hidden />
          </motion.a>
        </div>
        <motion.div {...fade(0.2)}>
          <Screen slot="hero" video={problems[i].video} preload sizes="(max-width: 1024px) 100vw, 58vw" />
        </motion.div>
      </div>
      <motion.div {...fade(0.35)} role="group" aria-label="What is troubling you?" className="gutter mt-4 grid grid-cols-2 gap-2 lg:mt-10 lg:grid-cols-4 lg:gap-3">
        {problems.map((p, k) => (
          <button
            key={p.label}
            type="button"
            aria-pressed={k === i}
            onClick={() => {
              setI(k);
              switchTo(p.video.id);
            }}
            className={`min-h-14 rounded-2xl px-4 py-3 text-left font-display text-[clamp(1.5rem,2.3vw,2.4rem)] leading-none tracking-wide transition-colors duration-300 lg:px-6 lg:py-5 ${k === i ? "bg-crimson text-white" : "bg-ink-2 text-bone ring-1 ring-inset ring-veil/15 hover:bg-ink-3"}`}
          >
            {p.label}
          </button>
        ))}
      </motion.div>
      <div className="gutter mt-4 lg:hidden">
        <a href={SOCIAL_PROFILES.youtube} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-veil/30 px-6 text-base font-bold text-bone">
          Subscribe on YouTube <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </div>
    </section>
  );
}

/* 2. The series: every problem on one number board beside the player. */
export function VIFifteen() {
  const { rise } = useRise();
  const [i, setI] = useState(0);
  const switchTo = useSwitchVideo("fifteen");
  const { video } = fifteen[i];
  return (
    <section aria-label="15 Problems, 15 Solutions" className="pt-16 lg:pt-24">
      <SectionHeading kicker="The series" title="15 Problems, 15 Solutions" aside={<p className="max-w-sm text-base leading-relaxed text-mist">This is a series on fifteen problems that Marathi business owners face, from finding capital to handling distractions. Most of the videos take about two minutes, so begin with the problem you have today.</p>} />
      <div className="gutter grid gap-3 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-6">
        <motion.div {...rise(0, 40)}>
          <Screen slot="fifteen" video={video} sizes="(max-width: 1024px) 100vw, 58vw" />
          <p aria-live="polite" className="mt-3 flex items-baseline gap-3 text-lg font-semibold leading-snug text-bone lg:mt-5">
            <span className="font-display text-3xl font-normal leading-none text-crimson-2">{i + 1}</span> {video.title}
          </p>
        </motion.div>
        <motion.ol {...rise(0.1, 40)} className="grid auto-rows-fr grid-cols-3 gap-2 lg:aspect-[5/4.35] lg:self-start">
          {fifteen.map((f, k) => (
            <li key={f.video.id}>
              <button
                type="button"
                aria-pressed={k === i}
                onClick={() => {
                  setI(k);
                  switchTo(f.video.id);
                }}
                className={`flex size-full min-h-[4.5rem] flex-col justify-between rounded-xl p-2.5 text-left transition-colors duration-300 lg:p-3 ${k === i ? "bg-crimson text-white" : "bg-ink-2 text-bone ring-1 ring-inset ring-veil/10 hover:bg-ink-3"}`}
              >
                <span className={`font-display text-2xl leading-none lg:text-[clamp(1.5rem,2.6vw,2.6rem)] ${k === i ? "" : "text-crimson-2"}`}>{k + 1}</span>
                <span className="text-sm font-semibold leading-tight">{f.word}</span>
              </button>
            </li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}

/* 3. The library: choose a topic; the small videos swap places with the large one. */
export function VILibrary() {
  const { rise } = useRise();
  const [t, setT] = useState(0);
  const [main, setMain] = useState(topics[0].videos[0].id);
  const switchTo = useSwitchVideo("library");
  const topic = topics[t];
  const big = topic.videos.find((x) => x.id === main) ?? topic.videos[0];
  const show = (id: string) => {
    setMain(id);
    switchTo(id);
  };
  return (
    <section aria-label="Videos by topic" className="pt-16 lg:pt-24">
      <SectionHeading kicker="The library" title="Find It by Topic" />
      <div role="group" aria-label="Topic" className="gutter rail flex justify-between gap-3 overflow-x-auto sm:justify-start sm:gap-8 border-b border-veil/15 lg:gap-12">
        {topics.map((x, k) => (
          <button
            key={x.name}
            type="button"
            aria-pressed={k === t}
            onClick={() => {
              setT(k);
              show(x.videos[0].id);
            }}
            className={`shrink-0 border-b-4 pb-3 pt-2 font-display text-[clamp(1.6rem,4.2vw,4.2rem)] leading-none tracking-wide transition-colors ${k === t ? "border-crimson-2 text-bone" : "border-transparent text-smoke hover:text-bone"}`}
          >
            {x.name}
          </button>
        ))}
      </div>
      <motion.div {...rise(0, 40)} className="gutter mt-5 grid gap-4 lg:mt-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-6">
        <div>
          <Screen slot="library" video={big} sizes="(max-width: 1024px) 100vw, 64vw" />
          <p aria-live="polite" className="mt-4 font-display text-[clamp(1.8rem,3.4vw,3.4rem)] leading-[0.95] tracking-wide text-bone">{big.title}</p>
          <Link href={topic.next.href} className="mt-3 inline-flex min-h-11 items-center gap-2 text-base font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">
            {topic.next.label} <ArrowRight className="size-4 shrink-0" aria-hidden />
          </Link>
        </div>
        <ul className="grid grid-cols-2 content-start gap-3 lg:grid-cols-1 lg:gap-5">
          {topic.videos
            .filter((x) => x.id !== big.id)
            .map((x) => (
              <li key={x.id}>
                <button type="button" onClick={() => show(x.id)} className="group block w-full text-left">
                  <span className="relative block aspect-video overflow-hidden rounded-2xl ring-1 ring-white/15">
                    <Image src={thumb(x.id)} alt={photoAlt(thumb(x.id))} fill sizes="(max-width: 1024px) 50vw, 32vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  </span>
                  <span className="mt-2 block text-base font-semibold leading-snug text-bone group-hover:text-crimson-2">
                    {x.title} <span className="whitespace-nowrap font-normal text-mist">{x.len}</span>
                  </span>
                </button>
              </li>
            ))}
        </ul>
      </motion.div>
    </section>
  );
}
