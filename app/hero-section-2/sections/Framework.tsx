"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { courses, framework, help } from "./data";
import { EASE, SectionHeading, useReducedMotionPref } from "./sectionFx";

// circle centres (in % of the square diagram) and the direction each starts from
const circles = [
  { cx: 50, cy: 34, from: { x: 0, y: -16 }, label: { x: 50, y: 20 } },
  { cx: 34, cy: 63, from: { x: -16, y: 10 }, label: { x: 25, y: 72 } },
  { cx: 66, cy: 63, from: { x: 16, y: 10 }, label: { x: 75, y: 72 } },
];
const SIZE = 56;

export default function Framework() {
  const reduced = useReducedMotionPref();

  return (
    <>
      <SectionHeading kicker={framework.kicker} title={framework.title} />

      <div className="gutter grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        {/* diagram */}
        <div className="relative mx-auto aspect-square w-full max-w-[560px]" role="img" aria-label="Sagar Babar Course integrates Entrepreneurial Mindset, Business Fundamentals and Disciplined Execution">
          {help.map((h, i) => {
            const c = circles[i];
            return (
              <motion.div
                key={h.title}
                aria-hidden
                className="absolute rounded-full mix-blend-screen"
                style={{
                  width: `${SIZE}%`,
                  height: `${SIZE}%`,
                  left: `${c.cx - SIZE / 2}%`,
                  top: `${c.cy - SIZE / 2}%`,
                  background: `radial-gradient(circle at 50% 50%, ${h.palette.accent}33, ${h.palette.accent}14 70%)`,
                  boxShadow: `inset 0 0 0 1.5px ${h.palette.accent}99`,
                }}
                initial={reduced ? false : { x: `${c.from.x * 3}%`, y: `${c.from.y * 3}%`, opacity: 0 }}
                whileInView={{ x: "0%", y: "0%", opacity: 1 }}
                viewport={{ once: true, margin: "-15% 0px" }}
                transition={{ duration: 1.3, ease: EASE }}
              />
            );
          })}

          {help.map((h, i) => {
            const c = circles[i];
            return (
              <span
                key={h.title}
                aria-hidden
                className="absolute w-[30%] -translate-x-1/2 -translate-y-1/2 text-center font-display text-[clamp(1rem,2.2vw,1.6rem)] leading-[0.95] tracking-wide text-bone"
                style={{ left: `${c.label.x}%`, top: `${c.label.y}%` }}
              >
                <span className="mb-1 block text-[9px] font-bold tracking-[0.28em] sm:text-[10px]" style={{ color: h.palette.accent }}>
                  0{i + 1}
                </span>
                {h.title}
              </span>
            );
          })}

          <span
            aria-hidden
            className="absolute left-1/2 top-[53.5%] grid size-[24%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink text-center shadow-[0_0_60px_rgba(229,19,43,0.35)] ring-1 ring-white/25"
          >
            <span className="font-display text-[clamp(0.85rem,1.7vw,1.3rem)] leading-[0.95] tracking-wide text-bone">
              Sagar Babar
              <span className="block text-crimson-2">Course</span>
            </span>
          </span>
        </div>

        {/* content */}
        <div>
          <p className="font-serif text-[clamp(1.5rem,2.4vw,2.2rem)] italic leading-[1.2] text-bone">{framework.description}</p>

          <p className="mt-10 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">What you get</p>
          <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
            {framework.pillars.map((p) => (
              <li key={p.title} className="flex items-center gap-4 py-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-crimson/15 text-crimson-2 ring-1 ring-crimson-2/30">
                  <Check className="size-4" strokeWidth={2.5} />
                </span>
                <span className="font-display text-2xl tracking-wide text-bone">{p.title}</span>
                <span className="ml-auto text-[11px] font-bold uppercase tracking-[0.24em] text-mist">{p.sub}</span>
              </li>
            ))}
          </ul>

          <p className="mt-5 text-sm text-mist">Taught in simple Marathi · {courses.length} courses · Online</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={framework.cta.href}
              className="flex min-h-12 items-center gap-2 rounded-md bg-bone px-7 text-[15px] font-bold text-ink transition hover:bg-white"
            >
              {framework.cta.label} →
            </Link>
            <Link href="/mentorship" className="glass flex min-h-12 items-center gap-2 rounded-md px-6 text-[15px] font-semibold text-bone transition hover:bg-white/15">
              ＋ 1-on-1 Mentorship
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
