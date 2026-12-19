"use client";

import { motion } from "motion/react";
import { helpCards } from "../../hero-section-2/sections/data";
import { EASE, SectionTitle } from "./ui";
import { useLanguage } from "../../i18n";

const pad = (n: number) => String(n).padStart(2, "0");

export default function HowIHelp() {
  const { t } = useLanguage();
  return (
    <section id="help" className="mx-auto max-w-[1560px] px-[clamp(20px,3.7vw,58px)] pt-16">
      <SectionTitle
        index="03"
        label={t("How I Help")}
        title={t("Ways I Help")}
        aside={<p className="max-w-sm text-[17px] leading-relaxed text-ash">{t("Ten ways Sagar helps founders, learners and institutions build businesses that last.")}</p>}
      />

      <ol className="grid gap-x-16 lg:grid-cols-2">
        {helpCards.map((c, i) => (
          <motion.li
            key={c.title}
            className="group relative border-b border-white/10"
            initial={{ opacity: 0, y: 34, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.9, delay: (i % 2) * 0.06, ease: EASE }}
          >
              <span
                aria-hidden
                className="absolute bottom-0 left-0 top-0 w-1 origin-top scale-y-0 bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000)] transition-transform duration-300 group-hover:scale-y-100 motion-reduce:transition-none"
              />
              <div className="flex gap-6 py-7 transition-transform duration-300 group-hover:translate-x-4 motion-reduce:transition-none sm:gap-8">
                <span className="w-14 shrink-0 font-display text-[2.4rem] leading-none text-crimson-2">{pad(i + 1)}</span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ash">{t(c.label)}</p>
                  <h3 className="mt-1 font-display text-[clamp(1.7rem,2.4vw,2.2rem)] uppercase leading-none text-bone">{t(c.title)}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ash">{t(c.description)}</p>
                </div>
              </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
