"use client";

import { photoAlt } from "@/lib/photo-alt";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion, useInView } from "motion/react";
import { ArrowRight, Building2, CalendarClock, Check, CirclePlay, GraduationCap, Lightbulb, MessagesSquare, Presentation, RotateCcw, UserRoundCheck, UsersRound, Wrench, type LucideIcon } from "lucide-react";
import { crimson, ember, gold, rose, silver, type Palette } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { EASE, SectionHeading, useFinePointer, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useDesktopLayout } from "@/components/home/fx";
import { useRise } from "@/components/mentorship/MT";
import { useLanguage } from "@/app/i18n";
import { alone, hero, programs, situations, together, type ProgramId } from "./data";

const SLIDE_MS = 4500;

/* 1. Hero: the promise on the left, and a wall of four slanted photo panels on the right, one per program.
   Panels drop in from alternate sides, then take turns opening. `face` keeps Sagar centred however narrow a panel gets. */
const wall: { ratio: number; face: number }[] = [
  { ratio: 1600 / 1004, face: 28 },
  { ratio: 1895 / 830, face: 62 },
  { ratio: 1896 / 830, face: 28 },
  { ratio: 1600 / 1004, face: 34 },
];

export function PRHero() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const desktop = useDesktopLayout();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);
  const fade = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: reduced ? 0 : d, ease: EASE } });

  useEffect(() => {
    if (reduced || held || !inView) return;
    const id = window.setTimeout(() => setI((v) => (v + 1) % programs.length), SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [i, reduced, held, inView]);

  return (
    <section aria-labelledby="programs-title" className="relative isolate overflow-hidden pt-20 lg:min-h-[100svh] lg:pt-0">
      <div
        ref={ref}
        role="group"
        aria-label={t("The four programs")}
        className="flex h-[24rem] gap-1.5 px-6 sm:h-[30rem] lg:absolute lg:inset-y-0 lg:left-[45%] lg:right-[-4%] lg:h-auto lg:gap-2.5 lg:px-0"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
      >
        {programs.map((p, k) => {
          const on = k === i;
          const w = wall[k];
          return (
            <div key={p.id} className="relative min-w-0 basis-0 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none" style={{ flexGrow: on ? (desktop ? 3.6 : 5) : 1 }}>
              <motion.div
                className="absolute inset-0"
                initial={{ y: reduced ? 0 : k % 2 ? "105%" : "-105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: reduced ? 0 : 0.15 + k * 0.1, ease: EASE }}
              >
                <div className="absolute inset-0 -skew-x-[7deg] overflow-hidden bg-[#0b0a0d]">
                  <div className="absolute inset-y-0 left-1/2 h-full max-w-none" style={{ aspectRatio: w.ratio, transform: `translateX(-${w.face}%) skewX(7deg)` }}>
                    <Image src={p.photo} alt={photoAlt(p.photo)} fill {...(k === 0 ? { priority: true } : { loading: "eager" as const })} sizes="(max-width: 1024px) 108vw, 100vw" quality={90} className={`object-cover transition duration-700 ${on ? "" : "brightness-50 grayscale"}`} />
                  </div>
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black via-black/40 via-35% to-transparent" />
                  <span aria-hidden className={`absolute inset-x-0 bottom-0 h-1.5 origin-left bg-crimson transition-transform duration-700 ${on ? "scale-x-100" : "scale-x-0"}`} />
                </div>
                {on ? (
                  <motion.div key="on" className="absolute inset-x-0 bottom-0 overflow-hidden p-4 pb-6 sm:p-6 lg:pb-10 lg:pl-3 lg:pr-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: reduced ? 0 : 0.35 }}>
                    <p className="font-display text-[clamp(1.9rem,3vw,3rem)] leading-[0.9] tracking-wide text-paper">{t(p.name)}</p>
                    <p className="mt-1.5 text-sm font-semibold leading-snug text-paper/85">{t(p.facts[0])}</p>
                    <Link href={p.cta.href} className="mt-3 inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-paper px-4 text-sm sm:px-5 font-bold text-[#0b0a0d] transition hover:bg-white">
                      {t(p.cta.label)} <ArrowRight className="hidden size-4 sm:block" aria-hidden />
                    </Link>
                  </motion.div>
                ) : (
                  <button type="button" onClick={() => setI(k)} onPointerEnter={(e) => e.pointerType === "mouse" && setI(k)} aria-label={t("Show {name}").replace("{name}", t(p.name))} className="absolute inset-0 flex items-end justify-center pb-7 lg:pb-10 lg:pr-14">
                    <span className="rotate-180 whitespace-nowrap font-display text-2xl leading-none tracking-wide text-paper [writing-mode:vertical-rl] sm:text-3xl lg:text-4xl">{t(p.tab)}</span>
                  </button>
                )}
              </motion.div>
            </div>
          );
        })}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 hidden h-36 bg-gradient-to-b from-ink via-ink/70 to-transparent lg:block" />

      <div className="gutter relative pt-9 lg:pointer-events-none lg:flex lg:min-h-[100svh] lg:items-center lg:pb-10 lg:pt-24">
        <div className="lg:pointer-events-auto lg:w-[42%]">
          <motion.p {...fade(0.1)} className="font-serif text-xl italic text-crimson-2 sm:text-2xl">
            {t(hero.kicker)}
          </motion.p>
          <h1 id="programs-title" className="mt-3">
            <motion.span {...fade(0.2)} className="block hero-line font-display text-[clamp(3.7rem,7.6vw,8rem)] uppercase leading-[0.84] tracking-wide text-bone">
              {t(hero.title)}
            </motion.span>{" "}
            <motion.span {...fade(0.3)} className="mt-3 block font-serif text-[clamp(1.6rem,2.7vw,2.7rem)] italic leading-tight text-crimson-2">
              {t(hero.accent)}
            </motion.span>
          </h1>
          <motion.p {...fade(0.4)} className="mt-5 max-w-lg text-base leading-relaxed text-bone/80">
            {t(hero.sub)}
          </motion.p>
          <motion.div {...fade(0.5)} className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#self-check" className="sb-slide-btn inline-flex min-h-14 items-center gap-2 rounded-full px-7 text-sm font-bold tracking-[0.08em] text-white">
              {t("FIND MY PROGRAM")} <ArrowRight className="size-4" aria-hidden />
            </a>
            <Link href="/growth" className="inline-flex min-h-14 items-center rounded-full border border-veil/30 px-7 text-sm font-bold text-bone transition hover:border-bone hover:bg-veil/10">
              {t("Start with the free one")}
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* 2. Alone or together: two halves of one poster. The half you point at takes over. */
export function PRSplit() {
  const { t } = useLanguage();
  const desktop = useDesktopLayout();
  const { rise } = useRise();
  const [side, setSide] = useState<0 | 1>(1);
  const halves = [
    { ...alone, palette: silver, photo: null },
    { ...together, palette: crimson, photo: "/images/course-s4.webp" },
  ];
  return (
    <section aria-label={t("Course or program")} className="pt-24">
      <SectionHeading kicker="Course or program" title="Do You Finish What You Start?" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("If you finish things alone, buy a course and keep the difference.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter flex flex-col gap-3 lg:h-[34rem] lg:flex-row">
        {halves.map((h, k) => {
          const on = side === k;
          const inner = "inline-flex min-h-12 items-center gap-2 rounded-full bg-paper px-6 text-sm font-bold text-[#0b0a0d] transition hover:bg-white";
          return (
            <div
              key={h.name}
              className="relative min-w-0 overflow-hidden rounded-3xl ring-1 ring-white/10 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:basis-0"
              style={{ flexGrow: desktop ? (on ? 1.7 : 1) : undefined }}
              onPointerEnter={(e) => e.pointerType === "mouse" && setSide(k as 0 | 1)}
              onFocus={() => setSide(k as 0 | 1)}
            >
              {h.photo ? (
                <>
                  <div className="absolute inset-x-0 top-0 h-72 lg:h-full">
                    <Image src={h.photo} alt={photoAlt(h.photo)} fill sizes="(max-width: 1024px) 100vw, 60vw" quality={90} className={`object-cover object-[64%_30%] transition duration-700 lg:object-[43%_30%] ${on ? "lg:scale-105" : "lg:grayscale"}`} />
                  </div>
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black from-50% to-transparent to-80% lg:bg-gradient-to-r lg:from-0% lg:via-black/75 lg:via-45% lg:to-100%" />
                </>
              ) : (
                <PosterBackdrop palette={h.palette}>
                  <CirclePlay aria-hidden className="absolute -right-16 -top-16 size-96 text-white/[0.07]" strokeWidth={0.9} />
                </PosterBackdrop>
              )}
              <div className={`relative flex flex-col justify-end p-6 ${h.photo ? "min-h-[36rem] lg:min-h-0" : "min-h-[26rem] lg:min-h-0"} sm:p-9 lg:h-full lg:w-[33rem] lg:max-w-full`}>
                <h3 className="font-display text-[clamp(3.4rem,6.4vw,6.2rem)] leading-[0.86] tracking-wide text-paper">{t(h.name)}</h3>
                <p className="mt-3 text-lg leading-snug text-paper/90">{t(h.line)}</p>
                <ul className="mt-5 space-y-2">
                  {h.points.map((x) => (
                    <li key={x} className="flex items-center gap-2.5 text-base text-paper/85">
                      <Check className="size-4 shrink-0 text-[#ff6b80]" strokeWidth={2.5} aria-hidden /> {t(x)}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 font-serif text-xl italic text-paper">{t(h.best)}</p>
                <div className="mt-5">
                  {h.cta.href.startsWith("#") ? (
                    <a href={h.cta.href} className={inner}>
                      {t(h.cta.label)} <ArrowRight className="size-4" aria-hidden />
                    </a>
                  ) : (
                    <Link href={h.cta.href} className={inner}>
                      {t(h.cta.label)} <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}

/* 3. The programs: one large photo tile for mentorship, three poster tiles beside and below it. */
const look: Record<ProgramId, { palette: Palette; icon: LucideIcon }> = {
  mentorship: { palette: crimson, icon: UserRoundCheck },
  community: { palette: ember, icon: MessagesSquare },
  institution: { palette: gold, icon: Building2 },
  workshop: { palette: silver, icon: Presentation },
};

export function PRPrograms() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const spans = ["lg:col-span-7 lg:row-span-2 min-h-[46rem] sm:min-h-[52rem] lg:min-h-[34rem]", "lg:col-span-5", "lg:col-span-5", "lg:col-span-12"];
  return (
    <section aria-label={t("The four programs")} className="pt-24">
      <SectionHeading kicker="4 programs" title="What You Get, and What It Asks of You" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("Every program needs something from you as well, mostly time and honest numbers. Check that part before you look at the price.")}</p>} />
      <ul className="gutter grid grid-cols-1 gap-3 lg:grid-cols-12">
        {programs.map((p, k) => {
          const { palette, icon: Icon } = look[p.id];
          const big = k === 0;
          const wide = k === 3;
          return (
            <motion.li key={p.id} {...rise(k * 0.07)} className={`group relative flex flex-col overflow-hidden rounded-3xl p-6 ring-1 ring-white/10 sm:p-8 ${spans[k]}`}>
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]">
                {big ? (
                  <>
                    <Image src="/images/sagar-blazer.webp" alt="Sagar Babar in a navy blazer and white shirt" fill sizes="(max-width: 1024px) 100vw, 56vw" quality={90} className="-z-0 object-contain object-[100%_0%]" />
                    <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(70%_70%_at_75%_30%,#6e0d1d,#09070a)]" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#09070a] via-[#09070a]/70 via-45% to-transparent" />
                  </>
                ) : (
                  <PosterBackdrop palette={palette}>
                    <Icon aria-hidden className="absolute -right-6 -top-6 size-44 text-white/[0.07]" strokeWidth={1.25} />
                  </PosterBackdrop>
                )}
              </div>
              <span className="relative grid size-12 place-items-center rounded-xl text-white" style={{ background: `${palette.accent}33`, boxShadow: `inset 0 0 0 1px ${palette.accent}66` }}>
                <Icon className="size-5" aria-hidden />
              </span>
              <div className={`relative mt-auto pt-10 ${wide ? "lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto] lg:items-end lg:gap-10" : ""}`}>
                <div>
                  <h3 className={`font-display leading-[0.9] tracking-wide text-paper ${big ? "text-[clamp(3rem,5.6vw,5.4rem)]" : "text-[clamp(2.2rem,3.2vw,3rem)]"}`}>{t(p.name)}</h3>
                  {big && (
                    <ul className="mt-5 grid gap-2 sm:grid-cols-3">
                      {p.facts.map((f) => (
                        <li key={f} className="rounded-xl bg-black/45 px-4 py-3 text-sm font-semibold leading-snug text-paper ring-1 ring-white/15">
                          {t(f)}
                        </li>
                      ))}
                    </ul>
                  )}
                  {!big && <p className="mt-2 text-sm leading-relaxed text-paper/80">{t(p.line)}</p>}
                </div>
                <p className={`text-base leading-relaxed text-paper/90 ${wide ? "mt-4 lg:mt-0" : "mt-4"}`}>
                  <span className="font-bold text-paper">{t("It asks:")} </span>
                  {t(p.asks)}
                </p>
                <Link href={p.cta.href} className={`mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-paper ${big ? "min-h-12 rounded-full bg-crimson px-6 text-white transition hover:bg-[#c41024]" : "underline decoration-white/40 underline-offset-4 hover:decoration-white"} ${wide ? "lg:mt-0" : ""}`}>
                  {t(p.cta.label)} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </div>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}

/* 4. Which program fits: six flip cards, like the home page's 3 Pathways. The front is a sentence owners say, the back is the program. */
const situationLook: { palette: Palette; icon: LucideIcon }[] = [
  { palette: crimson, icon: RotateCcw },
  { palette: gold, icon: Lightbulb },
  { palette: ember, icon: Wrench },
  { palette: rose, icon: UsersRound },
  { palette: silver, icon: CalendarClock },
  { palette: gold, icon: GraduationCap },
];

function SituationCard({ i }: { i: number }) {
  const { t } = useLanguage();
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const [flipped, setFlipped] = useState(false);
  const s = situations[i];
  const { palette, icon: Icon } = situationLook[i];
  const hue = palette.accent;
  return (
    <motion.li
      className="relative h-[400px] [perspective:1400px]"
      initial={{ opacity: 0, y: reduced ? 0 : 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.9, delay: reduced ? 0 : (i % 3) * 0.12, ease: EASE }}
      onPointerEnter={(e) => fine && e.pointerType === "mouse" && setFlipped(true)}
      onPointerLeave={(e) => fine && e.pointerType === "mouse" && setFlipped(false)}
    >
      <motion.div className="relative h-full w-full [transform-style:preserve-3d]" initial={false} animate={{ rotateY: flipped ? 180 : 0 }} transition={reduced ? { duration: 0 } : { duration: 0.85, ease: EASE }}>
        <button
          type="button"
          inert={flipped}
          onClick={() => setFlipped(true)}
          aria-label={`${t(s.says)} ${t("Show the program that fits.")}`}
          className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl p-6 text-left ring-1 ring-white/10 [backface-visibility:hidden] sm:p-7"
          style={{ background: `radial-gradient(120% 70% at 20% 0%, ${palette.via} 0%, ${palette.from} 50%, ${palette.to} 100%)` }}
        >
          <Icon aria-hidden className="absolute -right-7 -top-7 size-48 text-white/[0.08]" strokeWidth={1.1} />
          <span className="relative self-start rounded-full bg-black/35 px-3 py-1.5 text-xs font-bold text-paper ring-1 ring-white/15">{t(s.tag)}</span>
          <span aria-hidden className="relative mt-auto font-serif text-7xl italic leading-[0.4]" style={{ color: hue }}>
            &ldquo;
          </span>
          <span className="relative mt-3 block font-display text-[clamp(2.2rem,3vw,2.9rem)] leading-[0.94] tracking-wide text-paper">{t(s.says)}</span>
          <span className="relative mt-5 flex items-center gap-2 text-sm font-semibold text-paper/80">
            {t(fine ? "That's me" : "Tap if that's you")} <ArrowRight className="size-4" aria-hidden />
          </span>
        </button>

        <div inert={!flipped} className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl bg-ink-2 p-6 [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-7" style={{ boxShadow: `inset 0 0 0 1px ${hue}66` }}>
          <div className="flex items-center justify-between">
            <span className="grid size-12 place-items-center rounded-xl bg-crimson text-white" aria-hidden>
              <Check className="size-6" strokeWidth={2.5} />
            </span>
            {!fine && (
              <button type="button" onClick={() => setFlipped(false)} className="min-h-11 px-2 text-sm font-semibold text-mist underline underline-offset-4">
                {t("Turn back")}
              </button>
            )}
          </div>
          <p className="mt-auto font-serif text-lg italic text-crimson-2">{t("Start here")}</p>
          <h3 className="mt-1 font-display text-[clamp(2.6rem,3.6vw,3.5rem)] leading-[0.9] tracking-wide text-bone">{t(s.title)}</h3>
          <p className="mt-3 text-base leading-relaxed text-mist">{t(s.text)}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href={s.primary.href} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-5 text-sm font-bold text-white transition hover:bg-[#c41024]">
              {t(s.primary.label)} <ArrowRight className="size-4" aria-hidden />
            </Link>
            {s.secondary && (
              <Link href={s.secondary.href} className="inline-flex min-h-11 items-center text-sm font-semibold text-bone underline decoration-veil/40 underline-offset-4 hover:decoration-bone">
                {t(s.secondary.label)}
              </Link>
            )}
          </div>
        </div>
      </motion.div>
    </motion.li>
  );
}

export function PRFinder() {
  const { t } = useLanguage();
  return (
    <section id="self-check" aria-label={t("Which program fits")} className="scroll-mt-20 pt-24">
      <SectionHeading kicker="Which one sounds like you?" title="Which Business Coaching Program Fits?" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Find the sentence you would say yourself. Turn it over to see where to start.")}</p>} />
      <ul className="gutter grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {situations.map((s, i) => (
          <SituationCard key={s.id} i={i} />
        ))}
      </ul>
    </section>
  );
}
