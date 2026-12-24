"use client";

import Breadcrumb from "@/components/shared/Breadcrumb";
import { useEffect, useRef } from "react";
import Link from "@/components/shared/SiteLink";
import { animate, motion, useInView, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowDown, ArrowRight, Check, CircleAlert, Hammer, LayoutGrid, Megaphone, X } from "lucide-react";
import { courses } from "@/components/home/sections/data";
import { CourseArt } from "@/components/home/sections/CoursePoster";
import { EASE, Magnetic, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { useDesktopLayout } from "@/components/home/fx";
import { courseDetails } from "@/components/courses/data";
import { oneFix, price, story, trio, ubEnrolUrl, ubHero, ubWhy } from "./bundle";

export const byId = (id: string) => courses.find((c) => c.id === id)!;
const bundle = byId("ultimate-bundle");
export const trioIcons = [LayoutGrid, Hammer, Megaphone];
const rupee = (n: number) => "₹" + n.toLocaleString("en-IN");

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

/* Counts up when it scrolls into view. The real value is in the HTML, so it shows without JavaScript or with reduced motion. */
function CountUp({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const on = useInView(ref, { once: true });
  const reduced = useReducedMotionPref();
  const format = (v: number) => prefix + Math.round(v).toLocaleString("en-IN") + suffix;

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || !on) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = format(v);
      },
    });
    return () => {
      controls.stop();
      el.textContent = format(value);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on, reduced, value, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      {format(value)}
    </span>
  );
}

function PosterFace({ id, sizes }: { id: string; sizes: string }) {
  const { t } = useLanguage();
  return (
    <>
      <div className="absolute inset-0">
        <CourseArt course={byId(id)} sizes={sizes} />
      </div>
      <div className="absolute left-4 top-4 flex items-center gap-2">
        <span className="font-display text-lg leading-none text-[#ff3d5a]">S</span>
        <span className="text-[9px] font-bold tracking-[0.34em] text-paper/80">{t("ORIGINAL")}</span>
      </div>
    </>
  );
}

