"use client";

import { type CSSProperties, type PointerEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { BookOpen, Globe, Lightbulb, Play, TrendingUp, Wrench } from "lucide-react";
import { courses, framework } from "./data";
import { EASE, Magnetic, SectionHeading, useReducedMotionPref } from "./sectionFx";

function Tile({ children, className = "", delay = 0, accent = "#ff3d5a" }: { children: ReactNode; className?: string; delay?: number; accent?: string }) {
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <motion.div
      onPointerMove={onMove}
      className={`group relative isolate overflow-hidden rounded-3xl bg-ink-2 ring-1 ring-white/10 transition-[translate,box-shadow] duration-500 hover:-translate-y-1 hover:ring-white/20 ${className}`}
      style={{ "--accent": accent } as CSSProperties}
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-6% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--accent) 22%, transparent), transparent 65%)" }}
      />
      {children}
    </motion.div>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-mist">{children}</p>;
}

export default function Framework() {
  const reduced = useReducedMotionPref();
  const [modules, tools, results] = framework.pillars;

  return (
    <>
      <SectionHeading kicker={framework.kicker} title={framework.title} />

      <div className="gutter grid auto-rows-[minmax(230px,auto)] gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* feature */}
        <Tile className="min-h-[560px] md:col-span-2 lg:row-span-3 lg:min-h-0">
          <div className="absolute inset-0 -z-20">
            <motion.div
              className="h-full w-full"
              animate={reduced ? undefined : { scale: [1, 1.07, 1] }}
              transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src="/images/course-s3.png"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="-scale-x-100 object-cover object-[36%_20%] [filter:contrast(1.06)_brightness(0.7)_saturate(0.9)]"
              />
            </motion.div>
          </div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(14,14,19,0.15)_0%,rgba(14,14,19,0.5)_40%,#0e0e13_78%)]" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(70%_50%_at_80%_10%,rgba(229,19,43,0.3),transparent_70%)] mix-blend-screen" />

          <div className="flex h-full flex-col justify-end p-6 sm:p-9">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="relative grid size-11 place-items-center rounded-full bg-bone text-ink">
                {!reduced && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-bone/40 [animation-duration:2.4s]" />}
                <Play className="relative ml-0.5 size-4 fill-ink" />
              </span>
              <span className="rounded-full border border-crimson-2/40 bg-crimson/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.3em] text-crimson-2">
                {framework.kicker}
              </span>
            </div>
            <p className="max-w-lg font-serif text-[clamp(1.5rem,2.4vw,2.2rem)] italic leading-[1.18] text-bone">{framework.description}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Magnetic>
                <Link
                  href={framework.cta.href}
                  data-cursor="view"
                  className="group/cta flex min-h-12 items-center gap-2 rounded-md bg-bone px-7 text-[15px] font-bold text-ink transition hover:bg-white"
                >
                  {framework.cta.label}
                  <span className="transition-transform group-hover/cta:translate-x-1">→</span>
                </Link>
              </Magnetic>
              <Magnetic>
                <Link href="/mentorship" className="glass flex min-h-12 items-center gap-2 rounded-md px-6 text-[15px] font-semibold text-bone transition hover:bg-white/15">
                  ＋ 1-on-1 Mentorship
                </Link>
              </Magnetic>
            </div>
          </div>
        </Tile>

        {/* courses marquee */}
        <Tile className="md:col-span-2" delay={0.1}>
          <div className="flex h-full flex-col justify-between gap-6 p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Label>Courses included</Label>
                <p className="mt-2 max-w-xs text-sm text-mist">Each course addresses a specific stage of the entrepreneurial and business journey.</p>
              </div>
              <span className="font-display text-7xl leading-[0.8] text-bone">0{courses.length}</span>
            </div>
            <div className="relative -mx-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)] sm:-mx-7">
              <div className={`flex w-max gap-3 ${reduced ? "" : "animate-[framework-marquee_26s_linear_infinite] group-hover:[animation-play-state:paused]"}`}>
                {[...courses, ...courses].map((c, i) => (
                  <Link
                    key={`${c.id}-${i}`}
                    href={c.href}
                    aria-hidden={i >= courses.length}
                    tabIndex={i >= courses.length ? -1 : 0}
                    className="flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-bone transition hover:border-white/30"
                  >
                    <span className="size-2 rounded-full" style={{ background: c.palette.accent }} />
                    {c.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Tile>

        {/* comprehensive modules */}
        <Tile delay={0.18} accent="#b98bff">
          <div className="flex h-full flex-col justify-between gap-6 p-6">
            <div className="flex items-center justify-between">
              <BookOpen className="size-5 text-[#b98bff]" strokeWidth={1.8} />
              <Label>Pillar 01</Label>
            </div>
            <div className="space-y-2" aria-hidden>
              {[0.92, 0.7, 0.82].map((w, i) => (
                <div key={i} className="h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full origin-left rounded-full bg-gradient-to-r from-[#b98bff] to-[#ff3d5a]"
                    style={{ width: `${w * 100}%` }}
                    initial={{ scaleX: reduced ? 1 : 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.4 + i * 0.15, ease: EASE }}
                  />
                </div>
              ))}
            </div>
            <div>
              <p className="font-display text-3xl leading-none tracking-wide text-bone">{modules.title}</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.26em] text-mist">{modules.sub}</p>
            </div>
          </div>
        </Tile>

        {/* practical tools */}
        <Tile delay={0.24} accent="#ffb547">
          <div className="flex h-full flex-col justify-between gap-6 p-6">
            <div className="flex items-center justify-between">
              <Wrench className="size-5 text-[#ffb547]" strokeWidth={1.8} />
              <Label>Pillar 02</Label>
            </div>
            <div className="relative mx-auto size-24" aria-hidden>
              <span className="absolute inset-0 rounded-full border border-dashed border-white/15" />
              <motion.div
                className="absolute inset-0"
                animate={reduced ? undefined : { rotate: 360 }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              >
                {[Lightbulb, BookOpen, TrendingUp].map((Icon, i) => {
                  const angle = (i * 120 - 90) * (Math.PI / 180);
                  return (
                    <span
                      key={i}
                      className="absolute grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink ring-1 ring-[#ffb547]/40"
                      style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}
                    >
                      <Icon className="size-3.5 text-[#ffb547]" strokeWidth={2} />
                    </span>
                  );
                })}
              </motion.div>
              <span className="absolute left-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#ffb547]/15 text-[#ffb547]">
                <Wrench className="size-4" strokeWidth={2} />
              </span>
            </div>
            <div>
              <p className="font-display text-3xl leading-none tracking-wide text-bone">{tools.title}</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.26em] text-mist">{tools.sub}</p>
            </div>
          </div>
        </Tile>

        {/* result-driven */}
        <Tile delay={0.3} accent="#46e3a8">
          <div className="flex h-full flex-col justify-between gap-6 p-6">
            <div className="flex items-center justify-between">
              <TrendingUp className="size-5 text-[#46e3a8]" strokeWidth={1.8} />
              <Label>Pillar 03</Label>
            </div>
            <svg viewBox="0 0 200 70" className="h-16 w-full overflow-visible" aria-hidden>
              <defs>
                <linearGradient id="fwGrowth" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#46e3a8" stopOpacity="0.3" />
                  <stop offset="1" stopColor="#46e3a8" />
                </linearGradient>
              </defs>
              <motion.path
                d="M2 62 L40 52 L70 56 L105 34 L135 38 L165 16 L196 8"
                fill="none"
                stroke="url(#fwGrowth)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: reduced ? 1 : 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, delay: 0.5, ease: EASE }}
              />
              <motion.circle
                cx="196"
                cy="8"
                r="4"
                fill="#46e3a8"
                initial={{ opacity: reduced ? 1 : 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 2, ease: EASE }}
              />
            </svg>
            <div>
              <p className="font-display text-3xl leading-none tracking-wide text-bone">{results.title}</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.26em] text-mist">{results.sub}</p>
            </div>
          </div>
        </Tile>

        {/* marathi */}
        <Tile delay={0.36}>
          <div className="flex h-full flex-col justify-between gap-4 p-6">
            <div className="flex items-center justify-between">
              <Globe className="size-5 text-crimson-2" strokeWidth={1.8} />
              <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-mist">
                <span className="relative flex size-2">
                  {!reduced && <span className="absolute inset-0 animate-ping rounded-full bg-[#46e3a8]" />}
                  <span className="relative size-2 rounded-full bg-[#46e3a8]" />
                </span>
                Online
              </span>
            </div>
            <p className="shimmer-text text-center text-6xl font-bold leading-tight" lang="mr">
              मराठी
            </p>
            <div>
              <p className="font-display text-3xl leading-none tracking-wide text-bone">Simple Marathi</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.26em] text-mist">Taught in your language</p>
            </div>
          </div>
        </Tile>
      </div>
    </>
  );
}
