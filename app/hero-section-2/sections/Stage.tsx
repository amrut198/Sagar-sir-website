"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { courses, stage } from "./data";
import { EASE, SectionHeading, Tilt } from "./sectionFx";
import { RailButtons } from "./Rail";
import { useLanguage } from "../../i18n";

const moments = [
  {
    id: "impact-leader",
    laurel: "Impact Leader",
    title: "Top 100 Impact Leader",
    org: "2021",
    detail: "Recognised as one of the Top 100 Impact Leaders of 2021.",
  },
  {
    id: "comsense",
    laurel: "Leadership",
    title: "President & Chief AI Officer",
    org: "Comsense Technologies",
    detail: "Leading innovation and long-term business strategy.",
  },
  {
    id: "learners",
    laurel: "Learners",
    title: "5,000+ Learners Enrolled",
    org: "Sagar Babar Courses",
    detail: "Mentored in practical business skills across every course.",
  },
  {
    id: "reach",
    laurel: "Reach",
    title: "200M+ Professional",
    org: "Across platforms",
    detail: "Carrying the message of building businesses that last.",
  },
  {
    id: "marathi",
    laurel: "First of its kind",
    title: "Only Marathi SME Business Coach",
    org: "Marathi Entrepreneurship",
    detail: "Practical business coaching for founders, in simple Marathi.",
  },
];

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

export default function Stage() {
  const rail = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  return (
    <>
      <SectionHeading kicker={t("Awards season")} title={t("Top Moments")} />

      <div className="gutter grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 [perspective:1400px]">
        {moments.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 50, rotateX: 18 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
          >
            <Tilt max={8} className="group h-full rounded-2xl">
              <article className="relative flex h-full min-h-[340px] flex-col items-center overflow-hidden rounded-2xl bg-[radial-gradient(120%_80%_at_50%_0%,#2a1f10,#0d0b08_60%,#07070a)] px-5 pb-6 pt-8 text-center ring-1 ring-[#d9b46a]/20 transition duration-500 group-hover:ring-[#d9b46a]/60">
                <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d9b46a]/70 to-transparent" />
                <div aria-hidden className="absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[#d9b46a]/10 blur-3xl transition duration-700 group-hover:bg-[#d9b46a]/25" />
                <div className="relative flex items-center gap-1">
                  <Laurel side="l" />
                  <div className="px-1">
                    <p className="text-[9px] font-bold uppercase leading-tight tracking-[0.24em] text-[#d9b46a]">{t(a.laurel)}</p>
                  </div>
                  <Laurel side="r" />
                </div>
                <h3 className="relative mt-6 font-display text-[2.1rem] leading-[0.92] tracking-wide text-bone">{t(a.title)}</h3>
                <p className="relative mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#d9b46a]">{t(a.org)}</p>
                <p className="relative mt-4 text-[13px] leading-relaxed text-bone/70">{t(a.detail)}</p>
              </article>
            </Tilt>
          </motion.div>
        ))}
      </div>

      {/* sharing the stage */}
      <div className="mt-16">
        <div className="gutter mb-4 flex flex-wrap items-end justify-between gap-2">
          <h3 className="text-lg font-semibold text-bone sm:text-4xl">
            {t(stage.title)} <span className="text-mist">· {t("on stage")}</span>
          </h3>
          <p className="text-xs text-smoke">{t(stage.sub)}</p>
        </div>
        <div className="gutter grid gap-4 md:grid-cols-2 [perspective:1400px]">
          {stage.moments.map((m, i) => (
            <motion.div
              key={m.src}
              initial={{ opacity: 0, y: 50, rotateX: 18 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
            >
              <Tilt max={6} className="group rounded-2xl">
                <figure className="relative aspect-[1896/830] overflow-hidden rounded-2xl ring-1 ring-[#d9b46a]/20 transition duration-500 group-hover:ring-[#d9b46a]/60">
                  <Image
                    src={m.src}
                    alt={m.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                  <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d9b46a]/70 to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                    <span>
                      <span className="block text-[9px] font-bold uppercase tracking-[0.24em] text-[#d9b46a]">{t("Sharing the stage")}</span>
                      <span className="mt-1 block font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[0.95] tracking-wide text-bone">{t(m.caption)}</span>
                    </span>
                    <span className="flex items-center gap-0.5" aria-hidden>
                      <Laurel side="l" />
                      <Laurel side="r" />
                    </span>
                  </figcaption>
                </figure>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}