/* 1. Hero: the promise on the left; the three course posters fan out, then a price card lands on top. */
export function UBHero() {
  const reduced = useReducedMotionPref();
  const { lang, t } = useLanguage();
  const load = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: d, ease: EASE } });
  const fan = [
    { x: -70, r: -9 },
    { x: 0, r: 0 },
    { x: 70, r: 9 },
  ];

  return (
    <section aria-labelledby="ub-title" className="relative isolate overflow-hidden pb-16 pt-28">
      <div className="gutter grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div className="min-w-0">
          <Breadcrumb parent={{ name: "Courses", path: "/courses" }} here="Ultimate Business Bundle" />
          <motion.p {...load(0)} lang={lang} className="flex items-center gap-3 text-sm font-semibold text-crimson-2">
            <span className="h-px w-8 shrink-0 bg-crimson-2" />
            {lang === "mr" ? ubHero.kickerMr : ubHero.kickerEn}
          </motion.p>
          <motion.h1 {...load(0.08)} id="ub-title" className="mt-5 font-display text-[clamp(2.9rem,6.6vw,6.2rem)] leading-[0.88] tracking-wide text-bone">
            {t(ubHero.title)} <span className="font-serif text-[0.62em] normal-case italic leading-[1.05] tracking-normal text-crimson-2">{t(ubHero.accent)}</span>
          </motion.h1>
          <motion.p {...load(0.16)} className="mt-4 max-w-2xl text-base leading-relaxed text-bone/80 sm:text-lg">
            {t(ubHero.sub)}
          </motion.p>
          <motion.div {...load(0.24)} className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Magnetic>
              <a
                href={ubEnrolUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sb-slide-btn shine-sweep group inline-flex min-h-12 items-center gap-2 overflow-hidden rounded-full px-7 text-sm font-bold tracking-[0.12em] text-white lg:shadow-[0_0_40px_rgba(229,19,43,0.4)]"
              >
                ▶ {t("GET THE BUNDLE FOR {price}").replace("{price}", bundle.price)}
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </Magnetic>
            <a href="#included" className="inline-flex items-center gap-1.5 text-sm font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 hover:text-crimson-2">
              {t("See what's included")} <ArrowDown className="size-4" aria-hidden />
            </a>
          </motion.div>
          <motion.dl {...load(0.32)} className="mt-8 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-xl bg-veil/10">
            {[
              ["3", "Courses"],
              [bundle.price, t("One payment, list {price}").replace("{price}", bundle.mrp!)],
              ["5", "Working documents"],
            ].map(([n, l]) => (
              <div key={l} className="flex flex-col-reverse bg-ink-2 p-4 sm:p-5">
                <dt className="mt-2 text-[10px] font-bold uppercase leading-snug tracking-[0.2em] text-smoke">{t(l)}</dt>
                <dd className="font-display text-3xl leading-none tracking-wide text-bone sm:text-4xl">{n}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="relative mx-auto w-full max-w-[17rem] pb-[5.5rem] sm:max-w-xs lg:max-w-sm">
          <div aria-hidden className="absolute -inset-16 -z-10 hidden rounded-full bg-[radial-gradient(closest-side,rgba(229,19,43,0.26),transparent)] lg:block light:opacity-40" />
          <div className="relative aspect-[3/4]">
            {trio.map((part, i) => (
              <motion.div
                key={part.id}
                aria-hidden={i !== 1}
                className="absolute inset-0 overflow-hidden rounded-2xl ring-1 ring-white/15 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]"
                style={{ zIndex: i === 1 ? 2 : 1 }}
                initial={{ x: 0, rotate: 0, scale: 0.9, opacity: reduced ? 1 : 0 }}
                animate={{ x: fan[i].x, rotate: fan[i].r, scale: i === 1 ? 1 : 0.88, opacity: 1 }}
                transition={{ duration: reduced ? 0 : 1.1, delay: reduced ? 0 : 0.3 + i * 0.12, ease: EASE }}
              >
                <PosterFace id={part.id} sizes="(max-width: 1024px) 70vw, 26vw" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-haze">
                    {t("Step")} {i + 1} · {t(part.short)}
                  </p>
                  <p className="font-display text-2xl leading-none tracking-wide text-paper">{t(byId(part.id).title)}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div
            className="absolute bottom-0 left-1/2 z-10 w-[115%] -translate-x-1/2 rounded-2xl bg-[#121016]/95 p-4 ring-1 ring-white/15 shadow-[0_24px_48px_-20px_rgba(0,0,0,0.9)] backdrop-blur"
            initial={{ opacity: 0, y: reduced ? 0 : 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: reduced ? 0 : 1.2, ease: EASE }}
          >
            <div className="flex items-center justify-between gap-3">
              <span>
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-haze">{t("3-in-1 bundle")}</span>
                <span className="block font-display text-4xl leading-none text-paper">{bundle.price}</span>
              </span>
              <span className="text-right">
                <span className="block text-xs text-haze line-through">{t("{price} separately").replace("{price}", rupee(price.separate))}</span>
                <span className="mt-1 inline-block rounded-full bg-crimson px-2.5 py-1 text-xs font-bold text-white">{t("Save {price}").replace("{price}", rupee(price.save))}</span>
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* 2. Why these three: each gap card points to the course that closes it. */
export function UBGaps() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Why these three courses")}>
      <SectionHeading kicker="Why these three" title={ubWhy.title} aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t(ubWhy.intro)}</p>} />
      <div className="gutter">
        <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {trio.map((part, i) => {
            const Icon = trioIcons[i];
            const c = byId(part.id);
            return (
              <motion.li key={part.id} {...rise(i * 0.12, 36)} className="flex flex-col overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-veil/10">
                <div className="p-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-crimson-2">{t("Gap")} {i + 1}</p>
                  <h3 className="mt-2 font-display text-[2rem] leading-[0.95] tracking-wide text-bone">{t(part.gap)}</h3>
                  <p className="mt-2 text-base leading-relaxed text-mist">{t(part.gapText)}</p>
                </div>
                <div className="relative mt-auto flex items-center gap-3 border-t border-veil/10 bg-veil/[0.03] p-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-crimson text-white">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">{t("Closed by")}</span>
                    <span className="block font-semibold text-bone">{t(c.title)}</span>
                  </span>
                  <Link href={c.href} aria-label={t(c.title)} className="grid size-10 place-items-center rounded-full border border-veil/25 text-bone transition hover:border-crimson-2 hover:text-crimson-2">
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </motion.li>
            );
          })}
        </ol>
        <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-veil/10 sm:grid-cols-4">
          {[
            [5000, "+", "Learners and entrepreneurs"],
            [100, "+", "Comsense clients"],
            [5, "", "Countries"],
            [10, " yrs", "With IBM abroad"],
          ].map(([n, s, l]) => (
            <div key={l as string} className="flex flex-col-reverse bg-ink-2 p-5">
              <dt className="mt-2 text-[10px] font-bold uppercase tracking-[0.22em] text-smoke">{t(l as string)}</dt>
              <dd className="font-display text-4xl leading-none text-bone">
                <CountUp value={n as number} suffix={t(s as string)} />
              </dd>
            </div>
          ))}
        </dl>
        <motion.p {...rise(0.1)} className="mt-6 font-serif text-xl italic text-bone">
          {t(ubWhy.close)}
        </motion.p>
      </div>
    </section>
  );
}

/* 3. Fixing one gap: three cards, each with the three pieces shown and the missing one broken. */
export function UBOneFix() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section aria-label={t("Why fixing one gap is not enough")} className="pt-24">
      <SectionHeading kicker="The problem with fixing one thing" title="Fixing Only One Gap Often Moves the Problem" />
      <ol className="gutter grid grid-cols-1 gap-4 md:grid-cols-3">
        {oneFix.map((f, i) => (
          <motion.li key={f.title} {...rise(i * 0.12, 36)} className="rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10">
            <div aria-hidden className="flex items-center gap-2">
              {trio.map((part, k) => {
                const ok = f.has.includes(k);
                const Icon = trioIcons[k];
                return (
                  <motion.span
                    key={part.id}
                    className={`flex flex-1 flex-col items-center gap-1.5 rounded-xl px-2 py-3 text-[11px] font-semibold ${ok ? "bg-crimson-2/15 text-bone ring-1 ring-crimson-2/30" : "border border-dashed border-veil/30 text-smoke"}`}
                    initial={{ opacity: 0, scale: reduced ? 1 : 0.8 }}
                    whileInView={{ opacity: ok ? 1 : 0.7, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: reduced ? 0 : 0.2 + k * 0.12, ease: EASE }}
                  >
                    {ok ? <Icon className="size-4 text-crimson-2" /> : <X className="size-4" />}
                    {t(part.short)}
                  </motion.span>
                );
              })}
            </div>
            <h3 className="mt-5 font-display text-[1.9rem] leading-[0.95] tracking-wide text-bone">{t(f.title)}</h3>
            <p className="mt-2 text-base leading-relaxed text-mist">{t(f.text)}</p>
          </motion.li>
        ))}
      </ol>
      <p className="gutter mt-6 text-base text-bone/85">{t("That is why these three are sold together, and why the order you take them in matters.")}</p>
    </section>
  );
}

/* 4. What's included: the three courses as stacking cards, the same as the courses page. On desktop they pin under the header and stack as you scroll. */
function IncludedCard({ i, n, progress, stack }: { i: number; n: number; progress: MotionValue<number>; stack: boolean }) {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const part = trio[i];
  const c = byId(part.id);
  const meta = courseDetails.find((d) => d.course.id === part.id)?.meta ?? [];
  const last = i === n - 1;
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.035]);
  const dim = useTransform(progress, [(i + 0.4) / n, (i + 1) / n], [0, last ? 0 : 0.5]);
  const item = { hidden: { opacity: 0, y: reduced ? 0 : 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } };

  return (
    <li className="lg:sticky" style={{ top: `calc(6.5rem + ${i * 1.4}rem)` }}>
      <motion.article
        aria-labelledby={`ub-course-${part.id}`}
        style={stack ? { scale, transformOrigin: "50% 0%" } : undefined}
        className="relative grid overflow-hidden rounded-2xl bg-[#0b0a0d] ring-1 ring-white/10 lg:h-[min(34rem,calc(100svh-9rem))] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:shadow-[0_-24px_50px_-20px_rgba(0,0,0,0.7)] light:lg:shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.25)]"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={{ show: { transition: { staggerChildren: reduced ? 0 : 0.08 } } }}
      >
        <div className="relative order-first aspect-[16/10] overflow-hidden lg:order-last lg:aspect-auto">
          <motion.div
            className="absolute inset-0"
            variants={{ hidden: { scale: reduced ? 1 : 1.15, opacity: reduced ? 1 : 0.4 }, show: { scale: 1, opacity: 1, transition: { duration: 1.4, ease: EASE } } }}
          >
            <CourseArt course={c} sizes="(max-width: 1024px) 92vw, 40vw" />
          </motion.div>
          <div className="absolute left-4 top-4 flex items-center gap-2 sm:left-5 sm:top-5">
            <span className="font-display text-xl leading-none text-[#ff3d5a]">S</span>
            <span className="text-[10px] font-bold tracking-[0.34em] text-paper/80">{t("ORIGINAL")}</span>
          </div>
          <motion.span variants={item} className="absolute bottom-4 left-4 rounded-full border border-white/25 bg-black/50 px-3 py-1 text-[11px] font-semibold text-paper backdrop-blur sm:bottom-5 sm:left-5">
            {t("Step")} {i + 1} · {t(part.short)}
          </motion.span>
        </div>

        <div className="flex flex-col p-5 sm:p-7 lg:p-10">
          <motion.p variants={item} className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em] text-[#ff3d5a]">
            <span className="font-display text-3xl leading-none tracking-normal">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-haze">{t("of {n}").replace("{n}", String(n).padStart(2, "0"))}</span>
          </motion.p>
          <motion.h3 variants={item} id={`ub-course-${part.id}`} className="mt-4 font-display text-[clamp(2.3rem,4vw,3.6rem)] leading-[0.9] tracking-wide text-paper">
            {t(c.title)}
          </motion.h3>

          <motion.div variants={item} className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-paper">{c.price}</span>
              <span className="text-sm text-haze">{t("on its own")}</span>
            </span>
            <ul className="flex flex-wrap gap-2">
              {meta.map((m) => (
                <li key={m} className="rounded-full border border-white/20 px-3 py-1 text-sm text-paper/85">
                  {t(m)}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={item} className="mt-6 grid gap-5 sm:grid-cols-2 sm:gap-6">
            <div className="border-t border-white/10 pt-4">
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-haze">
                <CircleAlert className="size-4 text-[#ff3d5a]" aria-hidden /> {t("The gap it closes")}
              </p>
              <p className="mt-2 text-base font-semibold text-paper">{t(part.gap)}</p>
              <p className="mt-1 text-sm leading-relaxed text-paper/75">{t(part.gapText)}</p>
            </div>
            <div className="border-t border-white/10 pt-4">
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-haze">
                <Check className="size-4 text-[#ff3d5a]" aria-hidden /> {t("Its job in the bundle")}
              </p>
              <p className="mt-2 text-base leading-relaxed text-paper/75">{t(part.job)}</p>
            </div>
          </motion.div>

          <motion.div variants={item} className="mt-auto pt-7">
            <Link
              href={c.href}
              className="group/cta inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep"
            >
              {t("FULL DETAILS")} <ArrowRight className="size-4 transition-transform group-hover/cta:translate-x-1" aria-hidden />
              <span className="sr-only">: {t(c.title)}</span>
            </Link>
          </motion.div>
        </div>

        {stack && <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 z-10 bg-black" />}
      </motion.article>
    </li>
  );
}

export function UBIncluded() {
  const { t } = useLanguage();
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start start", "end end"] });
  const desktop = useDesktopLayout();
  const reduced = useReducedMotionPref();

  return (
    <section id="included" aria-label={t("What's included")} className="scroll-mt-20 pt-24">
      <SectionHeading kicker="3 courses, 3 gaps" title="What's Included" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Each course page explains its modules in detail. This page focuses on how the three work together, in this order.")}</p>} />
      <ol ref={listRef} className="gutter flex flex-col gap-5 lg:gap-[12vh]">
        {trio.map((part, i) => (
          <IncludedCard key={part.id} i={i} n={trio.length} progress={scrollYProgress} stack={desktop && !reduced} />
        ))}
      </ol>
    </section>
  );
}

/* 5. The price, plainly: the three single prices stack into one bar; the bundle bar is shorter, and the gap is the saving. */
export function UBPrice() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { once: true, margin: "-15% 0px" });
  const parts = [
    { id: "business-1", v: 999 },
    { id: "sales-marketing", v: 2999 },
    { id: "business-canvas", v: 499 },
  ];
  const pct = (v: number) => `${(v / price.separate) * 100}%`;

  return (
    <section aria-label={t("The price")} className="pt-24">
      <SectionHeading kicker="The price, plainly" title="Three Courses, One Price" />
      <div ref={ref} className="gutter">
        <div className="rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 sm:p-8">
          <p className="flex items-baseline justify-between text-sm text-mist">
            <span className="font-semibold text-bone">{t("Bought one by one")}</span>
            <span className="font-display text-3xl text-bone/70 line-through decoration-crimson-2">{rupee(price.separate)}</span>
          </p>
          <div className="mt-3 flex h-14 overflow-hidden rounded-xl bg-veil/[0.05]">
            {parts.map((p, i) => (
              <motion.span
                key={p.id}
                className={`flex items-center justify-center border-r-2 border-ink-2 text-xs font-bold text-white last:border-r-0 ${["bg-veil/40", "bg-veil/30", "bg-veil/20"][i]}`}
                style={{ width: pct(p.v) }}
                initial={{ opacity: reduced ? 1 : 0, scaleX: reduced ? 1 : 0.4 }}
                animate={on ? { opacity: 1, scaleX: 1 } : undefined}
                transition={{ duration: 0.6, delay: reduced ? 0 : i * 0.2, ease: EASE }}
              >
                <span className="hidden px-1 text-center leading-tight text-bone lg:block">
                  {t(byId(p.id).title)} <span className="block">{rupee(p.v)}</span>
                </span>
                <span className="px-1 text-bone lg:hidden">{i + 1}</span>
              </motion.span>
            ))}
          </div>
          <ol className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-mist lg:hidden">
            {parts.map((p, i) => (
              <li key={p.id}>
                {i + 1}. {t(byId(p.id).title)} {rupee(p.v)}
              </li>
            ))}
          </ol>

          <p className="mt-8 flex items-baseline justify-between text-sm text-mist">
            <span className="font-semibold text-bone">{t("The bundle")}</span>
            <span className="font-display text-5xl text-crimson-2">{rupee(price.bundle)}</span>
          </p>
          <div className="mt-3 flex h-14 overflow-hidden rounded-xl bg-veil/[0.05]">
            <motion.span
              className="flex origin-left items-center rounded-l-xl bg-crimson px-3 text-xs font-bold text-white sm:px-4 sm:text-sm"
              style={{ width: pct(price.bundle) }}
              initial={{ scaleX: reduced ? 1 : 0 }}
              animate={on ? { scaleX: 1 } : undefined}
              transition={{ duration: 0.9, delay: reduced ? 0 : 0.7, ease: EASE }}
            >
              {t("All three courses")}
            </motion.span>
            <motion.span
              className="flex flex-1 items-center justify-center gap-0.5 whitespace-nowrap border-2 border-dashed border-crimson-2/60 text-xs font-bold sm:text-sm text-crimson-2"
              initial={{ opacity: reduced ? 1 : 0 }}
              animate={on ? { opacity: 1 } : undefined}
              transition={{ duration: 0.5, delay: reduced ? 0 : 1.5 }}
            >
              <span className="hidden sm:inline">{t("You save")}</span>
              <span className="sm:hidden" aria-hidden>−</span>
              <span className="sr-only sm:hidden">{t("You save")}</span>
              <CountUp value={price.save} prefix="₹" />
            </motion.span>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-mist">
            {t("The saving is against today's single-course prices. The {price} shown on the course platform is the bundle's own list price.").replace("{price}", price.list)}
          </p>
        </div>
        <p className="mt-4 text-sm text-mist">{t(price.book)}</p>
      </div>
    </section>
  );
}

/* 6. Pooja's story: one business through the three courses, each step ending in what she decided. */
export function UBStory() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section aria-label={t("How the three connect")} className="pt-24">
      <SectionHeading kicker="How the three connect" title="One Business, Start to Finish" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t(story.intro)}</p>} />
      <div className="gutter">
        <ol className="relative grid grid-cols-1 gap-4 lg:grid-cols-3">
          <motion.span
            aria-hidden
            className="absolute left-8 right-8 top-8 hidden h-0.5 origin-left bg-crimson-2/50 lg:block"
            initial={{ scaleX: reduced ? 1 : 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1.4, ease: EASE }}
          />
          {story.steps.map((s, i) => {
            const Icon = trioIcons[i];
            return (
              <motion.li key={s.course} {...rise(0.2 + i * 0.2, 30)} className="relative flex flex-col rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10">
                <span className="relative z-10 flex items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-full bg-crimson text-white ring-4 ring-ink">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-smoke">{t("Step")} {i + 1}</span>
                    <span className="block font-semibold text-bone">{t(byId(s.course).title)}</span>
                  </span>
                </span>
                <p className="mt-5 text-base leading-relaxed text-bone/85">{t(s.text)}</p>
                <ul className="mt-auto space-y-2 pt-5">
                  {s.found.map((f) => (
                    <li key={f} className="flex items-start gap-2 rounded-lg bg-crimson-2/[0.08] px-3 py-2 text-sm font-semibold text-bone ring-1 ring-crimson-2/20">
                      <Check className="mt-0.5 size-4 shrink-0 text-crimson-2" aria-hidden /> {t(f)}
                    </li>
                  ))}
                </ul>
              </motion.li>
            );
          })}
        </ol>
        <motion.p {...rise(0.1)} className="mt-6 font-serif text-xl italic text-bone">
          {t(story.close)}
        </motion.p>
      </div>
    </section>
  );
}
