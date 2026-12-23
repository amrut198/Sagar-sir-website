"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { DragRail } from "@/components/home/sections/Rail";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useRise } from "@/components/mentorship/MT";
import { founders, stages, viFaqs, weeks } from "./data";
import { Screen } from "./Player";

/* 4. Founder stories: wide podcast covers, one guest per slide. */
export function VIFounders() {
  return (
    <section aria-label="Founder stories" className="pt-16 lg:pt-24">
      <SectionHeading kicker="Conversations That Matter" title="Founder Stories" aside={<p className="max-w-md text-base leading-relaxed text-mist">These are long conversations in Marathi from the podcast, with people who have built something of their own. Keep one for a longer break or a drive.</p>} />
      <DragRail label="Founder stories" slideClassName="w-[86vw] sm:w-[70vw] lg:w-[56vw]">
        {founders.map((f) => (
          <article key={f.name}>
            <Screen slot={`founder-${f.video.id}`} video={f.video} sizes="(max-width: 640px) 86vw, (max-width: 1024px) 70vw, 56vw" />
            <h3 className="mt-4 font-display text-[clamp(2.2rem,4.6vw,4.6rem)] leading-[0.9] tracking-wide text-bone">{f.name}</h3>
            <p className="mt-2 text-base leading-relaxed text-mist lg:text-lg">{f.line}</p>
          </article>
        ))}
      </DragRail>
    </section>
  );
}

/* 5. Watch order: four stages as large lines, two videos in order for the chosen one. */
export function VIStages() {
  const { rise } = useRise();
  const [i, setI] = useState(0);
  const stage = stages[i];
  return (
    <section aria-label="What to watch first" className="pt-16 lg:pt-24">
      <SectionHeading kicker="Your sales in a year" title="What to Watch First" />
      <div className="gutter grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <div role="group" aria-label="Your sales in a year" className="flex flex-col">
          {stages.map((s, k) => (
            <button
              key={s.name}
              type="button"
              aria-pressed={k === i}
              onClick={() => setI(k)}
              className={`flex-1 border-t border-veil/15 py-3 text-left font-display text-[clamp(2.1rem,4vw,4.2rem)] leading-[0.95] tracking-wide transition-colors last:border-b ${k === i ? "text-crimson-2" : "text-bone/60 hover:text-bone"}`}
            >
              {s.name}
            </button>
          ))}
        </div>
        <motion.div {...rise(0, 40)}>
          <p aria-live="polite" className="max-w-2xl font-serif text-[clamp(1.5rem,2.2vw,2.1rem)] italic leading-snug text-bone lg:min-h-[2.8em]">{stage.tip}</p>
          <ol className="mt-5 grid gap-5 sm:grid-cols-2">
            {stage.videos.map((x, k) => (
              <li key={k}>
                <Screen slot={`stage-${k}`} video={x} small sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 29vw" />
                <p className="mt-3 flex gap-3 text-lg font-semibold leading-snug text-bone">
                  <span className="font-display text-3xl font-normal leading-none text-crimson-2">{k + 1}</span> {x.title}
                </p>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}

/* 6. Four weeks: Sagar on the left of one wide photo, the plan down the right. */
export function VIWeeks() {
  const { rise } = useRise();
  return (
    <section aria-labelledby="vi-weeks-title" className="pt-16 lg:pt-24">
      <div className="relative isolate overflow-hidden bg-[#07070a] text-paper">
        <div className="relative h-[19rem] sm:h-[28rem] lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
          <Image src="/images/sagar-lounge.webp" alt="Sagar Babar sitting by a window above the city" fill sizes="(max-width: 1024px) 130vw, 100vw" quality={90} className="object-cover object-[22%_30%] lg:object-[0%_30%]" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] to-transparent to-50% lg:bg-gradient-to-l lg:via-[#07070a]/85 lg:via-50% lg:to-75%" />
        </div>
        <div className="gutter relative -mt-14 pb-10 lg:mt-0 lg:grid lg:min-h-[46rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:py-16">
          <div className="lg:col-start-2">
            <motion.div {...rise()}>
              <p className="font-serif text-2xl italic text-[#d9b46a] lg:text-3xl">About an hour a week</p>
              <h2 id="vi-weeks-title" className="mt-1 font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide">
                Your Next Four Weeks
              </h2>
            </motion.div>
            <ol className="mt-6 lg:mt-8">
              {weeks.map((w, k) => (
                <motion.li key={w.topic} {...rise(k * 0.08)} className="grid gap-4 border-t border-white/20 py-5 sm:grid-cols-[minmax(0,1fr)_16rem] sm:items-center sm:gap-8">
                  <div>
                    <h3 className="font-display text-[clamp(2rem,3vw,3rem)] leading-none tracking-wide">
                      <span className="text-[#d9b46a]">Week {k + 1}</span> {w.topic}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-paper/90">{w.act}</p>
                  </div>
                  <Screen slot={`week-${k}`} video={w.video} small sizes="(max-width: 640px) 100vw, 256px" />
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

/* The site's standard FAQ. */
export function VIFaq() {
  return (
    <section aria-label="Questions about the videos" className="pt-16 lg:pt-24">
      <Faq items={viFaqs} kicker="Before you press play" title="Questions About the Videos" intro="What is free, what the course adds, and how to ask for a topic." />
    </section>
  );
}
