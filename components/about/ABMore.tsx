"use client";

import { photoAlt } from "@/lib/photo-alt";
import { useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, X } from "lucide-react";
import { EASE, SectionHeading } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useRise } from "@/components/mentorship/MT";
import { abFaqs, expect, roles, wall, ways } from "./data";

/* 4. People and places: his roles beside a wall of named photos. */
export function ABPeople() {
  const { rise } = useRise();
  return (
    <section aria-label="People and places" className="pt-16 lg:pt-24">
      <SectionHeading
        kicker="People and places"
        title="The Rooms I Work In"
        aside={
          <Link href="/gallery" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-veil/30 px-6 text-base font-bold text-bone transition hover:border-bone">
            See all photos <ArrowRight className="size-4" aria-hidden />
          </Link>
        }
      />
      <div className="gutter grid gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,9fr)] lg:gap-10">
        <motion.div {...rise()} className="lg:sticky lg:top-24 lg:self-start">
          <dl>
            {roles.map((r) => (
              <div key={r.org} className="border-t border-veil/15 py-4">
                <dt className="text-lg font-semibold leading-snug text-bone">{r.org}</dt>
                <dd className="mt-1 text-base leading-snug text-mist">{r.role}</dd>
              </div>
            ))}
          </dl>
          <Link href="/speaking" className="mt-3 inline-flex min-h-12 items-center gap-2 text-base font-bold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">
            Invite me to speak <ArrowRight className="size-4" aria-hidden />
          </Link>
        </motion.div>
        <ul className="grid auto-rows-[15rem] grid-cols-2 gap-3 sm:auto-rows-[19rem] lg:auto-rows-[17rem] lg:grid-cols-6 lg:gap-4">
          {wall.map((w, k) => (
            <motion.li key={w.name} {...rise((k % 3) * 0.07, 36)} className={`group relative overflow-hidden rounded-2xl text-paper ring-1 ring-white/10 ${w.span}`}>
              <Image src={w.img} alt={photoAlt(w.img)} fill sizes="(max-width: 1024px) 96vw, 60vw" quality={90} style={{ objectPosition: w.pos }} className="object-cover transition-transform duration-1000 group-hover:scale-[1.04]" />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />
              <p className="absolute inset-x-0 bottom-0 p-4 lg:p-5">
                <span className="block text-lg font-semibold leading-tight">{w.name}</span>
                <span className="mt-0.5 block text-sm text-paper/85">{w.note}</span>
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 5. What to expect: one portrait panel, switched between what he offers and what he never sells. */
export function ABExpect() {
  const { reduced, rise } = useRise();
  const [side, setSide] = useState<"yes" | "no">("yes");
  const Icon = side === "yes" ? Check : X;
  return (
    <section aria-label="What to expect from me" className="pt-16 lg:pt-24">
      <SectionHeading kicker="Before you learn with me" title="What You Can Expect" />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0b1119] text-paper ring-1 ring-white/10 lg:min-h-[35rem]">
          <div className="relative h-[20rem] sm:h-[27rem] lg:absolute lg:inset-y-0 lg:left-0 lg:-z-10 lg:h-auto lg:w-[60%]">
            <Image src="/images/course-business-1.webp" alt="Portrait of Sagar Babar by a window" fill sizes="(max-width: 1024px) 96vw, 60vw" quality={90} className="object-cover object-[40%_30%]" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0b1119] to-transparent to-35% lg:bg-gradient-to-l lg:to-55%" />
          </div>
          <div className="relative p-5 sm:p-8 lg:ml-auto lg:w-[52%] lg:p-12">
            <div role="group" aria-label="Show" className="inline-flex rounded-full bg-white/10 p-1">
              {(["yes", "no"] as const).map((s) => (
                <button key={s} type="button" aria-pressed={side === s} onClick={() => setSide(s)} className={`min-h-11 whitespace-nowrap rounded-full px-6 text-base font-bold transition-colors ${side === s ? "bg-crimson text-white" : "text-paper/85 hover:text-white"}`}>
                  {s === "yes" ? "I always" : "I never"}
                </button>
              ))}
            </div>
            <div aria-live="polite" className="mt-6 min-h-[25rem] sm:min-h-[20rem] lg:min-h-[23rem]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.ul key={side} initial={{ opacity: 0, y: reduced ? 0 : 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.35, ease: EASE }}>
                  {expect[side].map((e) => (
                    <li key={e.head} className="flex gap-4 border-t border-white/15 py-5 first:border-t-0">
                      <span className={`mt-0.5 grid size-9 shrink-0 place-items-center rounded-full ${side === "yes" ? "bg-[#d9b46a] text-[#0b0a0d]" : "bg-crimson text-white"}`}>
                        <Icon className="size-5" strokeWidth={3} aria-hidden />
                      </span>
                      <span>
                        <span className="block font-display text-[clamp(1.8rem,2.4vw,2.4rem)] leading-none tracking-wide">{e.head}</span>
                        <span className="mt-2 block text-base leading-relaxed text-paper/90 [overflow-wrap:anywhere]">{e.text}</span>
                      </span>
                    </li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* 6. Three ways to learn, as photo cards. */
export function ABWays() {
  const { rise } = useRise();
  return (
    <section aria-label="Learn with me" className="pt-16 lg:pt-24">
      <SectionHeading kicker="Three ways" title="Learn With Me" />
      <ul className="gutter grid gap-4 lg:grid-cols-3">
        {ways.map((w, k) => (
          <motion.li key={w.name} {...rise(k * 0.08, 40)}>
            <Link href={w.href} className="group relative flex h-[27rem] flex-col justify-end overflow-hidden rounded-2xl p-5 text-paper ring-1 ring-white/10 sm:p-6 lg:h-[31rem]">
              <Image src={w.img} alt={photoAlt(w.img)} fill sizes="(max-width: 1024px) 96vw, 45vw" quality={90} style={{ objectPosition: w.pos }} className="object-cover transition-transform duration-1000 group-hover:scale-[1.04]" />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black via-black/55 via-40% to-transparent to-75%" />
              <span className="relative font-display text-[clamp(2.4rem,3.3vw,3.3rem)] leading-[0.92] tracking-wide">{w.name}</span>
              <span className="relative mt-2 min-h-[3.2rem] text-base leading-relaxed text-paper/90">{w.line}</span>
              <span className="relative mt-4 inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-paper px-6 text-base font-bold text-[#0b0a0d] transition group-hover:bg-crimson group-hover:text-white">
                {w.cta} <ArrowRight className="size-4" aria-hidden />
              </span>
            </Link>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

/* The site's standard FAQ. */
export function ABFaq() {
  return (
    <section aria-label="Fair questions" className="pt-16 lg:pt-24">
      <Faq items={abFaqs} kicker="Ask me anything" title="Fair Questions" intro="What owners ask me before they decide to learn with me." />
    </section>
  );
}
