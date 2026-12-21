"use client";

import { motion } from "motion/react";
import { problem } from "./data";
import { EASE, SectionHeading } from "./sectionFx";
import { useLanguage } from "@/app/i18n";

export default function Problem() {
  const { t } = useLanguage();

  return (
    <>
      <SectionHeading
        kicker={t("The real problem")}
        title={t("Why Most Small Businesses Stay Small")}
        aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t(problem.intro)}</p>}
      />

      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
        <ol className="grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2">
          {problem.symptoms.map((s, i) => (
            <motion.li
              key={s.title}
              className="group relative bg-ink-2 p-5 transition-colors duration-500 hover:bg-ink-3 sm:p-6"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-6% 0px" }}
              transition={{ duration: 0.7, delay: (i % 2) * 0.08 + Math.floor(i / 2) * 0.06, ease: EASE }}
            >
              <span className="font-display text-3xl leading-none text-crimson-2/80 transition-colors group-hover:text-crimson-2">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-3 text-lg font-semibold leading-snug text-bone">{t(s.title)}</p>
              <p className="mt-2 text-base leading-relaxed text-mist">{t(s.detail)}</p>
            </motion.li>
          ))}
        </ol>

        <motion.div
          className="flex flex-col justify-center"
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-8% 0px" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <p className="font-serif text-[clamp(1.5rem,2.6vw,2.2rem)] italic leading-[1.2] text-bone">{t(problem.gapTitle)}</p>
          <div className="mt-5 space-y-4">
            {problem.gap.map((p) => (
              <p key={p} className="text-base leading-relaxed text-bone/75">
                {t(p)}
              </p>
            ))}
          </div>
          <p className="mt-6 border-l-2 border-crimson-2 pl-4 text-base font-semibold leading-relaxed text-bone">{t(problem.answer)}</p>
        </motion.div>
      </div>
    </>
  );
}
