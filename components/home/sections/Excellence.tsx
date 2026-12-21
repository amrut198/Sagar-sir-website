"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { excellence, type Palette } from "./data";
import { EASE, RevealText, useFinePointer } from "./sectionFx";
import { RailButtons } from "./Rail";
import { useLanguage } from "@/app/i18n";

const GLYPHS = ["★", "AI", "5K", "IBM", "मराठी"];

export function PosterBackdrop({ palette, children, className = "" }: { palette: Palette; children?: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, ${palette.via} 0%, transparent 60%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] opacity-40 blur-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}55, transparent)` }}
      />
      <div aria-hidden className="absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" />
      {children}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
    </div>
  );
}

export default function Excellence() {
  const fine = useFinePointer();
  const { t } = useLanguage();
  const [hovered, setHovered] = useState<number | null>(null);
  const rail = useRef<HTMLDivElement>(null);

  return (
    <section aria-labelledby="excellence-title" className="relative z-10 -mt-10 pb-10 sm:mt-16">
      <div className="gutter mb-4 flex items-end justify-between">
        <RevealText as="h2" text={t("Trusted Excellence")} className="text-lg font-semibold tracking-tight text-bone sm:text-2xl" />
        <span className="hidden text-base text-mist sm:block">{t("Credentials that back every lesson")}</span>
      </div>
      <div className="group/rail relative pl-14">
        <div ref={rail} className="rail gutter flex snap-x snap-mandatory gap-3 overflow-x-auto py-8 sm:gap-4" data-cursor={fine ? undefined : "drag"}>
          {excellence.map((item, i) => {
            const shift = fine && hovered !== null && hovered !== i ? (i < hovered ? -14 : 14) : 0;
            return (
              <motion.div
                key={item.title}
                tabIndex={0}
                onHoverStart={() => setHovered(i)}
                onHoverEnd={() => setHovered(null)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
                className="group relative aspect-video w-[72vw] shrink-0 snap-start overflow-visible text-left outline-none sm:w-[42vw] md:w-[30vw] lg:w-[22vw]"
                initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-5% 0px" }}
                animate={{ x: shift, scale: fine && hovered === i ? 1.08 : 1, zIndex: hovered === i ? 10 : 1 }}
                transition={{ duration: 0.5, ease: EASE, delay: 0 }}
              >
                <div className="relative h-full w-full overflow-hidden rounded-lg ring-1 ring-white/10 transition duration-500 group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,61,90,0.6)]">
                  <motion.div className="absolute inset-0" animate={{ scale: hovered === i ? 1.12 : 1 }} transition={{ duration: 0.8, ease: EASE }}>
                    <PosterBackdrop palette={item.palette}>
                      <span className="absolute -right-2 -top-6 font-display text-[8rem] leading-none text-white/[0.07] sm:text-[9rem]">{GLYPHS[i]}</span>
                    </PosterBackdrop>
                  </motion.div>
                  <div className="absolute inset-0 flex flex-col justify-end p-4">
                    <span className="mb-1 text-[10px] font-bold uppercase tracking-[0.3em] text-crimson-2">
                      {t("Credential")} {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-2xl leading-none tracking-wide text-paper transition-transform duration-500 group-hover:-translate-y-1 sm:text-3xl">
                      {t(item.title)}
                    </span>
                    <span className="mt-1 text-sm text-haze opacity-100 transition duration-500 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                      {t(item.sub)}
                    </span>
                  </div>
                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/40 text-xs text-paper backdrop-blur transition duration-500 group-hover:scale-110 group-hover:border-bone group-hover:bg-bone group-hover:text-ink">
                    ✓
                  </span>
                </div>
                <div className="mt-2 h-[3px] w-full overflow-hidden rounded bg-veil/15">
                  <motion.div
                    className="h-full origin-left bg-crimson"
                    initial={{ scaleX: 0.04 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, delay: 0.3 + i * 0.12, ease: EASE }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
        <RailButtons rail={rail} />
      </div>
    </section>
  );
}
