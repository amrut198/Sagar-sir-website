"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { animate, motion, useInView, useScroll, useTransform, type MotionValue } from "motion/react";
import { BookOpen, Check, ClipboardCheck, EyeOff, Info, Play, RotateCw, Target, Timer, TrendingDown, UserCog, Users } from "lucide-react";
import { crimson, ember, gold, rose, silver, type Palette } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { EASE, Magnetic, SectionHeading, Tilt, useFinePointer, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useDesktopLayout } from "@/components/home/fx";
import { useLanguage } from "@/app/i18n";
import { applyHref, ceiling, mentor, mtHero, parts } from "./data";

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

/* 1. Hero: a series billboard. A full-bleed photo slowly zooms, the title block sits over the darkened right side,
   and the six sessions run along the bottom like an episode row. */
export function MTHero() {
  const reduced = useReducedMotionPref();
  const { t } = useLanguage();
  const fade = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: reduced ? 0 : d, ease: EASE } });
  const meta = ["6 months", "6 sessions", "Weekly reviews", "By application"];

  return (
    <section aria-labelledby="mt-title" className="relative isolate overflow-hidden lg:min-h-[100svh]">
      <div className="relative aspect-[4/3] w-full overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: reduced ? 1 : 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: reduced ? 0 : 9, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image src="/images/sagar-lounge.webp" alt="Sagar Babar in his office" fill priority sizes="100vw" quality={90} className="object-cover object-[28%_35%] lg:object-[35%_40%]" />
        </motion.div>
        <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-l from-ink via-ink/80 to-transparent lg:block" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink to-transparent lg:h-1/2" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/50 to-transparent" />
      </div>

      <div className="gutter relative lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-end lg:pb-6 lg:pt-24">
        <div className="lg:ml-auto lg:w-[min(48%,40rem)]">
          <motion.p {...fade(0.2)} className="flex items-center gap-2">
            <span className="font-display text-2xl leading-none text-crimson-2">S</span>
            <span className="text-[11px] font-bold tracking-[0.34em] text-bone/80">{t("ORIGINAL · MENTORSHIP")}</span>
          </motion.p>
          <h1 id="mt-title" className="mt-4">
            <motion.span {...fade(0.3)} className="hero-line block font-display text-[clamp(3.4rem,6.8vw,6.8rem)] uppercase leading-[0.84] tracking-wide text-bone">
              {t("Business Mentorship")}
            </motion.span>{" "}
            <motion.span {...fade(0.45)} className="mt-2 block font-serif text-[clamp(1.6rem,3vw,2.6rem)] italic leading-tight text-crimson-2">
              {t(mtHero.accent)}
            </motion.span>
          </h1>
          <motion.ul {...fade(0.6)} className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold text-bone/85">
            <li className="rounded border border-veil/40 px-1.5 py-px text-[11px] font-bold text-bone">{t("6 × 4 HRS")}</li>
            {meta.map((m, i) => (
              <li key={m} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden className="size-1 rounded-full bg-crimson-2" />}
                {t(m)}
              </li>
            ))}
          </motion.ul>
          <motion.p {...fade(0.7)} className="mt-4 font-serif text-xl italic text-bone/90">
            {t(mtHero.kickerEn)}
          </motion.p>
          <motion.p {...fade(0.8)} className="mt-3 max-w-xl text-base leading-relaxed text-mist">
            {t(mtHero.sub)}
          </motion.p>
          <motion.div {...fade(0.95)} className="mt-6 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Link href={applyHref} className="group inline-flex min-h-12 items-center gap-2 rounded-md bg-paper px-6 text-sm font-bold text-[#0b0a0d] transition hover:bg-white light:bg-bone light:text-ink">
                <Play className="size-4 fill-current" aria-hidden /> {t("Apply for the next batch")}
              </Link>
            </Magnetic>
            <a href="#fit" className="glass inline-flex min-h-12 items-center gap-2 rounded-md px-5 text-sm font-bold text-bone transition hover:border-veil/30">
              <Info className="size-4" aria-hidden /> {t("Is this right for me?")}
            </a>
          </motion.div>
        </div>

        <div className="mt-10 lg:mt-7">
          <p className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.28em] text-mist">
            <span>{t("6 sessions")}</span>
            <span className="hidden text-smoke sm:inline">{t("Weekly review calls in between")}</span>
          </p>
          <ol className="rail -mx-[var(--gutter)] flex gap-3 overflow-x-auto px-[var(--gutter)] pb-2 lg:mx-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0">
            {Array.from({ length: 6 }, (_, i) => (
              <motion.li
                key={i}
                className="group relative aspect-video w-44 shrink-0 overflow-hidden rounded-lg ring-1 ring-white/10 transition duration-500 hover:-translate-y-1 hover:ring-crimson-2/60 lg:w-auto"
                initial={{ opacity: 0, y: reduced ? 0 : 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: reduced ? 0 : 1.1 + i * 0.1, ease: EASE }}
              >
                <PosterBackdrop palette={[crimson, ember, gold, rose, silver, crimson][i]}>
                  <span aria-hidden className="absolute -right-1 -top-4 font-display text-[5.5rem] leading-none text-white/[0.08]">
                    {i + 1}
                  </span>
                </PosterBackdrop>
                <span className="absolute inset-0 flex flex-col justify-end p-3">
                  <span className="text-[9px] font-bold uppercase tracking-[0.26em] text-[#ff6b80]">{t("Month {n}").replace("{n}", String(i + 1))}</span>
                  <span className="font-display text-xl leading-none tracking-wide text-paper">{t("Session {n}").replace("{n}", String(i + 1))}</span>
                  <span className="mt-0.5 text-[11px] text-haze">{t("4 hours with Sagar")}</span>
                </span>
                <span className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10">
                  <motion.span
                    className="block h-full origin-left bg-crimson"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 1.6 + i * 0.15, ease: EASE }}
                  />
                </span>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const on = useInView(ref, { once: true });
  const reduced = useReducedMotionPref();
  const format = (v: number) => Math.round(v).toLocaleString("en-IN") + suffix;
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || !on) return;
    const c = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = format(v);
      },
    });
    return () => {
      c.stop();
      el.textContent = format(value);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on, reduced, value]);
  return (
    <span ref={ref} className="tabular-nums">
      {format(value)}
    </span>
  );
}

