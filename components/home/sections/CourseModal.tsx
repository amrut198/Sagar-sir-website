"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { useLenis } from "lenis/react";
import { ACCESS_URL, courses, type Course } from "./data";
import { EASE, Magnetic } from "./sectionFx";
import { CourseArt } from "./CoursePoster";
import { useLanguage } from "@/app/i18n";

const block = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: EASE } },
};

export default function CourseModal({ course, onClose, onSwitch }: { course: Course; onClose: () => void; onSwitch: (c: Course) => void }) {
  const { t } = useLanguage();
  const lenis = useLenis();
  const scroller = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    lenis?.stop();
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [lenis]);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [course.id]);

  const idx = courses.findIndex((c) => c.id === course.id);
  const prev = courses[(idx - 1 + courses.length) % courses.length];
  const next = courses[(idx + 1) % courses.length];
  const more = courses.filter((c) => c.id !== course.id);

  return (
    <motion.div className="fixed inset-0 z-[140]" role="dialog" aria-modal="true" aria-labelledby={`course-${course.id}-modal`}>
      <motion.div className="absolute inset-0 bg-black/80 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <div ref={scroller} data-lenis-prevent className="absolute inset-0 overflow-y-auto overscroll-contain" onClick={onClose}>
        <motion.div
          className="relative mx-auto min-h-full max-w-5xl bg-ink-2 shadow-2xl sm:my-10 sm:min-h-0 sm:rounded-2xl"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: 30, transition: { duration: 0.3 } }}
        >
          <div className="relative h-[52vh] min-h-[340px] overflow-hidden sm:rounded-t-2xl">
            <motion.div layoutId={`course-art-${course.id}`} className="absolute inset-0" transition={{ duration: 0.7, ease: EASE }}>
              <CourseArt course={course} sizes="(max-width: 1024px) 100vw, 1024px" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/30 to-transparent" />
            <button
              ref={closeBtn}
              type="button"
              onClick={onClose}
              data-cursor="close"
              aria-label={t("Close course")}
              className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-lg text-bone backdrop-blur transition hover:bg-black"
            >
              ✕
            </button>
            <div className="absolute inset-x-0 bottom-0 px-5 pb-6 sm:px-10">
              <motion.p className="mb-2 flex items-center gap-2 text-[11px] font-bold tracking-[0.34em] text-bone/80" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                <span className="font-display text-xl tracking-normal text-crimson-2">S</span> {t("ORIGINAL")}
              </motion.p>
              <motion.h2
                id={`course-${course.id}-modal`}
                layoutId={`course-title-${course.id}`}
                className="font-display text-[clamp(2.8rem,8vw,6rem)] leading-[0.86] tracking-wide text-bone"
                transition={{ duration: 0.7, ease: EASE }}
              >
                {t(course.title)}
              </motion.h2>
            </div>
          </div>

          <motion.div key={course.id} className="px-5 pb-12 sm:px-10" initial="hidden" animate="show" transition={{ staggerChildren: 0.08, delayChildren: 0.25 }}>
            <motion.div variants={block} className="flex flex-wrap items-center gap-x-3 gap-y-2 text-base text-mist">
              <span className="font-semibold text-crimson-2">
                {t("Course")} {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="h-1 w-1 rounded-full bg-smoke" />
              <span>{t("In simple Marathi")}</span>
              <span className="h-1 w-1 rounded-full bg-smoke" />
              <span className="font-semibold text-bone">{course.price}</span>
              {course.mrp && <s>{course.mrp}</s>}
              {course.badge && (
                <>
                  <span className="h-1 w-1 rounded-full bg-smoke" />
                  <span>{t(course.badge)}</span>
                </>
              )}
            </motion.div>

            <motion.p variants={block} className="mt-4 max-w-3xl text-lg leading-relaxed text-bone sm:text-xl">
              {t(course.logline)}
            </motion.p>

            <motion.div variants={block} className="mt-6 flex flex-wrap gap-3">
              <Magnetic>
                <Link
                  href={course.href}
                  data-cursor="link"
                  className="flex min-h-12 items-center gap-2 rounded-md bg-bone px-6 text-[15px] font-bold text-ink transition hover:bg-white"
                >
                  {t("View Course Details")} →
                </Link>
              </Magnetic>
              <Magnetic>
                <a
                  href={ACCESS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="glass flex min-h-12 items-center gap-2 rounded-md px-6 text-[15px] font-semibold text-bone transition hover:bg-white/15"
                >
                  {t("Access Courses")} ↗
                </a>
              </Magnetic>
            </motion.div>

            <motion.section variants={block} className="mt-12">
              <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">{t("What You'll Learn")}</h3>
              <ul className="grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-3">
                {course.bullets.map((b, i) => (
                  <motion.li
                    key={b}
                    className="bg-ink p-5"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.07, duration: 0.5, ease: EASE }}
                  >
                    <p className="font-display text-4xl leading-none" style={{ color: i === 0 ? course.palette.accent : undefined }}>
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-3 flex items-start gap-3 text-base leading-relaxed text-bone/85">
                      <span className="text-crimson-2">✓</span>
                      {t(b)}
                    </p>
                  </motion.li>
                ))}
              </ul>
            </motion.section>

            <motion.div variants={block} className="mt-10 flex items-center justify-between gap-3 border-t border-white/10 pt-6">
              <button
                type="button"
                onClick={() => onSwitch(prev)}
                className="group flex items-center gap-3 text-left text-sm text-mist transition hover:text-bone"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition group-hover:border-bone">‹</span>
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.24em] text-smoke">{t("Previous")}</span>
                  {t(prev.title)}
                </span>
              </button>
              <button
                type="button"
                onClick={() => onSwitch(next)}
                className="group flex items-center gap-3 text-right text-sm text-mist transition hover:text-bone"
              >
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.24em] text-smoke">{t("Next")}</span>
                  {t(next.title)}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition group-hover:border-bone">›</span>
              </button>
            </motion.div>

            <motion.section variants={block} className="mt-14 border-t border-white/10 pt-8">
              <h3 className="mb-4 text-lg font-semibold text-bone">{t("More Courses")}</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {more.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    data-cursor="view"
                    onClick={() => onSwitch(c)}
                    className="group relative aspect-video overflow-hidden rounded-xl text-left ring-1 ring-white/10 transition hover:ring-white/30"
                  >
                    <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                      <CourseArt course={c} sizes="(max-width: 640px) 100vw, 480px" />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-mist">{t("Course")}</p>
                      <p className="font-display text-3xl leading-none tracking-wide text-bone">{t(c.title)}</p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.section>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
