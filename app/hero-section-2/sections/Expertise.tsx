"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { expertise } from "./data";
import { EASE, SectionHeading, Tilt, useFinePointer } from "./sectionFx";

const pad = (n: number) => String(n).padStart(2, "0");

const posters = [
  { src: "/images/sagar-sb3.png", width: 641, height: 486, position: "50% 30%", cutout: false },
  { src: "/images/sagar-blazer.png", width: 1134, height: 1387, position: "50% 0%", cutout: true },
  { src: "/images/course-s4.png", width: 1895, height: 830, position: "72% 30%", cutout: false },
  { src: "/images/course-s1.png", width: 1896, height: 830, position: "24% 35%", cutout: false },
];

export default function Expertise() {
  const fine = useFinePointer();
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <>
      <SectionHeading
        kicker={`${expertise.length} Seasons`}
        title="Multi-Dimensional Expertise"
        aside={<p className="max-w-xs text-sm text-mist">Every role Sagar plays, told as its own season.</p>}
      />

      {/* season timeline */}
      <div className="gutter relative mb-6 hidden lg:block" aria-hidden>
        <div className="relative grid grid-cols-4 gap-5">
          <motion.span
            className="absolute left-0 right-0 top-[7px] h-px origin-left bg-gradient-to-r from-crimson-2 via-white/30 to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1.6, ease: EASE }}
          />
          {expertise.map((s, i) => (
            <motion.div
              key={s.number}
              className="relative flex items-center gap-3"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.25, ease: EASE }}
            >
              <span
                className="relative grid size-[15px] place-items-center rounded-full border-2 bg-ink transition-transform duration-500"
                style={{ borderColor: s.palette.accent, transform: hovered === i ? "scale(1.35)" : "scale(1)" }}
              >
                <span className="size-[5px] rounded-full" style={{ background: s.palette.accent }} />
              </span>
              <span className="text-[10px] font-bold tracking-[0.28em] text-mist">SEASON {pad(s.number)}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <div
        className="rail gutter flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pt-2 [perspective:1400px] lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible"
        onPointerLeave={() => setHovered(null)}
      >
        {expertise.map((s, i) => {
          const poster = posters[i];
          const isHover = hovered === i;
          const dimmed = hovered !== null && !isHover;
          const showDetails = !fine || isHover;
          return (
            <motion.article
              key={s.number}
              className="w-[74vw] shrink-0 snap-start sm:w-[46vw] md:w-[34vw] lg:w-auto"
              initial={{ opacity: 0, y: 60, rotateX: 14 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-6% 0px" }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: EASE }}
              onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(i)}
            >
              <motion.div animate={{ opacity: dimmed ? 0.5 : 1, scale: dimmed ? 0.97 : 1 }} transition={{ duration: 0.5, ease: EASE }}>
                <Tilt max={8} className="rounded-2xl">
                  <div
                    className="relative aspect-[3/4.3] overflow-hidden rounded-2xl ring-1 transition-shadow duration-500"
                    style={{
                      background: `radial-gradient(120% 80% at 50% 0%, ${s.palette.via} 0%, ${s.palette.from} 55%, ${s.palette.to} 100%)`,
                      boxShadow: isHover ? `0 40px 90px -30px ${s.palette.accent}99` : "0 20px 50px -30px rgba(0,0,0,0.8)",
                      ["--tw-ring-color" as string]: isHover ? `${s.palette.accent}99` : "rgba(255,255,255,0.1)",
                    }}
                  >
                    <span
                      aria-hidden
                      className="text-outline pointer-events-none absolute -right-2 top-10 select-none font-display leading-none"
                      style={{ fontSize: "clamp(8rem, 13vw, 12rem)", WebkitTextStrokeColor: `${s.palette.accent}55` }}
                    >
                      {pad(s.number)}
                    </span>

                    <motion.div
                      className="absolute inset-0"
                      animate={{ scale: isHover ? 1.08 : 1 }}
                      transition={{ duration: 1.2, ease: EASE }}
                    >
                      <Image
                        src={poster.src}
                        alt=""
                        width={poster.width}
                        height={poster.height}
                        sizes="(max-width: 1024px) 74vw, 25vw"
                        className={`absolute h-full w-full transition-[filter] duration-700 ${
                          poster.cutout ? "inset-x-0 bottom-0 top-[12%] object-contain object-bottom" : "inset-0 object-cover"
                        }`}
                        style={{
                          objectPosition: poster.cutout ? undefined : poster.position,
                          filter: isHover ? "grayscale(0) contrast(1.05) brightness(0.95)" : "grayscale(1) contrast(1.15) brightness(0.75)",
                        }}
                      />
                    </motion.div>

                    <div
                      aria-hidden
                      className="absolute inset-0 transition-opacity duration-700"
                      style={{ background: s.palette.accent, mixBlendMode: "color", opacity: isHover ? 0.15 : 0.55 }}
                    />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-transparent" />

                    {isHover && (
                      <motion.span
                        aria-hidden
                        className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/20 to-transparent"
                        initial={{ x: "0%" }}
                        animate={{ x: "450%" }}
                        transition={{ duration: 1.1, ease: EASE }}
                      />
                    )}

                    <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
                      <span className="rounded bg-black/50 px-2 py-0.5 text-[10px] font-bold tracking-[0.2em] text-bone backdrop-blur">
                        S{pad(s.number)}
                      </span>
                      <span className="flex items-center gap-1.5 text-[9px] font-bold tracking-[0.24em] text-bone/70">
                        <span className="font-display text-sm leading-none text-crimson-2">S</span>
                        ORIGINAL
                      </span>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.26em]" style={{ color: s.palette.accent }}>
                        Season {pad(s.number)} · Role {pad(s.number)} of {pad(expertise.length)}
                      </p>
                      <h3 className="font-display text-[clamp(2.1rem,3vw,2.9rem)] leading-[0.9] tracking-wide text-bone [transform:translateZ(40px)]">
                        {s.title}
                      </h3>
                      <motion.div
                        initial={false}
                        animate={{ height: showDetails ? "auto" : 0, opacity: showDetails ? 1 : 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 text-sm leading-relaxed text-bone/85">{s.description}</p>
                      </motion.div>
                      <span className="mt-4 block h-[2px] overflow-hidden rounded bg-white/15">
                        <motion.span
                          className="block h-full origin-left"
                          style={{ background: s.palette.accent }}
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.4, delay: 0.6 + i * 0.15, ease: EASE }}
                        />
                      </span>
                    </div>
                  </div>
                </Tilt>
              </motion.div>
            </motion.article>
          );
        })}
      </div>
    </>
  );
}
