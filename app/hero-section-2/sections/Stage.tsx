"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { stage } from "./data";
import { EASE, SectionHeading, Tilt } from "./sectionFx";

const laurels = [
  { laurel: "Impact Leader", title: "Top 100 Impact Leader · 2021" },
  { laurel: "Reach", title: "200M+ Professional Reach" },
];

function Laurel({ side, className = "h-14" }: { side: "l" | "r"; className?: string }) {
  return (
    <svg viewBox="0 0 30 64" className={`${className} w-auto text-[#d9b46a] ${side === "r" ? "-scale-x-100" : ""}`} aria-hidden>
      <path d="M26 62C10 52 4 36 8 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      {[10, 18, 26, 34, 42, 50].map((y, i) => (
        <ellipse key={y} cx={i < 2 ? 9 : 8 + i * 1.6} cy={y} rx="5" ry="2.2" fill="currentColor" opacity="0.85" transform={`rotate(-40 ${8 + i * 1.6} ${y})`} />
      ))}
    </svg>
  );
}

export default function Stage() {
  return (
    <>
      <SectionHeading
        kicker="Awards season"
        title={stage.title}
        aside={<p className="max-w-xs text-sm text-mist">{stage.sub}</p>}
      />

      <div className="gutter grid gap-4 md:grid-cols-2 [perspective:1400px]">
        {stage.moments.map((m, i) => (
          <motion.div
            key={m.src}
            initial={{ opacity: 0, y: 50, rotateX: 18 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.9, delay: i * 0.1, ease: EASE }}
          >
            <Tilt max={6} className="group h-full rounded-2xl">
              <figure className="relative overflow-hidden rounded-2xl bg-[radial-gradient(120%_80%_at_50%_0%,#2a1f10,#0d0b08_60%,#07070a)] ring-1 ring-[#d9b46a]/20 transition duration-500 group-hover:ring-[#d9b46a]/60">
                <div aria-hidden className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[#d9b46a]/70 to-transparent" />
                <div className="relative aspect-[1896/830] overflow-hidden">
                  <Image
                    src={m.src}
                    alt={m.alt}
                    width={m.width}
                    height={m.height}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-[#d9b46a]">Sharing the stage</p>
                    <h3 className="mt-1 font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-[0.92] tracking-wide text-bone">{m.caption}</h3>
                  </div>
                  <span className="hidden shrink-0 items-center sm:flex" aria-hidden>
                    <Laurel side="l" className="h-10" />
                    <Laurel side="r" className="h-10" />
                  </span>
                </figcaption>
              </figure>
            </Tilt>
          </motion.div>
        ))}
      </div>

      <div className="gutter mt-6 flex flex-wrap gap-3">
        {laurels.map((l, i) => (
          <motion.div
            key={l.title}
            className="flex items-center gap-1 rounded-full bg-[radial-gradient(120%_80%_at_50%_0%,#2a1f10,#0d0b08_70%)] py-1.5 pl-2 pr-5 ring-1 ring-[#d9b46a]/25"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 + i * 0.08, ease: EASE }}
          >
            <Laurel side="l" className="h-8" />
            <span className="px-1">
              <span className="block text-[8px] font-bold uppercase tracking-[0.24em] text-[#d9b46a]">{l.laurel}</span>
              <span className="block text-sm font-semibold text-bone">{l.title}</span>
            </span>
            <Laurel side="r" className="h-8" />
          </motion.div>
        ))}
      </div>
    </>
  );
}
