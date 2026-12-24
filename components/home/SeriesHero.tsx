"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowRight, Info, MapPin, Plus } from "lucide-react";
import { floating, profile, stats } from "./data";
import { EASE, Magnetic, Particles, useDesktopLayout, useFinePointer, useReducedMotionPref } from "./fx";
import { useLanguage } from "@/app/i18n";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } } };
const item = {
  hidden: { opacity: 0, y: 28, filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: EASE } },
};
const letters = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.35 } },
};
const letter = {
  hidden: { y: "110%", opacity: 0, rotateX: -70, filter: "blur(12px)" },
  show: { y: "0%", opacity: 1, rotateX: 0, filter: "blur(0px)", transition: { duration: 1.1, ease: EASE } },
};

export default function SeriesHero() {
  const ref = useRef<HTMLElement>(null);
  const fine = useFinePointer();
  const desktop = useDesktopLayout();
  const { t } = useLanguage();
  const first = t(profile.firstName);
  // Marathi letters are joined by a line on top, so the word moves in as one piece.
  const pieces = /[\u0900-\u097f]/.test(first) ? [first] : first.split("");

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const blackout = useTransform(scrollYProgress, [0.35, 1], [0, 1]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 18 });
  const py = useSpring(my, { stiffness: 60, damping: 18 });
  const imgRotY = useTransform(px, [-1, 1], [-4, 4]);
  const imgRotX = useTransform(py, [-1, 1], [3, -3]);
  const imgShiftX = useTransform(px, [-1, 1], [-10, 10]);
  const chipX = useTransform(px, [-1, 1], [18, -18]);
  const chipY = useTransform(py, [-1, 1], [12, -12]);
  const glowX = useTransform(px, [-1, 1], ["-6%", "6%"]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden"
      onPointerMove={(e) => {
        if (!fine) return;
        mx.set((e.clientX / window.innerWidth) * 2 - 1);
        my.set((e.clientY / window.innerHeight) * 2 - 1);
      }}
    >
      <motion.div aria-hidden className="absolute inset-0" style={{ x: glowX }}>
        <motion.div
          className="absolute right-[-10%] top-[-10%] h-[90vh] w-[80vw] rounded-full bg-[radial-gradient(closest-side,rgba(229,19,43,0.38),rgba(229,19,43,0.08)_55%,transparent)] blur-2xl light:bg-[radial-gradient(closest-side,rgba(229,19,43,0.10),rgba(229,19,43,0.02)_55%,transparent)] lg:right-[-4%] lg:w-[60vw]"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: [0, 1, 0.75, 1], scale: 1 }}
          transition={{ duration: 2.2, ease: EASE }}
        />
        <div className="absolute bottom-[-20%] left-[-10%] h-[70vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(90,20,120,0.25),transparent)] blur-2xl light:bg-[radial-gradient(closest-side,rgba(90,20,120,0.06),transparent)]" />
      </motion.div>
      <Particles className="z-[1]" />
      <div aria-hidden className="absolute inset-0 z-[1] overflow-hidden">
        <span className="light-streak left-[40%] top-[22%] w-[50vw]" style={{ animationDelay: "1.2s" }} />
        <span className="light-streak left-[30%] top-[64%] w-[40vw]" style={{ animationDelay: "3.6s" }} />
        <span className="light-streak left-[55%] top-[44%] w-[30vw]" style={{ animationDelay: "5.2s" }} />
      </div>

      <motion.div
        className="absolute inset-x-0 top-16 z-[2] flex h-[48svh] items-end justify-center lg:bottom-0 lg:left-auto lg:right-[3vw] lg:top-20 lg:h-auto lg:w-[54vw] xl:right-[6vw] xl:w-[48vw]"
        style={desktop ? { y: imgY, scale: imgScale, opacity: fade } : undefined}
      >
        <motion.div
          className="relative h-full w-full lg:h-[86vh]"
          style={{ rotateY: imgRotY, rotateX: imgRotX, x: imgShiftX, transformPerspective: 1200 }}
          initial={{ clipPath: "inset(100% -30% -10% -30%)", opacity: 0 }}
          animate={{ clipPath: "inset(-30% -30% -10% -30%)", opacity: 1 }}
          transition={{ duration: 1.6, ease: EASE, delay: 0.1 }}
        >
          <motion.div
            aria-hidden
            className="absolute bottom-[8%] left-1/2 hidden h-[78%] w-[78%] -translate-x-1/2 rounded-full border border-crimson-2/20 shadow-[0_0_120px_rgba(229,19,43,0.35),inset_0_0_80px_rgba(229,19,43,0.18)] light:border-crimson-2/10 light:shadow-[0_0_80px_rgba(229,19,43,0.08),inset_0_0_60px_rgba(229,19,43,0.04)] lg:block"
            animate={{ scale: [1, 1.03, 1], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <Image
            src={profile.portrait.src}
            width={profile.portrait.width}
            height={profile.portrait.height}
            sizes="(max-width: 1024px) 100vw, 54vw"
            quality={90}
            alt={profile.portrait.alt}
            priority
            className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 object-contain object-bottom lg:drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)] light:lg:drop-shadow-[0_24px_40px_rgba(0,0,0,0.12)] [mask-image:linear-gradient(to_bottom,black_55%,transparent_88%)] lg:[mask-image:linear-gradient(to_bottom,black_62%,transparent_97%)]"
          />
          <div aria-hidden className="pointer-events-none absolute inset-y-0 -right-[16vw] left-0 bg-[radial-gradient(60%_50%_at_70%_30%,rgba(255,61,90,0.16),transparent_70%)] mix-blend-screen" />

          {floating.map((f, i) => (
            <FloatChip key={f.text} {...f} text={t(f.text)} sub={t(f.sub)} index={i} mx={chipX} my={chipY} />
          ))}
        </motion.div>
      </motion.div>

      <div aria-hidden className="absolute inset-x-0 top-[34svh] z-[3] h-[28svh] bg-gradient-to-b from-transparent via-ink/85 to-ink lg:hidden" />
      <div aria-hidden className="absolute inset-0 z-[3] hidden bg-[linear-gradient(90deg,var(--color-ink)_0%,color-mix(in_oklab,var(--color-ink)_70%,transparent)_32%,transparent_58%)] lg:block" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 z-[3] h-48 bg-gradient-to-t from-ink to-transparent" />

      <motion.div
        className="gutter relative z-[4] flex min-h-[100svh] flex-col justify-end pb-12 pt-[52svh] sm:pb-20 lg:max-w-[52vw] lg:justify-center lg:pb-0 lg:pt-28"
        style={desktop ? { y: textY, opacity: fade } : undefined}
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.p variants={item} className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson-2 sm:mb-4 sm:text-xs">
          <motion.span
            className="h-px bg-crimson-2"
            initial={{ width: 0 }}
            animate={{ width: 32 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
          />
          {t(profile.kicker)}
        </motion.p>

        <h1 className="font-display leading-[0.82] tracking-[0.02em] text-bone" style={{ fontSize: "clamp(4rem, 12vw, 11rem)" }}>
          <motion.span className="inline-flex [perspective:800px]" variants={letters} aria-hidden>
            {pieces.map((ch, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.04em]">
                <motion.span className="shimmer-text inline-block" variants={letter}>
                  {ch}
                </motion.span>
              </span>
            ))}
          </motion.span>
          <span className="sr-only"> {t("Sagar Babar, Marathi Business Coach")}</span>
        </h1>
        <motion.p variants={item} className="mt-1 text-sm font-bold tracking-[0.62em] text-crimson-2 sm:text-base" aria-hidden>
          {t(profile.lastName)}
        </motion.p>

        <motion.div variants={item} className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-medium text-mist sm:mt-5">
          <span className="rounded border border-veil/25 px-1.5 py-px text-[10px] font-bold tracking-wider text-bone">{profile.badge}</span>
          {profile.meta.map((m, i) => (
            <span key={m} className="flex items-center gap-3">
              {i > 0 && <span className="h-1 w-1 rounded-full bg-smoke" />}
              {i === 1 && <MapPin className="-mr-1.5 size-3.5 text-crimson-2" strokeWidth={2.2} />}
              {t(m)}
            </span>
          ))}
        </motion.div>

        <motion.div variants={item} className="mt-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-bone/90 sm:mt-4 sm:text-xs sm:tracking-[0.34em]">
          <RotatingRole />
        </motion.div>

        <motion.p variants={item} className="mt-3 max-w-xl text-[15px] leading-relaxed text-bone/80 sm:mt-4 sm:text-base">
          {t(profile.intro)}
        </motion.p>

        <motion.div variants={item} className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
          <Magnetic>
            <Link
              href="/courses/business-1.0"
              data-cursor="link"
              className="group flex min-h-12 items-center gap-3 rounded-md bg-bone px-6 py-3 text-[15px] font-bold text-ink transition hover:bg-bone/90 sm:px-8"
            >
              {t("Start with Business 1.0 (₹999)")}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={2.4} />
            </Link>
          </Magnetic>
          <Magnetic>
            <Link
              href="/mentorship"
              className="glass flex min-h-12 items-center gap-3 rounded-md px-6 py-3 text-[15px] font-semibold text-bone transition hover:bg-veil/15 sm:px-8"
            >
              <Plus className="size-4" strokeWidth={2.4} /> {t("Apply for Mentorship")}
            </Link>
          </Magnetic>
          <Link
            href="/about"
            aria-label={t("About Sagar Babar")}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-veil/30 text-bone transition hover:border-bone hover:bg-veil/10"
          >
            <Info className="size-5" strokeWidth={2} />
          </Link>
        </motion.div>

        <motion.ul variants={item} className="mt-7 grid max-w-xl grid-cols-3 border-t border-veil/10 pt-5 sm:mt-10 sm:pt-6">
          {stats.map((s, i) => (
            <li key={s.label} className={i > 0 ? "border-l border-veil/10 pl-4 sm:pl-6" : "pr-4"}>
              <CountUp value={s.value} delay={1.1 + i * 0.12} />
              <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-mist sm:text-[11px]">{t(s.label)}</span>
            </li>
          ))}
        </motion.ul>
      </motion.div>

      <motion.div
        aria-hidden
        className="absolute bottom-6 left-1/2 z-[4] hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
        style={{ opacity: cueOpacity }}
      >
        <motion.span
          className="text-[10px] font-semibold tracking-[0.4em] text-mist"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
        >
          {t("SCROLL")}
        </motion.span>
        <span className="relative h-10 w-px overflow-hidden bg-veil/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-crimson-2"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />
        </span>
      </motion.div>

      <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-[5] bg-ink" style={{ opacity: desktop ? blackout : 0 }} />
    </section>
  );
}