function Laurel({ side }: { side: "l" | "r" }) {
  return (
    <svg viewBox="0 0 30 64" className={`h-14 w-auto text-[#d9b46a] ${side === "r" ? "-scale-x-100" : ""}`} aria-hidden>
      <path d="M26 62C10 52 4 36 8 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      {[10, 18, 26, 34, 42, 50].map((y, i) => (
        <ellipse key={y} cx={i < 2 ? 9 : 8 + i * 1.6} cy={y} rx="5" ry="2.2" fill="currentColor" opacity="0.85" transform={`rotate(-40 ${8 + i * 1.6} ${y})`} />
      ))}
    </svg>
  );
}

/* 2. Your mentor: the photo and the learner count, then the credentials as gold laurel cards (home "Top Moments"). */
export function MTMentor() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section aria-label={t("Your mentor")} className="pt-16">
      <SectionHeading kicker="Who you learn from" title={mentor.title} />
      <div className="gutter">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <motion.figure
            className="relative min-h-[20rem] overflow-hidden rounded-2xl ring-1 ring-white/10"
            initial={{ clipPath: reduced ? "inset(0% 0% 0% 0% round 16px)" : "inset(0% 100% 0% 0% round 16px)" }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0% round 16px)" }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1.1, ease: EASE }}
          >
            <Image src="/images/sagar-office-team.webp" alt="Sagar Babar with his team at Comsense Technologies" fill sizes="(max-width: 1024px) 100vw, 40vw" quality={90} className="object-cover object-[30%_30%]" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-6">
              <p className="font-display text-6xl leading-none text-paper">
                <CountUp value={5000} suffix="+" />
              </p>
              <p className="mt-1 text-sm text-haze">{t("learners and entrepreneurs have learned with Sagar")}</p>
            </figcaption>
          </motion.figure>
          <motion.div {...rise(0.1)} className="flex flex-col justify-center rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 sm:p-8">
            <p className="font-serif text-[clamp(1.4rem,2.4vw,2rem)] italic leading-snug text-bone">{t(mentor.intro)}</p>
          </motion.div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 [perspective:1400px]">
          {mentor.credentials.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: reduced ? 0 : 50, rotateX: reduced ? 0 : 18 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.9, delay: reduced ? 0 : i * 0.08, ease: EASE }}
            >
              <Tilt max={8} className="group h-full rounded-2xl">
                <article className="relative flex h-full min-h-[300px] flex-col items-center overflow-hidden rounded-2xl bg-[radial-gradient(120%_80%_at_50%_0%,#2a1f10,#0d0b08_60%,#07070a)] px-5 pb-6 pt-8 text-center ring-1 ring-[#d9b46a]/20 transition duration-500 group-hover:ring-[#d9b46a]/60">
                  <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d9b46a]/70 to-transparent" />
                  <div aria-hidden className="absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[#d9b46a]/10 blur-3xl transition duration-700 group-hover:bg-[#d9b46a]/25" />
                  <div className="relative flex items-center gap-1">
                    <Laurel side="l" />
                    <p className="px-1 text-[9px] font-bold uppercase leading-tight tracking-[0.24em] text-[#d9b46a]">{t(a.laurel)}</p>
                    <Laurel side="r" />
                  </div>
                  <h3 className="relative mt-6 font-display text-[2rem] leading-[0.92] tracking-wide text-paper">{t(a.title)}</h3>
                  <p className="relative mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#d9b46a]">{t(a.org)}</p>
                  <p className="relative mt-4 text-sm leading-relaxed text-paper/70">{t(a.detail)}</p>
                </article>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 3. The ceiling: five flip cards built like the home page's 3 Pathways, all one height, over a growth line that flattens at a ceiling. */
