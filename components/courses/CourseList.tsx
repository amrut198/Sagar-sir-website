"use client";

import { useRef } from "react";
import Link from "@/components/shared/SiteLink";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowRight, Check, CircleAlert } from "lucide-react";
import { CourseArt } from "@/components/home/sections/CoursePoster";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { useDesktopLayout } from "@/components/home/fx";
import { courseDetails, type CourseDetail } from "./data";

const reveal = (reduced: boolean) => ({
  hidden: { opacity: 0, y: reduced ? 0 : 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
});

function CourseCard({ d, i, n, progress, stack, reduced }: { d: CourseDetail; i: number; n: number; progress: MotionValue<number>; stack: boolean; reduced: boolean }) {
  const { t } = useLanguage();
  const c = d.course;
  const bundle = c.id === "ultimate-bundle";
  const last = i === n - 1;
  // Each card shrinks a little more for every card that lands on top of it, and dims as the next one arrives.
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.035]);
  const dim = useTransform(progress, [(i + 0.4) / n, (i + 1) / n], [0, last ? 0 : 0.5]);
  const item = reveal(reduced);

  return (
    <li className="lg:sticky" style={{ top: `calc(6.5rem + ${i * 1.4}rem)` }}>
      <motion.article
        aria-labelledby={`course-${c.id}`}
        style={stack ? { scale, transformOrigin: "50% 0%" } : undefined}
        className={`relative grid overflow-hidden rounded-2xl bg-[#0b0a0d] ring-1 lg:h-[min(39rem,calc(100svh-9rem))] xl:h-[min(34rem,calc(100svh-9rem))] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:shadow-[0_-24px_50px_-20px_rgba(0,0,0,0.7)] light:lg:shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.25)] ${
          bundle ? "ring-crimson/60" : "ring-white/10"
        }`}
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
          {c.badge && (
            <motion.span
              variants={item}
              className="absolute bottom-4 left-4 rounded-full border border-white/25 bg-black/50 px-3 py-1 text-[11px] font-semibold text-paper backdrop-blur sm:bottom-5 sm:left-5"
            >
              {t(c.badge)}
            </motion.span>
          )}
        </div>

        <div className="flex flex-col p-5 sm:p-7 lg:p-10">
          <motion.p variants={item} className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em] text-[#ff3d5a]">
            <span className="font-display text-3xl leading-none tracking-normal">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-haze">{t("of {n}").replace("{n}", String(n).padStart(2, "0"))}</span>
          </motion.p>
          <motion.h3 variants={item} id={`course-${c.id}`} className="mt-4 font-display text-[clamp(2.3rem,4vw,3.6rem)] leading-[0.9] tracking-wide text-paper">
            {t(d.name)}
          </motion.h3>

          <motion.div variants={item} className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-paper">{c.price}</span>
              {c.mrp && (
                <s className="text-sm text-haze">
                  <span className="sr-only">{t("List price")} </span>
                  {c.mrp}
                </s>
              )}
            </span>
            <ul className="flex flex-wrap gap-2">
              {d.meta.map((m) => (
                <li key={m} className="rounded-full border border-white/20 px-3 py-1 text-sm text-paper/85">
                  {t(m)}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={item} className="mt-6 grid gap-5 sm:grid-cols-2 sm:gap-6">
            <div className="border-t border-white/10 pt-4">
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-haze">
                <CircleAlert className="size-4 text-[#ff3d5a]" aria-hidden /> {t("The problem it solves")}
              </p>
              <p className="mt-2 text-base leading-relaxed text-paper">{t(d.problem)}</p>
            </div>
            <div className="border-t border-white/10 pt-4">
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-haze">
                <Check className="size-4 text-[#ff3d5a]" aria-hidden /> {t(d.outcome.label)}
              </p>
              <p className="mt-2 text-base leading-relaxed text-paper/75">{t(d.outcome.text)}</p>
            </div>
          </motion.div>

          {d.note && (
            <motion.p variants={item} className="mt-5 text-base font-semibold text-[#ff6b80]">
              {t(d.note)}
            </motion.p>
          )}

          <motion.div variants={item} className="mt-auto pt-7">
            <Link
              href={c.href}
              className="group/cta inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep"
            >
              {t(d.cta).toUpperCase()} <ArrowRight className="size-4 transition-transform group-hover/cta:translate-x-1" aria-hidden />
              <span className="sr-only">: {t(c.title)}</span>
            </Link>
          </motion.div>
        </div>

        {stack && <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 z-10 bg-black" />}
      </motion.article>
    </li>
  );
}

/* Each course is a full-width card. On desktop the cards stick under the header and stack as you scroll. */
export default function CourseList() {
  const { t } = useLanguage();
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start start", "end end"] });
  const desktop = useDesktopLayout();
  const reduced = useReducedMotionPref();
  const n = courseDetails.length;

  return (
    <section id="all-courses" aria-label={t("The courses")} className="scroll-mt-20 pt-16">
      <SectionHeading kicker="5 courses, 5 problems" title="The Courses" />

      <ol ref={listRef} className="gutter flex flex-col gap-5 lg:gap-[12vh]">
        {courseDetails.map((d, i) => (
          <CourseCard key={d.course.id} d={d} i={i} n={n} progress={scrollYProgress} stack={desktop && !reduced} reduced={reduced} />
        ))}
      </ol>
    </section>
  );
}
