"use client";

import Link from "next/link";
import { courses, framework } from "../../hero-section-2/sections/data";
import { Reveal } from "./ui";

export default function Framework() {
  return (
    <section id="framework" className="relative overflow-hidden bg-blaze text-black">
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-[0.12em] left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-poster uppercase leading-none text-transparent [-webkit-text-stroke:2px_rgba(0,0,0,0.15)]"
        style={{ fontSize: "clamp(7rem, 22vw, 22rem)" }}
      >
        Framework
      </span>

      <div className="relative mx-auto grid max-w-[1560px] grid-cols-[minmax(0,1fr)] gap-14 px-[clamp(20px,3.7vw,58px)] py-24 sm:py-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
        <Reveal>
          <p className="mb-5 flex flex-wrap items-center gap-3 text-[13px] font-bold uppercase tracking-[0.22em] text-black">
            <span className="inline-block size-2 bg-black" />
            07 <span className="text-black/40">/</span> Featured Framework
          </p>
          <h2 className="font-poster text-[clamp(3rem,7vw,6.4rem)] uppercase leading-[0.95] text-black">
            Sagar Babar Course
            <span aria-hidden className="ml-[0.04em] inline-block size-[0.17em] bg-white align-baseline" />
          </h2>
          <p className="mt-7 max-w-xl font-body text-[clamp(1.1rem,1.6vw,1.4rem)] leading-relaxed text-black/80">{framework.description}</p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Link
              href={framework.cta.href}
              className="group inline-flex h-14 items-center gap-6 rounded-[4px] bg-white px-7 text-[17px] font-bold text-crimson-2 transition hover:-translate-y-0.5 hover:bg-coal hover:text-bone"
            >
              {framework.cta.label}
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-black/70">
              {courses.length} courses · Taught in simple Marathi · Online
            </p>
          </div>
        </Reveal>

        <ol className="self-center border-t border-black/20">
          {framework.pillars.map((p, i) => (
            <Reveal key={p.title} delay={0.1 + i * 0.1}>
              <li className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-black/20 py-6 sm:py-8">
                <span className="flex items-baseline gap-5">
                  <span className="font-poster text-xl text-black/40 sm:text-2xl">0{i + 1}</span>
                  <span className="font-poster text-[clamp(2.4rem,5.4vw,5rem)] uppercase leading-[0.95] text-black transition-colors group-hover:text-bone">
                    {p.title}
                  </span>
                </span>
                <span className="shrink-0 text-[12px] font-bold uppercase tracking-[0.24em] text-black/70">{p.sub}</span>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
