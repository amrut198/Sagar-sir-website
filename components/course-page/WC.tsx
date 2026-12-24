"use client";

import Breadcrumb from "@/components/shared/Breadcrumb";
import { useRef, useState } from "react";
import Link from "@/components/shared/SiteLink";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Mail, RotateCcw, User, UserCheck, Users } from "lucide-react";
import { courses, crimson } from "@/components/home/sections/data";
import { CourseArt, PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { EASE, RevealText, SectionHeading, useFinePointer, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { RailButtons } from "@/components/home/sections/Rail";
import { useLanguage } from "@/app/i18n";
import { mentorship, problems, profiles, stages, styles, wcHero, type Pick } from "./which-course";

export const course = (p: Pick) => courses.find((c) => c.id === p);
export const pickTitle = (p: Pick) => (p === "mentorship" ? mentorship.title : course(p)!.title);

export function useRise() {
  const reduced = useReducedMotionPref();
  return {
    reduced,
    rise: (delay = 0, y = 24) => ({
      initial: { opacity: 0, y: reduced ? 0 : y },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-8% 0px" },
      transition: { duration: 0.7, delay: reduced ? 0 : delay, ease: EASE },
    }),
  };
}

/* A small chip naming a course (linked) or mentorship (plain). */
export function PickChip({ p, strong = false }: { p: Pick; strong?: boolean }) {
  const { t } = useLanguage();
  const cls = `inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${strong ? "bg-crimson text-white" : "bg-crimson-2/10 text-crimson-2 ring-1 ring-crimson-2/25"}`;
  if (p === "mentorship") return <span className={cls}>{t("Mentorship")}</span>;
  const c = course(p)!;
  return (
    <Link href={c.href} className={`${cls} transition hover:brightness-110`}>
      {t(c.title)} · {c.price}
    </Link>
  );
}

/* The recommendation at the end of the finder. */
function Result({ pick, then, why, style }: { pick: Pick; then?: Pick; why: string; style: string }) {
  const { t } = useLanguage();
  const c = pick === "mentorship" ? null : course(pick)!;
  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-2xl ring-1 ring-white/15">
        <div className="absolute inset-0">{c ? <CourseArt course={c} sizes="(max-width: 1024px) 90vw, 30vw" /> : <PosterBackdrop palette={crimson} />}</div>
        <div className="relative flex min-h-56 flex-col justify-end p-5">
          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-haze">{t("Start here")}</p>
          <p className="font-display text-[2.8rem] leading-[0.9] tracking-wide text-paper">{t(pickTitle(pick))}</p>
          {c && (
            <p className="mt-1 flex items-baseline gap-2">
              <span className="text-xl font-bold text-paper">{c.price}</span>
              {c.mrp && <s className="text-sm text-haze">{c.mrp}</s>}
            </p>
          )}
        </div>
      </div>
      <p className="text-sm leading-relaxed text-bone/85">{t(why)}</p>
      {then && (
        <p className="flex flex-wrap items-center gap-2 text-sm text-mist">
          {t("Then:")} <PickChip p={then} />
        </p>
      )}
      {style === "checked" && pick !== "mentorship" && <p className="rounded-xl bg-crimson-2/[0.08] p-3 text-sm text-bone/90 ring-1 ring-crimson-2/20">{t("You want someone checking your work, so mentorship may suit you better than a recorded course.")}</p>}
      {style === "group" && <p className="rounded-xl bg-veil/[0.05] p-3 text-sm text-bone/90 ring-1 ring-veil/10">{t("Whichever you pick, the free WhatsApp Growth Community keeps other owners around you.")}</p>}
      {c ? (
        <Link href={c.href} className="sb-slide-btn inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-bold tracking-[0.1em] text-white">
          {t("SEE {course}").replace("{course}", t(c.title).toUpperCase())} <ArrowRight className="size-4" aria-hidden />
        </Link>
      ) : (
        <p className="flex items-center gap-2 text-sm text-bone">
          <Mail className="size-4 text-crimson-2" aria-hidden />
          <span>
            {t("Write to")} <span className="font-semibold">{mentorship.contact}</span> {t("to ask about mentorship.")}
          </span>
        </p>
      )}
    </div>
  );
}

/* The course finder: stage, then (only between ₹10 lakh and ₹2 crore) the biggest problem, then how you like to learn. */
function Finder() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const [stage, setStage] = useState<number | null>(null);
  const [problem, setProblem] = useState<number | null>(null);
  const [style, setStyle] = useState<string | null>(null);

  const needsProblem = stage === 2;
  const step = stage === null ? 1 : needsProblem && problem === null ? 2 : style === null ? 3 : 4;
  const total = needsProblem ? 3 : 2;
  const shown = step === 1 ? 1 : step === 2 ? 2 : total;
  const s = stage !== null ? stages[stage] : null;
  const pr = problem !== null ? problems[problem] : null;
  const pick = s?.pick ?? pr?.pick;
  const then = s?.then ?? pr?.then;
  const why = s?.pick ? s.why : (pr?.why ?? "");

  const back = () => {
    if (step === 4) setStyle(null);
    else if (step === 3 && needsProblem) setProblem(null);
    else setStage(null);
  };
  const reset = () => {
    setStage(null);
    setProblem(null);
    setStyle(null);
  };

  const option = (label: string, onClick: () => void, i: number) => (
    <motion.button
      key={label}
      type="button"
      onClick={onClick}
      className="group flex min-h-14 w-full items-center gap-3 rounded-xl bg-white/[0.04] px-4 py-3 text-left text-sm font-semibold text-paper ring-1 ring-white/10 transition hover:bg-crimson hover:ring-crimson"
      initial={{ opacity: 0, x: reduced ? 0 : 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: reduced ? 0 : i * 0.05, ease: EASE }}
    >
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white/10 text-[11px] font-bold text-haze transition group-hover:bg-white group-hover:text-crimson">{String.fromCharCode(65 + i)}</span>
      <span className="flex-1">{label}</span>
      <ArrowRight className="size-4 shrink-0 text-haze transition group-hover:translate-x-0.5 group-hover:text-white" aria-hidden />
    </motion.button>
  );

  return (
    <div id="finder" className="scroll-mt-28 rounded-3xl bg-[#0b0a0d] p-5 ring-1 ring-white/12 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)] sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-haze">{t("Course finder")}</span>
        <span className="flex items-center gap-1.5" aria-label={step === 4 ? t("Done") : t("Question {n} of {total}").replace("{n}", String(shown)).replace("{total}", String(total + 1))}>
          {Array.from({ length: total + 1 }, (_, k) => (
            <span key={k} className={`h-1.5 rounded-full transition-all duration-500 ${k < (step === 4 ? total + 1 : shown) ? "w-6 bg-crimson" : "w-3 bg-white/15"}`} />
          ))}
        </span>
      </div>

      <div className="mt-5 min-h-[22rem]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={step} initial={{ opacity: 0, y: reduced ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -8 }} transition={{ duration: 0.3, ease: EASE }}>
            {step === 1 && (
              <>
                <p className="font-display text-3xl leading-none tracking-wide text-paper">{t("Where is your business today?")}</p>
                <div className="mt-5 space-y-2">{stages.map((x, i) => option(t(x.label), () => setStage(i), i))}</div>
              </>
            )}
            {step === 2 && (
              <>
                <p className="font-display text-3xl leading-none tracking-wide text-paper">{t("What hurts most right now?")}</p>
                <p className="mt-2 text-sm text-haze">{t("Pick the line that sounds most like what you said to yourself last week.")}</p>
                <div className="rail mt-4 max-h-[22rem] space-y-2 overflow-y-auto pr-1">{problems.map((x, i) => option(`“${t(x.quote)}”`, () => setProblem(i), i))}</div>
              </>
            )}
            {step === 3 && (
              <>
                <p className="font-display text-3xl leading-none tracking-wide text-paper">{t("How do you like to learn?")}</p>
                <div className="mt-5 space-y-2">{styles.map((x, i) => option(t(x.label), () => setStyle(x.key), i))}</div>
              </>
            )}
            {step === 4 && pick && <Result pick={pick} then={then} why={why} style={style ?? ""} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {step > 1 && (
        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
          <button type="button" onClick={back} className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-haze hover:text-paper">
            <ArrowLeft className="size-4" aria-hidden /> {t("Back")}
          </button>
          <button type="button" onClick={reset} className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-haze hover:text-paper">
            <RotateCcw className="size-4" aria-hidden /> {t("Start over")}
          </button>
        </div>
      )}
    </div>
  );
}

/* 1. Hero: the question on the left, the working finder on the right. */
export function WCHero() {
  const reduced = useReducedMotionPref();
  const { lang, t } = useLanguage();
  const load = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: d, ease: EASE } });

  return (
    <section aria-labelledby="wc-title" className="relative isolate overflow-hidden pb-16 pt-28">
      <div aria-hidden className="absolute -right-40 top-10 -z-10 hidden size-[42rem] rounded-full bg-[radial-gradient(closest-side,rgba(229,19,43,0.18),transparent)] lg:block light:opacity-50" />
      <div className="gutter grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14">
        <div className="min-w-0 lg:pt-6">
          <Breadcrumb parent={{ name: "Courses", path: "/courses" }} here="Which Course to Choose" />
          <motion.p {...load(0)} lang={lang} className="flex items-center gap-3 text-sm font-semibold text-crimson-2">
            <span className="h-px w-8 shrink-0 bg-crimson-2" />
            {lang === "mr" ? wcHero.kickerMr : wcHero.kickerEn}
          </motion.p>
          <motion.h1 {...load(0.08)} id="wc-title" className="mt-5 font-display text-[clamp(3rem,7vw,6.4rem)] leading-[0.88] tracking-wide text-bone">
            {t(wcHero.title)} <span className="font-serif text-[0.7em] normal-case italic leading-[1.05] tracking-normal text-crimson-2">{t(wcHero.accent)}</span>
          </motion.h1>
          <motion.p {...load(0.16)} className="mt-6 max-w-2xl text-base leading-relaxed text-bone/80 sm:text-lg">
            {t(wcHero.sub)}
          </motion.p>
          <motion.ol {...load(0.24)} className="mt-8 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-xl bg-veil/10">
            {["Your stage", "Your biggest problem", "How you learn"].map((l, i) => (
              <li key={l} className="bg-ink-2 p-4">
                <span className="font-display text-3xl leading-none text-crimson-2">{i + 1}</span>
                <span className="mt-2 block text-[10px] font-bold uppercase leading-snug tracking-[0.2em] text-smoke">{t(l)}</span>
              </li>
            ))}
          </motion.ol>
          <motion.p {...load(0.3)} className="mt-6 text-sm text-mist">
            {t("Answers stay on this page. Nothing is saved or sent.")}
          </motion.p>
        </div>
        <motion.div initial={{ opacity: 0, y: reduced ? 0 : 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2, ease: EASE }}>
          <Finder />
        </motion.div>
      </div>
    </section>
  );
}

