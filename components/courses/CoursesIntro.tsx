"use client";

import { useEffect, useRef } from "react";
import Link from "@/components/shared/SiteLink";
import { animate, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { courses, type Course } from "@/components/home/sections/data";
import { CourseArt } from "@/components/home/sections/CoursePoster";
import { EASE, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";

const byId = (id: string) => courses.find((c) => c.id === id)!;

function PosterFace({ course, sizes }: { course: Course; sizes: string }) {
  const { t } = useLanguage();
  return (
    <>
      <div className="absolute inset-0">
        <CourseArt course={course} sizes={sizes} />
      </div>
      <div className="absolute left-5 top-5 flex items-center gap-2">
        <span className="font-display text-xl leading-none text-crimson-2">S</span>
        <span className="text-[10px] font-bold tracking-[0.34em] text-paper/80">{t("ORIGINAL")}</span>
      </div>
    </>
  );
}

/* Counts up from zero after load. The real value is in the HTML, so it shows without JavaScript or with reduced motion. */
function CountUp({ value, suffix = "", delay }: { value: number; suffix?: string; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotionPref();
  const format = (v: number) => Math.round(v).toLocaleString("en-IN") + suffix;

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    el.textContent = format(0);
    const controls = animate(0, value, {
      duration: 2,
      delay,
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
  }, [reduced, value, suffix, delay]);

  return (
    <span ref={ref} className="tabular-nums">
      {format(value)}
    </span>
  );
}

export default function CoursesIntro() {
  const reduced = useReducedMotionPref();
  const { lang, t } = useLanguage();
  const flagship = byId("business-1");
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <section aria-labelledby="courses-title" className="relative isolate overflow-hidden pb-4 pt-28">
      <div className="gutter grid items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div>
          <motion.p {...rise(0)} lang={lang} className="flex items-center gap-3 text-sm font-semibold text-crimson-2">
            <span className="h-px w-8 shrink-0 bg-crimson-2" />
            {lang === "mr" ? "बिझनेस कोर्स मराठी भाषेत: शिका, लगेच वापरा." : "Business courses in Marathi: learn it, use it right away."}
          </motion.p>

          <motion.h1 {...rise(0.08)} id="courses-title" className="mt-5 font-display text-[clamp(3rem,7vw,6.4rem)] leading-[0.88] tracking-wide text-bone">
            {t("Pick a Business Course in")}{" "}
            <span className="whitespace-nowrap font-serif text-[0.8em] normal-case italic tracking-normal text-crimson-2">{t("simple Marathi")}</span>
          </motion.h1>

          <motion.p {...rise(0.16)} className="mt-6 max-w-2xl text-base leading-relaxed text-bone/80 sm:text-lg">
            {t("Pick the problem that costs you most: starting right, planning clearly, getting customers, or being found by business buyers. You get short lessons, worksheets for your own business, and examples from shops, services and small units across Maharashtra. Courses start at ₹499.")}
          </motion.p>

          <motion.dl {...rise(0.24)} className="mt-7 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-xl bg-veil/10">
            <div className="flex flex-col-reverse bg-ink-2 p-5">
              <dt className="mt-2 text-[10px] font-bold uppercase tracking-[0.24em] text-smoke">{t("Enrolled in Business 1.0 alone")}</dt>
              <dd className="font-display text-4xl leading-none tracking-wide text-bone sm:text-5xl">
                <CountUp value={1698} delay={0.5} />
              </dd>
            </div>
            <div className="flex flex-col-reverse bg-ink-2 p-5">
              <dt className="mt-2 text-[10px] font-bold uppercase tracking-[0.24em] text-smoke">{t("Learners and entrepreneurs")}</dt>
              <dd className="font-display text-4xl leading-none tracking-wide text-bone sm:text-5xl">
                <CountUp value={5000} suffix="+" delay={0.65} />
              </dd>
            </div>
          </motion.dl>

          <motion.div {...rise(0.32)} className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/courses/which-course"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep"
            >
              {t("HELP ME CHOOSE A COURSE")} <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a
              href="#all-courses"
              className="inline-flex min-h-12 items-center rounded-full border border-veil/25 px-7 text-sm font-bold tracking-[0.12em] text-bone transition hover:border-bone hover:bg-veil/10"
            >
              {t("SEE ALL 5 COURSES")}
            </a>
          </motion.div>
        </div>

        {/* A fan of three posters on desktop; the flagship alone on mobile. */}
        <motion.div
          className="relative mx-auto w-full max-w-sm lg:max-w-md"
          initial={{ opacity: 0, scale: reduced ? 1 : 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: EASE }}
        >
          <div aria-hidden className="absolute -inset-12 -z-10 hidden rounded-full bg-[radial-gradient(closest-side,rgba(229,19,43,0.28),transparent)] lg:block light:opacity-40" />
          {["business-canvas", "sales-marketing"].map((id, k) => (
            <motion.div
              key={id}
              aria-hidden
              className="absolute inset-0 hidden overflow-hidden rounded-2xl ring-1 ring-white/10 lg:block"
              initial={{ x: 0, rotate: 0, scale: 0.92, opacity: reduced ? 1 : 0 }}
              animate={{ x: k === 0 ? -56 : 56, rotate: k === 0 ? -7 : 7, scale: 0.92, opacity: 1 }}
              transition={{ duration: reduced ? 0 : 1.1, delay: reduced ? 0 : 0.55, ease: EASE }}
            >
              <PosterFace course={byId(id)} sizes="30vw" />
            </motion.div>
          ))}

          <Link
            href={flagship.href}
            aria-label={`${t(flagship.title)}, ${flagship.price}: ${t("View course")}`}
            className="group relative block aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/15 transition duration-500 hover:ring-white/30 lg:aspect-[3/4]"
          >
            <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]">
              <PosterFace course={flagship} sizes="(max-width: 1024px) 90vw, 32vw" />
            </div>
            {flagship.badge && (
              <span className="absolute right-5 top-5 rounded-full border border-white/25 bg-black/40 px-3 py-1 text-[11px] font-semibold text-paper backdrop-blur">
                {t(flagship.badge)}
              </span>
            )}
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-haze">{t("Start here")}</p>
              <p className="font-display text-[clamp(2.6rem,5vw,3.6rem)] leading-[0.88] tracking-wide text-paper">{t(flagship.title)}</p>
              <p className="mt-2 text-sm leading-relaxed text-paper/75">{t(flagship.logline)}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
                <span className="flex min-h-11 items-center gap-2 rounded-md bg-paper px-5 text-sm font-bold text-[#0b0a0d] transition group-hover:bg-white">▶ {t("View course")}</span>
                <span className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-paper">{flagship.price}</span>
                  {flagship.mrp && <s className="text-sm text-haze">{flagship.mrp}</s>}
                </span>
              </div>
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
