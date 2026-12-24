"use client";

import { photoAlt } from "@/lib/photo-alt";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { crimson } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { DragRail } from "@/components/home/sections/Rail";
import { EASE, SectionHeading } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useRise } from "@/components/mentorship/MT";
import { PlayerProvider, Screen } from "@/components/videos/Player";
import { comments, facts, meFaqs, promises, questions, shows, stories } from "./data";
import { CopyButton } from "./METop";

const factSheet = facts.map((f) => `${f.word.toUpperCase()} (${f.note})\n${f.items.map((x) => `- ${x.k}: ${x.v}`).join("\n")}`).join("\n\n");

/* 4. Fact check: three bands, each named by what a journalist should do with it. */
export function MEFacts() {
  const { rise } = useRise();
  return (
    <section aria-label="Fact sheet" className="pt-16 lg:pt-24">
      <SectionHeading kicker="Fact sheet" title="Can I Print That?" aside={<CopyButton text={factSheet} label="Copy the fact sheet" className="border border-veil/30 text-bone hover:border-bone" />} />
      <div className="gutter grid gap-3 lg:gap-4">
        {facts.map((f) => (
          <motion.div key={f.word} {...rise(0, 40)} className="relative isolate rounded-2xl text-paper ring-1 ring-white/10 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
            <div className="absolute inset-0 -z-10 overflow-hidden rounded-2xl">
              <PosterBackdrop palette={f.palette} />
            </div>
            <div className="p-5 pb-0 sm:p-8 sm:pb-0 lg:sticky lg:top-24 lg:self-start lg:p-10">
              <h3 className="font-display text-[clamp(3.4rem,6.4vw,6.4rem)] leading-[0.84] tracking-wide">{f.word}</h3>
              <p className="mt-3 max-w-xs font-serif text-2xl italic leading-tight" style={{ color: f.palette.accent }}>
                {f.note}
              </p>
            </div>
            <dl className="p-5 sm:p-8 lg:p-10">
              {f.items.map((x) => (
                <div key={x.k} className="border-t border-white/20 py-4 first:border-t-0 first:pt-0 sm:grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-6">
                  <dt className="text-lg font-semibold leading-snug">{x.k}</dt>
                  <dd className="mt-1 text-base leading-relaxed text-paper/90 sm:mt-0">{x.v}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* 5. Guest appearances, all playable here. */
export function MEShows() {
  const { rise } = useRise();
  return (
    <section aria-label="Interviews and talks" className="pt-16 lg:pt-24">
      <SectionHeading kicker="As a guest" title="On Other People’s Shows" aside={<p className="max-w-md text-base leading-relaxed text-mist">These are full interviews and one talk. Watch a few minutes to hear how he answers, and which questions he has already been asked many times.</p>} />
      <PlayerProvider>
        <div className="gutter grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-5">
          {shows.map((s, k) => (
            <motion.article key={s.show} {...rise(k ? ((k - 1) % 4) * 0.07 : 0, 40)} className={k ? "" : "sm:col-span-2 lg:col-span-4 lg:grid lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-end lg:gap-8"}>
              <Screen slot={`show-${k}`} video={s.video} small={k > 0} sizes={k ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" : "(max-width: 1024px) 100vw, 64vw"} />
              <div className={k ? "mt-3" : "mt-4 lg:mt-0 lg:pb-2"}>
                <p className="text-base font-semibold text-crimson-2">{s.when}</p>
                <h3 className={`mt-1 font-display leading-[0.92] tracking-wide text-bone ${k ? "text-[clamp(1.9rem,2.3vw,2.3rem)]" : "text-[clamp(2.6rem,4.6vw,4.6rem)]"}`}>{s.show}</h3>
                <p className={`mt-2 leading-relaxed text-mist ${k ? "text-base" : "text-base lg:text-lg"}`}>{s.line}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </PlayerProvider>
    </section>
  );
}

/* 6. Story ideas as magazine covers. */
export function MEStories() {
  return (
    <section aria-label="Story ideas" className="pt-16 lg:pt-24">
      <SectionHeading kicker="Story ideas" title="Six Covers, Not Written Yet" aside={<p className="max-w-md text-base leading-relaxed text-mist">Each one draws on his own record. Take one and make it yours.</p>} />
      <DragRail label="Story ideas" slideClassName="w-[80vw] sm:w-[24rem] lg:w-[25rem]">
        {stories.map((s) => (
          <article key={s.title} className="relative isolate flex h-[34rem] flex-col justify-end overflow-hidden rounded-2xl text-paper ring-1 ring-white/10 lg:h-[36rem]">
            <PosterBackdrop palette={s.palette} />
            <div className="absolute inset-x-0 top-0 h-[60%] [mask-image:linear-gradient(to_bottom,black_55%,transparent)]">
              <Image src={s.img} alt={photoAlt(s.img)} fill sizes="(max-width: 640px) 115vw, 50rem" quality={90} draggable={false} style={{ objectPosition: s.pos }} className="object-cover" />
            </div>
            <div className="relative p-5 sm:p-6">
              <p className="inline-block rounded-full px-3 py-1 text-sm font-bold text-[#0b0a0d]" style={{ background: s.palette.accent }}>
                {s.tag}
              </p>
              <h3 className="mt-3 text-balance font-display text-[clamp(2.5rem,3.3vw,3.3rem)] leading-[0.88] tracking-wide">{s.title}</h3>
              <p className="mt-3 min-h-[4.9rem] text-base leading-relaxed text-paper/90">{s.text}</p>
            </div>
          </article>
        ))}
      </DragRail>
    </section>
  );
}

/* 7. Questions: a pile of cards, one drawn at a time, beside the subjects he can comment on. */
export function MEQuestions() {
  const { reduced, rise } = useRise();
  const [i, setI] = useState(0);
  const card = questions[i % questions.length];
  return (
    <section aria-label="Interview questions" className="pt-16 lg:pt-24">
      <SectionHeading kicker="For your interview" title="Ask Him This" />
      <motion.div {...rise(0, 40)} className="gutter grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-20">
        <div>
          <div className="relative mr-3 lg:mr-6">
            {[2, 1].map((n) => (
              <div key={n} aria-hidden className="absolute inset-0 rounded-2xl bg-ink-3 ring-1 ring-veil/15" style={{ transform: `rotate(${n * 2}deg) translate(${n * 4}px, ${n * 3}px)` }} />
            ))}
            <div className="relative h-[23rem] sm:h-[24rem] lg:h-[27rem]" aria-live="polite">
              <AnimatePresence initial={false}>
                <motion.div
                  key={i}
                  className="absolute inset-0 isolate flex flex-col justify-between overflow-hidden rounded-2xl p-6 text-paper ring-1 ring-white/10 sm:p-9 lg:p-12"
                  style={{ zIndex: questions.length * 100 - i }}
                  initial={{ opacity: reduced ? 0 : 1, scale: reduced ? 1 : 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduced ? { opacity: 0 } : { x: "-115%", rotate: -14, opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.6, ease: EASE }}
                >
                  <PosterBackdrop palette={crimson} />
                  <p className="relative text-base font-semibold text-[#d9b46a] lg:text-lg">{card.on}</p>
                  <p className="relative text-balance font-serif text-[clamp(1.8rem,3.5vw,3.5rem)] leading-[1.08]">{card.q}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <button type="button" onClick={() => setI((n) => n + 1)} className="mt-9 inline-flex min-h-14 items-center gap-3 rounded-full bg-crimson px-7 text-base font-bold text-white transition hover:bg-blaze-deep">
            Next question <ArrowRight className="size-5" aria-hidden />
          </button>
        </div>
        <div>
          <p className="mb-7 text-base leading-[1.7] text-mist">Questions like these tend to get clear answers that a business audience can use. General ones, such as “what is your success mantra”, usually do not. Add your own, and send them to us a day or two before so that he can think about them.</p>
          <h3 className="font-serif text-[clamp(1.6rem,2.4vw,2.3rem)] italic leading-tight text-crimson-2">He can comment on</h3>
          <ul className="mt-4">
            {comments.map((c) => (
              <li key={c} className="border-t border-veil/15 py-3.5 text-lg font-semibold leading-snug text-bone">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}

/* 8. How the team works with press: one promise large, four details under it. */
export function MEPromise() {
  const { rise } = useRise();
  return (
    <section aria-labelledby="me-promise" className="pt-16 lg:pt-24">
      <div className="gutter">
        <motion.h2 {...rise()} id="me-promise" className="max-w-[18ch] font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide text-bone">
          We will never ask to approve your article.
        </motion.h2>
        <p className="mt-5 max-w-3xl text-base leading-[1.75] text-mist lg:text-lg">We may ask to check the facts and figures about his companies or courses, only so that a wrong number does not get printed. Everything else is yours to write as you see it. If you want to speak to people who have learned from him, tell us. We do not share anybody’s contact details without their permission.</p>
        <ul className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {promises.map((p, k) => (
            <motion.li key={p.head} {...rise(k * 0.07)} className="border-t-2 border-crimson-2 pb-7 pt-4">
              <h3 className="text-lg font-semibold leading-snug text-bone">{p.head}</h3>
              <p className="mt-2 text-base leading-relaxed text-mist">{p.text}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* The site's standard FAQ. */
export function MEFaq() {
  return (
    <section aria-label="Questions from the media" className="pt-12 lg:pt-20">
      <Faq items={meFaqs} kicker="Before you write" title="Questions From the Media" intro="Enquiries, spelling, photos and fact checks." />
    </section>
  );
}