/* 2. Every problem at a glance, as a rail of poster cards in the style of the home page's Trusted Excellence. */
const PROBLEM_GLYPHS = ["₹", "?", "!", "%", "1", "9", "B2B", "3"];

export function WCProblems() {
  const { t } = useLanguage();
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const [hovered, setHovered] = useState<number | null>(null);
  const rail = useRef<HTMLDivElement>(null);

  return (
    <section aria-label={t("What hurts most right now")} className="relative">
      <div className="gutter mb-2 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div>
          <p className="mb-2 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson-2">
            <span className="h-px w-8 bg-crimson-2" /> {t("Between ₹10 lakh and ₹2 crore")}
          </p>
          <RevealText as="h2" text={t("What Hurts Most Right Now?")} className="font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.9] tracking-wide text-bone" />
        </div>
        <span className="max-w-sm text-base text-mist">{t("At this stage your biggest problem decides the course, not your turnover.")}</span>
      </div>
      <div className="group/rail relative pl-16">
        <div ref={rail} className="rail gutter flex snap-x snap-mandatory gap-3 overflow-x-auto py-8 sm:gap-4" data-cursor={fine ? undefined : "drag"}>
          {problems.map((p, i) => {
            const shift = fine && hovered !== null && hovered !== i ? (i < hovered ? -14 : 14) : 0;
            const c = p.pick === "mentorship" ? null : course(p.pick)!;
            const palette = c ? c.palette : crimson;
            const inner = (
              <div className="relative h-full w-full overflow-hidden rounded-lg ring-1 ring-white/10 transition duration-500 group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,61,90,0.6)] group-focus-visible:shadow-[0_0_0_2px_rgba(255,61,90,0.9)]">
                <motion.div className="absolute inset-0" animate={{ scale: hovered === i ? 1.12 : 1 }} transition={{ duration: 0.8, ease: EASE }}>
                  <PosterBackdrop palette={palette}>
                    <span className="absolute -right-2 -top-6 font-display text-[8rem] leading-none text-white/[0.07] sm:text-[9rem]">{PROBLEM_GLYPHS[i]}</span>
                  </PosterBackdrop>
                </motion.div>
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <span className="mb-1 text-[10px] font-bold uppercase tracking-[0.3em] text-[#ff3d5a]">{t("Problem")} {String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-[1.55rem] leading-[0.95] tracking-wide text-paper transition-transform duration-500 group-hover:-translate-y-1 sm:text-[1.75rem]">&ldquo;{t(p.quote)}&rdquo;</span>
                  <span className="mt-2 flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-crimson px-2.5 py-0.5 text-[11px] font-bold text-white">{t(pickTitle(p.pick))}</span>
                    {p.then && <span className="rounded-full bg-black/50 px-2.5 py-0.5 text-[11px] font-semibold text-paper ring-1 ring-white/20">{t("then")} {t(pickTitle(p.then))}</span>}
                  </span>
                  <span className="mt-2 text-sm leading-snug text-haze opacity-100 transition duration-500 lg:pointer-fine:max-h-0 lg:pointer-fine:translate-y-2 lg:pointer-fine:opacity-0 lg:pointer-fine:group-hover:max-h-20 lg:pointer-fine:group-hover:translate-y-0 lg:pointer-fine:group-hover:opacity-100 lg:pointer-fine:group-focus-visible:max-h-20 lg:pointer-fine:group-focus-visible:translate-y-0 lg:pointer-fine:group-focus-visible:opacity-100">
                    {t(p.why)}
                  </span>
                </div>
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/40 text-paper backdrop-blur transition duration-500 group-hover:scale-110 group-hover:border-bone group-hover:bg-bone group-hover:text-ink">
                  {c ? <ArrowUpRight className="size-4" aria-hidden /> : <Check className="size-4" aria-hidden />}
                </span>
              </div>
            );

            return (
              <motion.div
                key={p.quote}
                onHoverStart={() => setHovered(i)}
                onHoverEnd={() => setHovered(null)}
                className="relative w-[78vw] shrink-0 snap-start sm:w-[44vw] md:w-[32vw] lg:w-[24vw]"
                initial={{ opacity: 0, y: reduced ? 0 : 40, filter: reduced ? "blur(0px)" : "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-5% 0px" }}
                animate={{ x: shift, scale: fine && hovered === i ? 1.06 : 1, zIndex: hovered === i ? 10 : 1 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                {c ? (
                  <Link href={c.href} aria-label={`${t(p.quote)} ${t(c.title)}`} onFocus={() => setHovered(i)} onBlur={() => setHovered(null)} className="group block aspect-[4/3] outline-none">
                    {inner}
                  </Link>
                ) : (
                  <div tabIndex={0} onFocus={() => setHovered(i)} onBlur={() => setHovered(null)} className="group block aspect-[4/3] outline-none">
                    {inner}
                  </div>
                )}
                <div className="mt-2 h-[3px] w-full overflow-hidden rounded bg-veil/15">
                  <motion.div
                    className="h-full origin-left bg-crimson"
                    initial={{ scaleX: reduced ? 1 : 0.04 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, delay: reduced ? 0 : 0.3 + i * 0.1, ease: EASE }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
        <RailButtons rail={rail} />
      </div>
    </section>
  );
}

/* 3. How you like to learn: three cards, the middle one points to mentorship. */
export function WCStyles() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const icons = [User, UserCheck, Users];
  return (
    <section aria-label={t("How do you like to learn")} className="pt-16">
      <SectionHeading kicker="Question 3" title="How Do You Like to Learn?" />
      <ul className="gutter grid grid-cols-1 gap-4 md:grid-cols-3">
        {styles.map((s, i) => {
          const Icon = icons[i];
          return (
            <motion.li key={s.key} {...rise(i * 0.12, 36)} className="relative overflow-hidden rounded-2xl p-6 ring-1 ring-white/10 sm:p-7">
              {i === 1 ? <PosterBackdrop palette={crimson} /> : <div className="absolute inset-0 bg-ink-2" />}
              <div className="relative">
                <span className={`grid size-12 place-items-center rounded-xl ${i === 1 ? "bg-white text-crimson" : "bg-crimson text-white"}`}>
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className={`mt-5 font-display text-3xl leading-[0.95] tracking-wide ${i === 1 ? "text-paper" : "text-bone"}`}>{t(s.label)}</h3>
                <p className={`mt-3 text-base leading-relaxed ${i === 1 ? "text-haze" : "text-mist"}`}>{t(s.text)}</p>
              </div>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}

/* 4. Profiles, grouped by the course each person should start with: the course poster on the left, the people it suits beside it. */
export function WCProfiles() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const order: Pick[] = ["business-canvas", "business-1", "sales-marketing", "linkedin-growth", "ultimate-bundle", "mentorship"];
  const groups = order.map((pick) => ({ pick, people: profiles.filter((p) => p.picks[0] === pick) })).filter((g) => g.people.length > 0);

  return (
    <section aria-label={t("Profiles that might sound like you")} className="pt-16">
      <SectionHeading kicker="Find yourself" title="Profiles That Might Sound Like You" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Eleven made-up profiles, written to show how the choice works, grouped by the course each one starts with.")}</p>} />
      <ol className="gutter space-y-4">
        {groups.map((g, gi) => {
          const c = g.pick === "mentorship" ? null : course(g.pick)!;
          const poster = (
            <>
              <span className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">{c ? <CourseArt course={c} sizes="(max-width: 1024px) 92vw, 30vw" /> : <PosterBackdrop palette={crimson} />}</span>
              <span className="absolute left-4 top-4 flex items-center gap-2">
                <span className="font-display text-lg leading-none text-[#ff3d5a]">S</span>
                <span className="text-[9px] font-bold tracking-[0.34em] text-paper/80">{t("START HERE")}</span>
              </span>
              <span className="relative mt-auto block p-5">
                <span className="block text-[11px] font-bold uppercase tracking-[0.24em] text-haze">
                  {g.people.length} {t(g.people.length === 1 ? "profile" : "profiles")}
                </span>
                <span className="mt-1 block font-display text-[clamp(2.2rem,3.4vw,3rem)] leading-[0.9] tracking-wide text-paper">{t(pickTitle(g.pick))}</span>
                {c ? (
                  <span className="mt-2 flex items-center gap-2 text-sm text-paper/85">
                    <span className="font-bold text-paper">{c.price}</span> {t("View course")} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                ) : (
                  <span className="mt-2 flex items-center gap-1.5 text-sm text-haze">
                    <Mail className="size-4" aria-hidden /> {mentorship.contact}
                  </span>
                )}
              </span>
            </>
          );

          return (
            <motion.li
              key={g.pick}
              className="grid grid-cols-1 gap-3 rounded-2xl bg-ink-2 p-3 ring-1 ring-veil/10 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-4 md:p-4"
              initial={{ opacity: 0, y: reduced ? 0 : 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-6% 0px" }}
              transition={{ duration: 0.6, delay: reduced ? 0 : Math.min(gi, 2) * 0.05, ease: EASE }}
            >
              {c ? (
                <Link href={c.href} className="group relative flex min-h-56 flex-col overflow-hidden rounded-xl ring-1 ring-white/10 transition hover:ring-crimson-2/60">
                  {poster}
                </Link>
              ) : (
                <div className="group relative flex min-h-56 flex-col overflow-hidden rounded-xl ring-1 ring-white/10">{poster}</div>
              )}
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {g.people.map((p, k) => (
                  <motion.li
                    key={p.name}
                    className="flex flex-col rounded-xl bg-ink p-4 ring-1 ring-veil/10 transition hover:-translate-y-1 hover:ring-crimson-2/40"
                    initial={{ opacity: 0, x: reduced ? 0 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-6% 0px" }}
                    transition={{ duration: 0.45, delay: reduced ? 0 : 0.15 + k * 0.1, ease: EASE }}
                  >
                    <span className="flex items-center gap-3">
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-crimson to-[#5e0b1b] font-display text-xl text-paper">{t(p.name).charAt(0)}</span>
                      <span className="min-w-0">
                        <span className="block font-semibold text-bone">{t(p.name)}</span>
                        <span className="block text-xs leading-snug text-mist">{t(p.meta)}</span>
                      </span>
                    </span>
                    <p className="mt-3 text-sm leading-relaxed text-bone/85">{t(p.story)}</p>
                    <p className="mt-auto pt-3 font-serif text-base italic leading-snug text-bone">{t(p.note)}</p>
                    {p.picks.length > 1 && (
                      <span className="mt-3 flex flex-wrap items-center gap-1.5 text-xs text-mist">
                        {t("Then")} {p.picks.slice(1).map((x) => <PickChip key={x} p={x} />)}
                      </span>
                    )}
                  </motion.li>
                ))}
              </ul>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}
