"use client";

import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import type { Course } from "./data";
import { EASE, Tilt } from "./sectionFx";
import { CourseArt } from "./CoursePoster";
import { useLanguage } from "@/app/i18n";

export default function CourseCard({ course, index }: { course: Course; index: number }) {
  const { t } = useLanguage();
  return (
    <motion.article
      className="w-[84vw] shrink-0 snap-start sm:w-[62vw] lg:w-[46vw] xl:w-[42vw]"
      initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px -10% 0px 0px" }}
      transition={{ duration: 0.9, delay: index * 0.08, ease: EASE }}
    >
      <Tilt max={5} className="group rounded-2xl">
        <Link
          href={course.href}
          draggable={false}
          data-cursor="view"
          aria-label={`${t(course.title)}: ${t("View Course")}`}
          className="relative block aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/10 transition duration-500 group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] group-hover:ring-white/25 sm:aspect-[16/12] lg:aspect-auto lg:h-[66vh]"
        >
          <div className="absolute inset-0 overflow-hidden rounded-2xl">
            <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]">
              <CourseArt course={course} />
            </div>
          </div>

          <div className="absolute left-5 top-5 flex items-center gap-2 sm:left-7 sm:top-7">
            <span className="font-display text-xl leading-none text-crimson-2">S</span>
            <span className="text-[10px] font-bold tracking-[0.34em] text-paper/80">{t("ORIGINAL")}</span>
          </div>
          <span className="absolute right-5 top-5 rounded border border-white/30 px-1.5 py-px text-[10px] font-bold text-paper sm:right-7 sm:top-7">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 [transform:translateZ(40px)]">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-haze">{t("Course")}</p>
            <h3 className="font-display text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.88] tracking-wide text-paper">
              {t(course.title)}
            </h3>
            <p className="mt-3 max-w-md text-base leading-relaxed text-paper/75">{t(course.logline)}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="flex min-h-11 items-center gap-2 rounded-md bg-paper px-5 text-sm font-bold text-[#0b0a0d] transition group-hover:bg-white">
                ▶ {t("View Course")}
              </span>
              <span className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-paper">{course.price}</span>
                {course.mrp && <s className="text-sm text-haze">{course.mrp}</s>}
              </span>
              {course.badge && (
                <span className="rounded-full border border-white/25 bg-black/40 px-3 py-1 text-[11px] font-semibold text-paper backdrop-blur">{t(course.badge)}</span>
              )}
            </div>
          </div>
        </Link>
      </Tilt>
    </motion.article>
  );
}
