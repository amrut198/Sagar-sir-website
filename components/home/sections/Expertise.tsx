"use client";

import { photoAlt } from "@/lib/photo-alt";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { expertise } from "./data";
import { EASE, SectionHeading, useReducedMotionPref } from "./sectionFx";
import { useLanguage } from "@/app/i18n";

const pad = (n: number) => String(n).padStart(2, "0");
const HOVER_DELAY = 110;

const photos = [
  { src: "/images/sagar-office-team.webp", width: 1600, height: 1004, position: "30% 35%" },
  { src: "/images/sagar-lounge.webp", width: 1600, height: 1004, position: "40% 40%" },
  { src: "/images/course-s4.webp", width: 1895, height: 830, position: "72% 30%" },
  { src: "/images/course-s1.webp", width: 1896, height: 830, position: "24% 35%" },
];

export default function Expertise() {
  const reduced = useReducedMotionPref();
  const { t } = useLanguage();
  const hoverTimer = useRef<number | undefined>(undefined);
  const [open, setOpen] = useState(0);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  const openOnHover = (i: number) => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpen(i), HOVER_DELAY);
  };

  return (
    <>
      <SectionHeading
        kicker={t("4 Seasons")}
        title={t("Multi-Dimensional Expertise")}
        aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("One person, four roles hover or tap each to see the story behind it.")}</p>}
      />

      <div className="gutter relative" onPointerLeave={() => window.clearTimeout(hoverTimer.current)}>
        <ol className="relative">
          {expertise.map((s, i) => {
            const isActive = open === i;
            return (
              <motion.li
                key={s.number}
                className="relative"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
                onPointerEnter={(e) => e.pointerType === "mouse" && openOnHover(i)}
              >
                <motion.span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px origin-left bg-veil/15"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: 0.15 + i * 0.1, ease: EASE }}
                />
                <motion.span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px origin-left"
                  style={{ background: s.palette.accent }}
                  animate={{ scaleX: isActive ? 1 : 0 }}
                  transition={{ duration: 0.7, ease: EASE }}
                />

                <button
                  type="button"
                  aria-expanded={isActive}
                  onFocus={() => setOpen(i)}
                  onClick={() => setOpen(i)}
                  className="group block w-full py-5 text-left sm:py-7"
                >
                  <motion.span className="flex items-center gap-4 sm:gap-8" animate={{ opacity: isActive ? 1 : 0.6 }} transition={{ duration: 0.4 }}>
                    <span className="w-10 shrink-0 font-display text-lg tracking-wide transition-colors sm:w-14 sm:text-2xl" style={{ color: isActive ? s.palette.accent : "#6d6c75" }}>
                      S{pad(s.number)}
                    </span>

                    <span className="relative block min-w-0 flex-1 font-display uppercase leading-[0.9] tracking-wide" style={{ fontSize: "clamp(2rem, 6vw, 5.5rem)" }}>
                      <span className="text-outline block truncate" style={{ WebkitTextStrokeColor: "color-mix(in oklab, var(--bone) 65%, transparent)" }}>
                        {t(s.title)}
                      </span>
                      <motion.span
                        aria-hidden
                        className="absolute inset-0 block truncate"
                        style={{ color: s.palette.accent, textShadow: `0 0 40px ${s.palette.accent}55` }}
                        initial={false}
                        animate={{ clipPath: isActive ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
                        transition={{ duration: reduced ? 0 : 0.7, ease: EASE }}
                      >
                        {t(s.title)}
                      </motion.span>
                    </span>

                    <motion.span
                      className="grid size-11 shrink-0 place-items-center rounded-full border sm:size-14"
                      animate={{
                        rotate: isActive ? 45 : 0,
                        borderColor: isActive ? s.palette.accent : "rgba(128,128,128,0.35)",
                        backgroundColor: isActive ? s.palette.accent : "rgba(0,0,0,0)",
                        color: isActive ? "#07070a" : "var(--bone)",
                      }}
                      transition={{ duration: 0.45, ease: EASE }}
                      aria-hidden
                    >
                      <ArrowUpRight className="size-5 sm:size-6" strokeWidth={2} />
                    </motion.span>
                  </motion.span>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.span
                        className="block overflow-hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reduced ? 0 : 0.55, ease: EASE }}
                      >
                        <span className="flex flex-col gap-5 pb-2 pl-14 pt-5 md:flex-row md:items-start md:gap-10 md:pl-[5.5rem]">
                          <span className="relative block aspect-[16/10] w-full max-w-sm shrink-0 overflow-hidden rounded-xl ring-1 ring-white/15">
                            <Image src={photos[i].src} alt={photoAlt(photos[i].src)} fill sizes="(max-width: 768px) 90vw, 380px" quality={90} className="object-cover" style={{ objectPosition: photos[i].position }} />
                            <span className="absolute inset-0" style={{ background: s.palette.accent, mixBlendMode: "color", opacity: 0.3 }} />
                          </span>
                          <span className="block max-w-2xl">
                            <span className="mb-3 inline-flex rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.24em] text-ink" style={{ background: s.palette.accent }}>
                              {t("Season")} {pad(s.number)} · {t("Role")} {pad(s.number)} {t("of")} {pad(expertise.length)}
                            </span>
                            <span className="block text-xl font-medium leading-snug text-bone sm:text-2xl">{t(s.description)}</span>
                            <span className="mt-3 block text-base leading-relaxed text-bone/70">{t(s.detail)}</span>
                            <span className="mt-5 flex flex-wrap gap-2">
                              {s.highlights.map((h, k) => (
                                <motion.span
                                  key={h}
                                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold text-bone"
                                  style={{ borderColor: `${s.palette.accent}55`, background: `${s.palette.accent}12` }}
                                  initial={{ opacity: 0, y: 8 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ duration: 0.4, delay: reduced ? 0 : 0.25 + k * 0.07, ease: EASE }}
                                >
                                  <Check className="size-3.5" style={{ color: s.palette.accent }} strokeWidth={2.5} />
                                  {t(h)}
                                </motion.span>
                              ))}
                            </span>
                          </span>
                        </span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </motion.li>
            );
          })}
          <motion.li
            aria-hidden
            className="h-px origin-left bg-veil/15"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.55, ease: EASE }}
          />
        </ol>
      </div>
    </>
  );
}