const wallMeta = [
  { tag: "Decisions", chip: "You are the bottleneck" },
  { tag: "Numbers", chip: "Sales up, cash flat" },
  { tag: "Team", chip: "No targets, no rhythm" },
  { tag: "Feedback", chip: "Only polite answers" },
  { tag: "Habits", chip: "Knowledge, no change" },
];

function FlipCard({ i, title, text, palette, icon: Icon }: { i: number; title: string; text: string; palette: Palette; icon: typeof Target }) {
  const { t } = useLanguage();
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const [flipped, setFlipped] = useState(false);
  const hue = palette.accent;
  const toggle = () => setFlipped((f) => !f);

  return (
    <motion.div
      className="flip-card relative h-[400px] [perspective:1400px]"
      initial={{ opacity: 0, y: reduced ? 0 : 90 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.9, delay: reduced ? 0 : i * 0.14, ease: EASE }}
      onPointerEnter={(e) => fine && e.pointerType === "mouse" && setFlipped(true)}
      onPointerLeave={(e) => fine && e.pointerType === "mouse" && setFlipped(false)}
    >
      <motion.div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${t(title)}. ${t(wallMeta[i].chip)}. ${t(text)}`}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        }}
        className="relative h-full w-full cursor-pointer rounded-2xl outline-none [transform-style:preserve-3d] focus-visible:ring-2 focus-visible:ring-crimson-2"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={reduced ? { duration: 0 } : { duration: 0.85, ease: EASE }}
      >
        <div
          className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl p-6 ring-1 ring-white/10 [backface-visibility:hidden]"
          style={{ background: `radial-gradient(120% 70% at 20% 0%, ${palette.via} 0%, ${palette.from} 50%, ${palette.to} 100%)` }}
        >
          <div aria-hidden className="absolute -right-20 -top-20 size-64 rounded-full blur-3xl" style={{ background: hue, opacity: 0.22 }} />
          <div aria-hidden className="absolute inset-0 opacity-[0.15] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" />
          <div className="relative flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: hue }}>
              {t("Wall")} 0{i + 1}
            </span>
            <span className="rounded-full border border-white/15 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-paper/70">{t(wallMeta[i].tag)}</span>
          </div>
          {/* <motion.span
            className="relative mt-8 grid size-16 place-items-center rounded-2xl"
            style={{ background: `${hue}1f`, color: hue, boxShadow: `inset 0 0 0 1px ${hue}55, 0 0 40px ${hue}40` }}
            animate={reduced ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden
          >
            <Icon className="size-7" strokeWidth={1.7} />
          </motion.span> */}
          <div className="relative mt-auto">
            <h3 className="font-display text-[clamp(1.8rem,2.2vw,2.3rem)] leading-[0.95] tracking-wide text-paper">{t(title)}</h3>
            <span className="mt-3 inline-flex rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0b0a0d]" style={{ background: hue }}>
              {t(wallMeta[i].chip)}
            </span>
            <span className="mt-5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-haze">
              <RotateCw className="size-3.5" strokeWidth={2} aria-hidden />
              {t(fine ? "Hover to see more" : "Tap to see more")}
            </span>
          </div>
        </div>

        <div
          className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl bg-ink-2 p-6 [backface-visibility:hidden] [transform:rotateY(180deg)]"
          style={{ boxShadow: `inset 0 0 0 1px ${hue}66, 0 30px 80px -30px ${hue}80` }}
        >
          <div aria-hidden className="absolute -bottom-24 -left-16 size-72 rounded-full blur-3xl" style={{ background: hue, opacity: 0.16 }} />
          <div className="relative flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl" style={{ background: `${hue}1f`, color: hue }} aria-hidden>
              <Icon className="size-5" strokeWidth={1.8} />
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: hue }}>
              {t("What it looks like")}
            </span>
          </div>
          <p className="relative mt-6 font-serif text-[clamp(1.35rem,1.7vw,1.7rem)] italic leading-[1.2] text-bone">&ldquo;{t(text)}&rdquo;</p>
          <div className="relative mt-auto">
            <p className="mb-4 text-sm leading-relaxed text-mist">{t("Mentorship is built for exactly this stage.")}</p>
            <Link
              href={applyHref}
              onClick={(e) => e.stopPropagation()}
              tabIndex={flipped ? 0 : -1}
              className="group/cta inline-flex min-h-11 items-center gap-2 rounded-md px-4 text-sm font-bold text-[#0b0a0d] transition hover:brightness-110"
              style={{ background: hue }}
            >
              {t("Apply for the next batch")}
              <span className="transition-transform group-hover/cta:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function MTCeiling() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const palettes = [crimson, gold, ember, rose, silver];
  const icons = [UserCog, TrendingDown, Target, EyeOff, BookOpen];
  return (
    <section aria-label={t("The owner is usually the ceiling")} className="pt-24">
      <SectionHeading kicker="5 walls" title={ceiling.title} aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t(ceiling.intro)}</p>} />
      <div className="gutter relative">
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-x-[var(--gutter)] bottom-6 hidden h-[80%] w-[calc(100%-2*var(--gutter))] lg:block"
          viewBox="0 0 1000 400"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="ceilingGrowth" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#ff7a45" />
              <stop offset="0.5" stopColor="#d9b46a" />
              <stop offset="1" stopColor="#ff6f91" />
            </linearGradient>
          </defs>
          <motion.line
            x1="0"
            y1="40"
            x2="1000"
            y2="40"
            stroke="#ff3d5a"
            strokeWidth="1.5"
            strokeDasharray="6 8"
            vectorEffect="non-scaling-stroke"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.6 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          />
          <motion.path
            d="M 20 380 C 200 370, 300 230, 460 120 S 640 44, 760 42 L 985 42"
            fill="none"
            stroke="url(#ceilingGrowth)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: reduced ? 1 : 0, opacity: 0.25 }}
            whileInView={{ pathLength: 1, opacity: 0.55 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 2, delay: 0.6, ease: EASE }}
          />
        </svg>
        <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {ceiling.items.map((c, i) => (
            <FlipCard key={c.title} i={i} title={c.title} text={c.text} palette={palettes[i]} icon={icons[i]} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* 4. How the program works: four stacking cards (courses page style), each with its own picture. */
function PartArt({ n }: { n: number }) {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const v = (d: number) => ({ initial: { opacity: 0, scale: reduced ? 1 : 0.85 }, whileInView: { opacity: 1, scale: 1 }, viewport: { once: true }, transition: { duration: 0.5, delay: reduced ? 0 : d, ease: EASE } });
  if (n === 1)
    return (
      <div className="w-full max-w-xs">
        <div className="grid grid-cols-3 gap-2">
          {Array.from({ length: 6 }, (_, k) => (
            <motion.span key={k} {...v(0.1 + k * 0.08)} className="flex aspect-square flex-col items-center justify-center rounded-xl bg-black/45 ring-1 ring-white/15">
              <span className="font-display text-3xl leading-none text-paper">{k + 1}</span>
              <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.18em] text-haze">{t("4 hrs")}</span>
            </motion.span>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-haze">{t("Six sessions, one a month")}</p>
      </div>
    );
  if (n === 2)
    return (
      <motion.div {...v(0.1)} className="relative grid size-48 place-items-center">
        <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90" aria-hidden>
          <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="8" />
          <motion.circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="#ff3d5a"
            strokeWidth="8"
            strokeLinecap="round"
            initial={{ pathLength: reduced ? 0.33 : 0 }}
            whileInView={{ pathLength: 0.33 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: reduced ? 0 : 0.3, ease: EASE }}
          />
        </svg>
        <span className="relative text-center">
          <Timer className="mx-auto size-6 text-[#ff3d5a]" aria-hidden />
          <span className="mt-1 block font-display text-4xl leading-none text-paper">{t("~20 min")}</span>
          <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.18em] text-haze">{t("Just your business")}</span>
        </span>
      </motion.div>
    );
  if (n === 3)
    return (
      <div className="w-full max-w-xs rounded-2xl bg-black/45 p-4 ring-1 ring-white/15">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-haze">{t("Between sessions")}</p>
        <ul className="mt-3 space-y-2">
          {["What did you commit to?", "What got done?", "What's stuck?"].map((q, k) => (
            <motion.li key={q} {...v(0.15 + k * 0.15)} className="flex items-center gap-2 rounded-lg bg-white/[0.06] px-3 py-2 text-sm text-paper">
              <span className="grid size-5 place-items-center rounded-full bg-crimson text-white">
                <Check className="size-3" />
              </span>
              {t(q)}
            </motion.li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-haze">{t("Every week, with Sagar's team")}</p>
      </div>
    );
  return (
    <motion.div {...v(0.1)} className="w-full max-w-xs rounded-2xl bg-black/45 p-5 ring-1 ring-white/15">
      <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-haze">
        <ClipboardCheck className="size-4 text-[#ff3d5a]" aria-hidden /> {t("Application")}
      </p>
      <p className="mt-2 font-display text-3xl leading-none text-paper">{t("Read one by one")}</p>
      <ul className="mt-3 space-y-1.5 text-sm text-paper/85">
        {["Business already running", "Ready to share real numbers", "Time for six months"].map((x) => (
          <li key={x} className="flex items-center gap-2">
            <Check className="size-4 text-[#ff3d5a]" aria-hidden /> {t(x)}
          </li>
        ))}
      </ul>
      <p className="mt-3 flex items-center gap-1.5 text-xs text-haze">
        <Users className="size-3.5" aria-hidden /> {t("A small batch, so the one-on-one time is real")}
      </p>
    </motion.div>
  );
}

const partPalettes = [crimson, rose, gold, ember];

function PartCard({ p, i, n, progress, stack }: { p: (typeof parts)[number]; i: number; n: number; progress: MotionValue<number>; stack: boolean }) {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.035]);
  const dim = useTransform(progress, [(i + 0.4) / n, (i + 1) / n], [0, i === n - 1 ? 0 : 0.5]);
  const item = { hidden: { opacity: 0, y: reduced ? 0 : 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } };

  return (
    <li className="lg:sticky" style={{ top: `calc(6.5rem + ${i * 1.4}rem)` }}>
      <motion.article
        aria-labelledby={`mt-part-${p.n}`}
        style={stack ? { scale, transformOrigin: "50% 0%" } : undefined}
        className="relative grid overflow-hidden rounded-2xl bg-[#0b0a0d] ring-1 ring-white/10 lg:h-[min(30rem,calc(100svh-9rem))] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:shadow-[0_-24px_50px_-20px_rgba(0,0,0,0.7)]"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={{ show: { transition: { staggerChildren: reduced ? 0 : 0.08 } } }}
      >
        <div className="relative order-first grid min-h-64 place-items-center overflow-hidden p-6 lg:order-last">
          <PosterBackdrop palette={partPalettes[i]} />
          <div className="relative flex w-full justify-center">
            <PartArt n={p.n} />
          </div>
        </div>
        <div className="flex flex-col p-5 sm:p-7 lg:p-10">
          <motion.p variants={item} className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em] text-[#ff3d5a]">
            <span className="font-display text-3xl leading-none tracking-normal">{String(p.n).padStart(2, "0")}</span>
            <span className="text-haze">{t("of {n}").replace("{n}", String(n).padStart(2, "0"))}</span>
          </motion.p>
          <motion.h3 variants={item} id={`mt-part-${p.n}`} className="mt-4 font-display text-[clamp(2.3rem,4vw,3.6rem)] leading-[0.9] tracking-wide text-paper">
            {t(p.title)}
          </motion.h3>
          <motion.span variants={item} className="mt-4 w-fit rounded-full border border-white/20 px-3 py-1 text-sm text-paper/85">
            {t(p.meta)}
          </motion.span>
          <motion.p variants={item} className="mt-6 max-w-xl border-t border-white/10 pt-5 text-base leading-relaxed text-paper/80">
            {t(p.text)}
          </motion.p>
        </div>
        {stack && <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 z-10 bg-black" />}
      </motion.article>
    </li>
  );
}

export function MTProgram() {
  const { t } = useLanguage();
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start start", "end end"] });
  const desktop = useDesktopLayout();
  const reduced = useReducedMotionPref();
  return (
    <section id="program" aria-label={t("How the program works")} className="scroll-mt-20 pt-24">
      <SectionHeading kicker="How the program works" title="Six Months. A Clear Rhythm." />
      <ol ref={listRef} className="gutter flex flex-col gap-5 lg:gap-[12vh]">
        {parts.map((p, i) => (
          <PartCard key={p.n} p={p} i={i} n={parts.length} progress={scrollYProgress} stack={desktop && !reduced} />
        ))}
      </ol>
    </section>
  );
}
