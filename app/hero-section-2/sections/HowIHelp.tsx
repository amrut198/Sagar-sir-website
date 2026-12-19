"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { helpCards } from "./data";
import { EASE, SectionHeading } from "./sectionFx";
import { PosterBackdrop } from "./Excellence";
import { RailButtons } from "./Rail";
import { useLanguage } from "../../i18n";

export default function HowIHelp() {
  const rail = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  return (
    <>
      <SectionHeading kicker={t("Top 10 · ways I help")} title={t("How I Help")} />
      <div className="group/rail relative">
        <div ref={rail} className="rail gutter flex snap-x snap-mandatory gap-2 overflow-x-auto mb-6">
          {helpCards.map((pick, i) => (
            <motion.div
              key={pick.title}
              className="group relative flex h-[320px] shrink-0 snap-start items-end sm:h-[420px]"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px -5% 0px 0px" }}
              transition={{ duration: 0.7, delay: Math.min(i, 5) * 0.06, ease: EASE }}
            >
              <span
                aria-hidden
                className="text-outline -mr-6 select-none font-display leading-[0.78] transition duration-500 group-hover:[-webkit-text-stroke-color:rgba(255,61,90,0.85)] sm:-mr-8"
                style={{
                  fontSize: i === 9 ? "clamp(11rem, 25vw, 18rem)" : "clamp(13rem, 29vw, 23rem)",
                  letterSpacing: i === 9 ? "-0.06em" : 0,
                }}
              >
                {i + 1}
              </span>
              <div className="relative z-10 h-[85%] w-[190px] overflow-hidden rounded-lg shadow-[-12px_0_30px_rgba(0,0,0,0.7)] ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-white/30 sm:w-[230px]">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                  <PosterBackdrop palette={pick.palette} />
                </div>
                <div className="absolute inset-0 flex flex-col justify-between p-4">
                  <span className="text-[9px] font-bold uppercase tracking-[0.26em] text-bone/70">{t(pick.label)}</span>
                  <div>
                    <p className="font-display sm:text-[2.1rem] text-[1.5rem] leading-[0.92] tracking-wide text-bone">{t(pick.title)}</p>
                    <p className="mt-2 text-[12.5px] leading-snug text-mist">{t(pick.description)}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}
