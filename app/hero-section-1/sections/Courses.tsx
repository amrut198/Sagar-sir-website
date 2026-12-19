"use client";

import Image from "next/image";
import Link from "next/link";
import { courses, coursesIntro, type Course } from "../../hero-section-2/sections/data";
import { RedButton, Reveal, SectionTitle } from "./ui";
import { useLanguage } from "../../i18n";

const fallback: Record<string, { src: string; position: string }> = {
  "business-canvas": { src: "/images/sagar-sb3.png", position: "50% 25%" },
  "linkedin-growth": { src: "/images/sagar-portrait.png", position: "50% 0%" },
};

function photoFor(c: Course) {
  if (c.image) return { src: c.image.src, position: "50% 30%" };
  return fallback[c.id] ?? { src: "/images/sagar-portrait.png", position: "50% 0%" };
}

export default function Courses() {
  const { t } = useLanguage();
  return (
    <section id="courses" className="mx-auto max-w-[1560px] px-[clamp(20px,3.7vw,58px)] pt-16">
      <SectionTitle
        index="05"
        label={t("Courses")}
        title={t("Our Courses")}
        aside={
          <div className="max-w-md">
            <p className="text-ash">{t(coursesIntro)}</p>
            <div className="mt-6">
              <RedButton href="/all-courses">{t("All Courses")}</RedButton>
            </div>
          </div>
        }
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((c, i) => (
          <Reveal key={c.id} delay={(i % 3) * 0.08} className={i === 0 ? "md:col-span-2" : ""}>
            <CourseCard course={c} index={i} featured={i === 0} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function CourseCard({ course, index, featured }: { course: Course; index: number; featured: boolean }) {
  const { t } = useLanguage();
  const photo = photoFor(course);
  return (
    <Link
      href={course.href}
      className="group relative flex h-full flex-col overflow-hidden rounded-[4px] bg-coal-2 ring-1 ring-white/10 transition hover:ring-white/20"
    >
      <div className={`relative overflow-hidden ${featured ? "aspect-[16/9] lg:aspect-[16/8]" : "aspect-[4/3]"}`}>
        <Image
          src={photo.src}
          alt=""
          fill
          sizes={featured ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          style={{ objectPosition: photo.position }}
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-coal-2 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-[4px] bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000)] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-bone">
          {t("Course")} {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className={`flex flex-1 flex-col p-6 ${featured ? "sm:p-8" : ""}`}>
        <h3 className={`font-display uppercase leading-[0.95] text-bone ${featured ? "text-[clamp(2.2rem,4vw,3.4rem)]" : "text-[2rem]"}`}>{t(course.title)}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-ash">{t(course.logline)}</p>
        <ul className={`mt-5 space-y-2.5 ${featured ? "sm:grid sm:grid-cols-3 sm:gap-5 sm:space-y-0" : ""}`}>
          {course.bullets.map((b) => (
            <li key={b} className="flex gap-3 text-sm leading-snug text-bone/85">
              <span aria-hidden className="mt-1.5 size-1.5 shrink-0 bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000)]" />
              {t(b)}
            </li>
          ))}
        </ul>
        <span className="mt-auto pt-7 text-sm font-bold uppercase tracking-[0.18em] text-crimson-2">
          {t("View course")} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
        </span>
      </div>

      <span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000)] transition-transform duration-500 ease-out group-hover:scale-x-100" />
    </Link>
  );
}