function RotatingRole() {
  const reduced = useReducedMotionPref();
  const { t } = useLanguage();
  const [i, setI] = useState(0);
  const suffix = t("hero.roleSuffix");

  useEffect(() => {
    if (reduced) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2200);
    return () => clearInterval(t);
  }, [reduced]);

  return (
    <>
      <span className="text-bone/60">{t("hero.rolePrefix")}</span>
      <span className="relative inline-flex h-[1.4em] min-w-[14ch] items-center overflow-hidden text-crimson-2">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={profile.roles[i]}
            className="inline-block whitespace-nowrap"
            initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
            animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
            exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            {t(profile.roles[i])}
            {suffix && <span className="text-bone/60"> {suffix}</span>}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="sr-only">{profile.roles.map((r) => t(r)).join(", ")}</span>
    </>
  );
}

function CountUp({ value, delay }: { value: string; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotionPref();

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!el || !match || !inView || reduced) return;
    const target = parseFloat(match[1]);
    const controls = animate(0, target, {
      duration: 1.8,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = Math.round(v) + match[2];
      },
    });
    return () => controls.stop();
  }, [value, delay, inView, reduced]);

  return (
    <span ref={ref} className="block font-display text-4xl leading-none tracking-wide text-bone sm:text-5xl">
      {value}
    </span>
  );
}

function FloatChip({
  text,
  sub,
  pos,
  depth,
  index,
  mx,
  my,
}: {
  text: string;
  sub: string;
  pos: string;
  depth: number;
  index: number;
  mx: MotionValue<number>;
  my: MotionValue<number>;
}) {
  const x = useTransform(mx, (n: number) => n * depth);
  const y = useTransform(my, (n: number) => n * depth);
  return (
    <motion.div
      className={`glass absolute hidden rounded-xl px-4 py-2.5 md:block ${pos}`}
      style={{ x, y }}
      initial={{ opacity: 0, scale: 0.9, filter: "blur(6px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.9, delay: 1.2 + index * 0.18, ease: EASE }}
    >
      <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut" }}>
        <p className="text-sm font-semibold text-bone">{text}</p>
        <p className="text-[10px] uppercase tracking-[0.2em] text-mist">{sub}</p>
      </motion.div>
    </motion.div>
  );
}
