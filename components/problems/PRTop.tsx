"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { crimson, ember, gold, rose, silver, type Palette } from "@/components/home/sections/data";
import { DragRail } from "@/components/home/sections/Rail";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { causeOf, complaints } from "@/lib/problems/causes";
import { whys } from "./data";
import { useFlow } from "./Flow";

const shades: Palette[] = [crimson, gold, silver, ember, rose];
const shadeOf = (i: number) => shades[i % shades.length];
const photos = [
  { src: "course-s4", pos: "66% 0%" },
  { src: "course-business-1", pos: "50% 20%" },
  { src: "course-canvas", pos: "50% 20%" },
  { src: "course-sales-marketing", pos: "50% 20%" },
  { src: "course-linkedin", pos: "50% 15%" },
];

/* 1. Hero, as on the courses page: the question, three facts and two buttons on the left; one tall evening poster of him on the right. The nine complaints are the home page's Trusted Excellence cards, and each one starts the questions. */
export function PRHero() {
  const { t } = useLanguage();
  const { choose } = useFlow();
  const reduced = useReducedMotionPref();
  const up = (delay: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });
  return (
    <section aria-labelledby="pr-title" className="relative overflow-hidden pt-28 lg:pt-32">
      <div aria-hidden className="absolute inset-0 hidden bg-[radial-gradient(45%_55%_at_82%_25%,rgba(229,19,43,0.16),transparent_70%)] lg:block" />
      <div className="gutter relative grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
        <div>
          <motion.h1 id="pr-title" {...up(0)} className="flex items-center gap-3 text-sm font-semibold text-crimson-2"><span aria-hidden className="h-px w-8 bg-crimson-2" /> {t("Small business problems and solutions")}</motion.h1>
          <motion.p {...up(0.08)} className="hero-line mt-4 font-display text-[clamp(3.4rem,7.4vw,7.2rem)] uppercase leading-[0.86] tracking-wide text-bone">{t("What did you say")} <span className="block font-serif text-[0.9em] normal-case italic leading-[1] tracking-normal text-crimson-2">{t("at home last night?")}</span></motion.p>
          <motion.p {...up(0.16)} className="mt-6 max-w-xl text-base leading-relaxed text-mist">{t("“Sales are down.” “There is no cash.” That is the complaint, and not yet the cause. Choose your sentence, answer up to three short questions, and see what to do in the next 14 days.")}</motion.p>
          <motion.dl {...up(0.24)} className="mt-7 grid max-w-xl grid-cols-3 divide-x divide-veil/10 overflow-hidden rounded-xl bg-ink-2 ring-1 ring-veil/10">
            {[["9", "complaints"], ["3", "questions at most"], ["14", "days to act"]].map(([n, l]) => <div key={l} className="flex flex-col-reverse justify-end px-4 py-4 sm:px-6"><dt className="mt-1 text-sm leading-snug text-mist">{t(l)}</dt><dd className="font-display text-4xl leading-none tracking-wide text-bone sm:text-5xl">{n}</dd></div>)}
          </motion.dl>
          <motion.div {...up(0.32)} className="mt-7 flex flex-wrap gap-3">
            <a href="#find" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold text-white transition hover:bg-blaze-deep">{t("Find my cause")} <ArrowDown className="size-4" aria-hidden /></a>
            <a href="#all" className="inline-flex min-h-12 items-center rounded-full border border-veil/25 px-7 text-sm font-bold text-bone transition hover:border-bone">{t("See all problems")}</a>
          </motion.div>
        </div>
        <motion.div {...up(0.2)} className="relative mx-auto aspect-[4/5] w-full max-w-[27rem] overflow-hidden rounded-2xl ring-1 ring-white/10 max-lg:aspect-[4/3] max-lg:max-w-none">
          <Image src="/images/course-s4.webp" alt="Sagar Babar at his desk in the evening" fill priority sizes="(max-width: 1024px) 92vw, 27rem" quality={90} className="object-cover object-[67%_0%]" />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent via-45% to-transparent" />
          <p className="absolute inset-x-0 bottom-0 p-5 font-serif text-[1.5rem] italic leading-snug text-paper sm:p-7 sm:text-[1.7rem]">{t("Ask “why” until you reach something you can change.")}</p>
        </motion.div>
      </div>
      <div className="relative mt-12 lg:mt-14">
        <h2 className="gutter mb-4 text-lg font-semibold text-bone">{t("Which one sounds like you?")}</h2>
        <DragRail label="Nine complaints" slideClassName="w-[70vw] sm:w-[19rem]">
          {complaints.map((c, i) => {
            const shade = shadeOf(i);
            return (
              <a key={c.id} href="#find" onClick={() => choose(i)} draggable={false} className="group relative flex h-52 flex-col justify-between overflow-hidden rounded-xl p-5 text-paper ring-1 ring-white/10 transition hover:ring-white/40">
                <PosterBackdrop palette={shade} />
                <span aria-hidden className="absolute -right-2 -top-5 font-display text-[8rem] leading-none text-white/[0.07]">{i + 1}</span>
                <span className="relative text-sm font-semibold" style={{ color: shade.accent }}>{t(c.area)}</span>
                <span className="relative">
                  <span className="block font-display text-[1.75rem] leading-[0.98] tracking-wide">{t(c.say)}</span>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold">{t("This is mine")} <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" /></span>
                </span>
              </a>
            );
          })}
        </DragRail>
      </div>
    </section>
  );
}

