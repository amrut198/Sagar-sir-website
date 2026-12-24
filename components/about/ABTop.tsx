"use client";

import { photoAlt } from "@/lib/photo-alt";
import { useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { heroFacts, journey } from "./data";

/* 1. Hero: the Comsense office fills the screen, he stands on the left and the text on the right, with four facts along the bottom. */
export function ABHero() {
  const reduced = useReducedMotionPref();
  const fade = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: reduced ? 0 : d, ease: EASE } });
  return (
    <section aria-labelledby="about-title" className="relative isolate overflow-hidden bg-[#07070a] text-paper lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-end">
      <div className="relative h-[25rem] sm:h-[32rem] lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
        <Image src="/images/sagar-office-team.webp" alt="Sagar Babar at the Comsense office, with his team at work behind him" fill preload sizes="(max-width: 1024px) 130vw, 100vw" quality={90} className="object-cover object-[27%_0%] lg:object-[0%_8%]" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] to-transparent to-40% lg:to-55%" />
        <div aria-hidden className="absolute inset-0 hidden bg-[linear-gradient(270deg,rgba(7,7,10,0.92)_12%,rgba(7,7,10,0.7)_42%,transparent_64%)] lg:block" />
        <div aria-hidden className="absolute inset-x-0 top-0 hidden h-28 bg-gradient-to-b from-[#07070a]/75 to-transparent lg:block" />
      </div>
      <div className="gutter relative -mt-10 lg:mt-0 lg:pt-32">
        <div className="lg:ml-auto lg:w-[47%]">
          <h1 id="about-title">
            <motion.span {...fade(0.08)} className="block font-serif text-[clamp(1.4rem,2vw,1.9rem)] italic leading-tight text-[#ff3d5a]">
              Sagar Babar, business coach
            </motion.span>{" "}
            <motion.span {...fade(0.16)} className="mt-2 block text-balance font-display text-[clamp(3.4rem,6.6vw,6.8rem)] uppercase leading-[0.88] tracking-wide">
              I teach business in Marathi
            </motion.span>
          </h1>
          <motion.p {...fade(0.26)} className="mt-4 max-w-lg text-base leading-relaxed text-paper/90 lg:mt-5 lg:text-lg">
            Most advice on running a business is in English and written for someone else’s market. I grew up in Junnar, worked at IBM abroad and co-founded a technology company. I teach what I learned, in the language you think in.
          </motion.p>
          <motion.div {...fade(0.34)} className="mt-6 flex flex-wrap gap-3">
            <Link href="/courses/business-1.0" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-6 text-base font-bold text-white transition hover:bg-blaze-deep">
              Start with Business 1.0 <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a href="#journey" className="inline-flex min-h-12 items-center rounded-full border border-white/35 px-6 text-base font-bold transition hover:border-white hover:bg-white/10">
              My journey
            </a>
          </motion.div>
        </div>
      </div>
      <motion.ul {...fade(0.44)} className="gutter relative mt-9 grid grid-cols-2 gap-y-5 pb-9 lg:mt-12 lg:grid-cols-4 lg:pb-10">
        {heroFacts.map((f) => (
          <li key={f.big} className="border-l-2 border-crimson pl-4">
            <span className="block font-display text-4xl leading-none tracking-wide sm:text-5xl">{f.big}</span>
            <span className="mt-1.5 block max-w-[13rem] text-sm leading-snug text-paper/85">{f.text}</span>
          </li>
        ))}
      </motion.ul>
    </section>
  );
}