/** Takes the focus when it appears after a click, so keyboard and screen reader users land on the new question. */
function StepHeading({ focus, className, children }: { focus: boolean; className: string; children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (focus) ref.current?.focus({ preventScroll: true });
  }, [focus]);
  return <h3 ref={ref} tabIndex={-1} className={`font-display leading-[0.92] tracking-wide text-paper outline-none ${className}`}>{children}</h3>;
}

const button = "inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-5 text-sm font-bold text-paper transition hover:border-paper";

/* 2. The cause: the large course card of the courses page. The question and its answers are on the left, his poster with the visitor's own sentence is on the right. The result fills the same card. */
export function PRFind() {
  const { t } = useLanguage();
  const f = useFlow();
  const reduced = useReducedMotionPref();
  const [moved, setMoved] = useState(false);
  const step = `${f.complaint}-${f.path.join("")}`;
  const go = (act: () => void) => () => {
    setMoved(true);
    act();
  };
  const cause = f.cause && causeOf(f.cause);
  const photo = photos[((f.complaint ?? 1) + 1) % photos.length];
  const said = f.complaint === null ? null : complaints[f.complaint].say;

  return (
    <section id="find" aria-label={t("Find the cause")} className="scroll-mt-16 pt-20 lg:pt-28">
      <SectionHeading kicker="Up to three questions" title="Find What Is Underneath" />
      <div className="gutter">
        <div className="grid overflow-hidden rounded-2xl bg-[#0b0a0d] ring-1 ring-white/10 lg:min-h-[35rem] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="flex flex-col p-6 sm:p-9 lg:p-11">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={step} initial={{ opacity: 0, x: reduced ? 0 : 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.28, ease: EASE }} className="flex-1">
                {said === null && (
                  <>
                    <StepHeading focus={moved} className="text-[clamp(2.2rem,4vw,3.6rem)]">{t("Which sentence is yours?")}</StepHeading>
                    <ul className="mt-5">{complaints.map((c, i) => <li key={c.id}><button type="button" onClick={go(() => f.choose(i))} className="group flex min-h-12 w-full items-center gap-4 border-b border-white/15 py-2 text-left text-base font-semibold leading-snug text-paper hover:text-[#ff3d5a]"><span aria-hidden className="w-7 shrink-0 font-display text-xl text-[#ff3d5a]">{String(i + 1).padStart(2, "0")}</span>{t(c.say)}</button></li>)}</ul>
                  </>
                )}
                {f.question && (
                  <>
                    <p className="flex items-baseline gap-2 text-sm text-haze"><span className="font-display text-3xl leading-none text-[#ff3d5a]">{String(f.path.length + 1).padStart(2, "0")}</span> {t("of up to 3 questions")}</p>
                    <StepHeading focus={moved} className="mt-4 text-[clamp(2.3rem,4.4vw,4.2rem)]">{t(f.question.ask)}</StepHeading>
                    <div className="mt-8 grid gap-3">
                      {f.question.answers.map((a, i) => <button key={a.label} type="button" onClick={go(() => f.answer(i))} className="group flex min-h-16 items-center justify-between gap-5 rounded-xl bg-white/[0.07] px-5 py-3 text-left text-lg font-semibold leading-snug text-paper ring-1 ring-white/15 transition-colors hover:bg-crimson hover:ring-crimson">{t(a.label)}<ArrowRight aria-hidden className="size-5 shrink-0 text-[#ff3d5a] group-hover:text-white" /></button>)}
                    </div>
                  </>
                )}
                {cause && (
                  <>
                    <p className="text-sm font-semibold text-[#ff3d5a]">{t("The most likely cause")}</p>
                    <StepHeading focus={moved} className="mt-2 text-[clamp(2.3rem,4.2vw,4rem)]">{t(cause.title)}</StepHeading>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-paper/85">{t(cause.why)}</p>
                    <ol className="mt-6 grid gap-6 border-t border-white/15 pt-5 sm:grid-cols-2">{cause.steps.map((s, i) => <li key={s} className="text-base leading-relaxed text-haze"><strong className="block font-semibold text-paper">{t("Step {n}").replace("{n}", String(i + 1))}</strong>{t(s)}</li>)}</ol>
                    <p className="mt-5 text-base leading-relaxed text-haze"><strong className="font-semibold text-paper">{t("Watch one number:")}</strong> {t(cause.number)}.</p>
                    <p className="mt-5 flex flex-wrap gap-2">{cause.links.map((l) => <Link key={l.href} href={l.href} className="inline-flex min-h-10 items-center rounded-full border border-white/25 px-4 text-sm font-semibold text-paper hover:border-paper">{t(l.label)}</Link>)}</p>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
            {said !== null && (
              <div className="mt-8 flex flex-wrap gap-2">
                {cause && <a href="#plan" className="inline-flex min-h-11 items-center rounded-full bg-crimson px-6 text-sm font-bold text-white transition hover:bg-blaze-deep">{t("Show my 14-day plan")}</a>}
                <button type="button" onClick={go(f.back)} className={button}><ArrowLeft className="size-4" aria-hidden /> {t("Back")}</button>
                {f.path.length > 0 && <button type="button" onClick={go(f.restart)} className={button}>{t("Choose another sentence")}</button>}
              </div>
            )}
          </div>
          <div className="relative min-h-[14rem] overflow-hidden max-lg:order-first sm:min-h-[19rem]">
            <AnimatePresence initial={false}>
              <motion.div key={photo.src} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.5 }}><Image src={`/images/${photo.src}.webp`} alt={photoAlt(`/images/${photo.src}.webp`)} fill sizes="(max-width: 1024px) 92vw, 40vw" quality={90} className="object-cover" style={{ objectPosition: photo.pos }} /></motion.div>
            </AnimatePresence>
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent via-55% to-transparent" />
            {said !== null && <p className="absolute inset-x-0 bottom-0 px-6 py-4 font-serif text-[1.35rem] italic leading-[1.15] text-paper sm:p-8 sm:text-[1.6rem] lg:text-[2.1rem]">“{t(said)}”</p>}
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-mist">{t("This is a first guess from a few answers, and nothing is saved. You know your business better, so test it for two weeks.")}</p>
      </div>
    </section>
  );
}