/* 2. Journey: one photo panel and five steps under it. */
export function ABJourney() {
  const { reduced, rise } = useRise();
  const [i, setI] = useState(0);
  const j = journey[i];
  const arrow = "grid size-12 place-items-center rounded-full border border-white/30 transition hover:border-white hover:bg-white/10 disabled:pointer-events-none disabled:opacity-30";
  return (
    <section aria-label="My journey" className="pt-16 lg:pt-24">
      <SectionHeading kicker="My journey" title="From Junnar to Five Countries" aside={<p className="max-w-sm text-base leading-relaxed text-mist">Five steps, and what each one taught me about business.</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="overflow-hidden rounded-2xl bg-[#0e0e13] text-paper ring-1 ring-white/10 lg:grid lg:h-[31rem] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="relative h-[20rem] overflow-hidden sm:h-[27rem] lg:h-full">
            <AnimatePresence initial={false}>
              <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0, scale: reduced ? 1 : 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.7, ease: EASE }}>
                <Image src={j.img} alt={j.alt} fill sizes="(max-width: 1024px) 96vw, 58vw" quality={90} style={{ objectPosition: j.pos }} className="object-cover" />
              </motion.div>
            </AnimatePresence>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0e0e13] to-transparent to-30% lg:bg-gradient-to-l lg:to-25%" />
          </div>
          <div className="flex flex-col justify-between gap-6 p-5 sm:p-8 lg:p-10">
            <div aria-live="polite" className="grid">
              {journey.map((x, k) => (
                <div key={x.step} inert={k !== i} className={`col-start-1 row-start-1 transition-opacity ${reduced ? "duration-0" : "duration-500"} ${k === i ? "opacity-100" : "opacity-0"}`}>
                  <h3 className="text-balance font-display text-[clamp(2.1rem,3.2vw,3.2rem)] leading-[0.94] tracking-wide">{x.title}</h3>
                  <p className="mt-4 text-base leading-relaxed text-paper/90">{x.text}</p>
                  <p className="mt-5 border-l-2 border-[#d9b46a] pl-4 font-serif text-[clamp(1.35rem,1.7vw,1.65rem)] italic leading-snug text-[#d9b46a]">{x.lesson}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" aria-label="Previous step" disabled={i === 0} onClick={() => setI(i - 1)} className={arrow}>
                <ArrowLeft className="size-5" aria-hidden />
              </button>
              <button type="button" aria-label="Next step" disabled={i === journey.length - 1} onClick={() => setI(i + 1)} className={arrow}>
                <ArrowRight className="size-5" aria-hidden />
              </button>
            </div>
          </div>
        </div>
        <div role="group" aria-label="Steps" className="rail mt-4 flex gap-3 overflow-x-auto p-1 lg:grid lg:grid-cols-5 lg:overflow-visible">
          {journey.map((x, k) => (
            <button key={x.step} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`group flex w-[13rem] shrink-0 items-center gap-3 rounded-xl p-2 text-left transition-colors lg:w-auto ${k === i ? "bg-crimson text-white" : "bg-ink-2 text-bone ring-1 ring-inset ring-veil/10 hover:bg-ink-3"}`}>
              <span className="relative size-14 shrink-0 overflow-hidden rounded-lg">
                <Image src={x.img} alt={photoAlt(x.img)} fill sizes="80px" style={{ objectPosition: x.pos }} className="object-cover" />
              </span>
              <span className="text-base font-semibold leading-tight">{x.step}</span>
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/* 3. Why Marathi: him recording a lesson, and the reason he started. */
export function ABWhy() {
  const { rise } = useRise();
  return (
    <section aria-label="Why I teach in Marathi" className="pt-16 lg:pt-24">
      <SectionHeading kicker="Why I teach" title="Nobody Had Taught Them Cash Flow" />
      <div className="gutter grid gap-7 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-14">
        <motion.div {...rise(0, 40)} className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-white/10 lg:aspect-[16/11]">
          <Image src="/images/course-s4.webp" alt="Sagar Babar at his desk, ready to record a lesson" fill sizes="(max-width: 1024px) 122vw, 95vw" quality={90} className="object-cover object-[64%_50%]" />
        </motion.div>
        <motion.div {...rise(0.1)}>
          <p className="font-serif text-[clamp(1.6rem,2.4vw,2.3rem)] italic leading-tight text-bone">Every time I went home, I met owners who had learned their trade well.</p>
          <p className="mt-5 text-base leading-relaxed text-mist">They ran shops, farms, agencies and home kitchens. Nobody had taught them pricing, hiring or cash flow.</p>
          <p className="mt-4 text-base leading-relaxed text-mist">The good business lessons were in English, for big-city startups. The Marathi ones were mostly motivation. So I started teaching in Marathi. The first lessons were on YouTube and Instagram. The courses and the mentorship came later, when people asked for something they could follow from start to finish.</p>
          <Link href="/videos" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-6 text-base font-bold text-white transition hover:bg-blaze-deep">
            <Play className="size-4 fill-current" aria-hidden /> Watch a free lesson
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