const whyShades = [silver, gold, ember, crimson];

/* 3. The whys: the home page's How I Help. Four posters beside giant outlined numbers, and the last one is the answer that the owner can act on. Two note panels stand under them, as in "The Order Matters" on the courses page. */
export function PRWhy() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  return (
    <section aria-label={t("Keep asking why")} className="overflow-hidden pt-20 lg:pt-28">
      <SectionHeading kicker="A sweet shop in Ahilyanagar" title="Keep Asking Why" aside={<p className="max-w-xl text-base leading-relaxed text-mist">{t("This made-up shop says that sales have dropped. The owner does not stop at the first answer.")}</p>} />
      <ol className="gutter grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
        {whys.map((w, i) => {
          const shade = whyShades[i];
          return (
            <motion.li key={w.why} initial={{ opacity: 0, y: reduced ? 0 : 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-8% 0px" }} transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }} className="relative pl-12 lg:pl-14">
              <span aria-hidden className="text-outline absolute -left-1 bottom-2 font-display text-[13rem] leading-[0.75] lg:text-[15rem]" style={{ WebkitTextStrokeColor: "color-mix(in oklab, var(--bone) 38%, transparent)" }}>{i + 1}</span>
              <div className="relative flex min-h-[17rem] flex-col justify-between overflow-hidden rounded-xl p-5 text-paper ring-1 ring-white/10 lg:min-h-[23rem] lg:p-6">
                <PosterBackdrop palette={shade} />
                <p className="relative text-base font-semibold leading-snug" style={{ color: shade.accent }}>{t(w.why)}</p>
                <p className="relative pt-10 font-display text-[clamp(1.9rem,2.3vw,2.3rem)] leading-[0.98] tracking-wide">{t(w.because)}</p>
              </div>
            </motion.li>
          );
        })}
      </ol>
      <div className="gutter mt-8 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl bg-crimson-2/[0.08] p-6 ring-1 ring-crimson-2/30 sm:p-8">
          <h3 className="font-serif text-[1.8rem] italic leading-tight text-bone">{t("See what happened to the problem.")}</h3>
          <p className="mt-3 text-base leading-relaxed text-mist">{t("It began as “sales have dropped”, and nobody can act on that. It ended as “we do not take orders on WhatsApp”. The owner can begin that this week, with one phone and a list of ten items.")}</p>
        </div>
        <div className="rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 sm:p-8">
          <h3 className="font-serif text-[1.8rem] italic leading-tight text-bone">{t("Know where to stop.")}</h3>
          <p className="mt-3 text-base leading-relaxed text-mist">{t("Stop when the answer is about your own shop. The economy, the government and “customers these days” may all be true. But you cannot change them by Monday.")}</p>
        </div>
      </div>
    </section>
  );
}
