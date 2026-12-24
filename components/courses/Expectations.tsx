"use client";

import { motion } from "motion/react";
import { Check, Minus } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";

const timeline = [
  { when: "Within weeks", text: "Small changes, such as a daily sales report or a weekly cash check." },
  { when: "A few months", text: "Bigger shifts, such as a new niche or a new pricing structure, before they show in the numbers." },
];

export default function Expectations() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: reduced ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-6% 0px" },
    transition: { duration: 0.7, delay, ease: EASE },
  });

  return (
    <section aria-label={t("Realistic expectations")} className="pt-16">
      <SectionHeading
        kicker="Honest expectations"
        title="Realistic Expectations"
        aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("It helps to be clear about what a recorded course can and cannot do for a small business.")}</p>}
      />

      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
        <div>
          <div className="grid gap-px overflow-hidden rounded-2xl bg-veil/10 sm:grid-cols-2">
            <motion.div {...reveal()} className="bg-ink-2 p-6 sm:p-7">
              <p className="flex items-center gap-3 text-lg font-semibold text-bone">
                <span className="grid size-8 place-items-center rounded-full bg-crimson text-white">
                  <Check className="size-4" strokeWidth={3} aria-hidden />
                </span>
                {t("What a course can do")}
              </p>
              <p className="mt-4 text-base leading-relaxed text-mist">
                {t("Give you a sequence of basics in the right order, show you mistakes before you make them, and give you worksheets and templates that turn general advice into decisions about your own business.")}
              </p>
              <p className="mt-3 text-base leading-relaxed text-bone/85">{t("One module, often cash flow or pricing, can change how you look at the whole business.")}</p>
            </motion.div>
            <motion.div {...reveal(0.08)} className="bg-ink-2 p-6 sm:p-7">
              <p className="flex items-center gap-3 text-lg font-semibold text-bone">
                <span className="grid size-8 place-items-center rounded-full border border-veil/25 text-mist">
                  <Minus className="size-4" strokeWidth={3} aria-hidden />
                </span>
                {t("What a course cannot do")}
              </p>
              <p className="mt-4 text-base leading-relaxed text-mist">{t("Change your market, find customers for you, or make decisions on your behalf.")}</p>
              <p className="mt-3 text-base leading-relaxed text-bone/85">{t("If the product is wrong for the area, or the owner does not apply what is taught, a course will not fix that.")}</p>
            </motion.div>
          </div>

          <motion.div {...reveal(0.12)} className="mt-10">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.28em] text-smoke">{t("How long before you notice a difference")}</h3>
            <ol className="relative mt-6 grid gap-8 sm:grid-cols-2 sm:gap-6">
              <motion.span
                aria-hidden
                className="absolute left-[0.6rem] top-3 bottom-3 w-px bg-gradient-to-b from-crimson-2 to-veil/15 sm:bottom-auto sm:left-3 sm:right-0 sm:top-[0.6rem] sm:h-px sm:w-auto sm:bg-gradient-to-r"
                initial={{ clipPath: reduced ? "inset(0% 0% 0% 0%)" : "inset(0% 100% 100% 0%)" }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1.4, delay: 0.2, ease: EASE }}
              />
              {timeline.map((s, i) => (
                <li key={s.when} className="relative pl-9 sm:pl-0 sm:pt-9">
                  <span
                    aria-hidden
                    className={`absolute left-0 top-1 size-5 rounded-full sm:top-0 ${i === 0 ? "bg-crimson ring-4 ring-crimson/25" : "border-2 border-veil/30 bg-ink"}`}
                  />
                  <p className="font-display text-3xl leading-none tracking-wide text-bone">{t(s.when)}</p>
                  <p className="mt-2 max-w-[42ch] text-base leading-relaxed text-mist">{t(s.text)}</p>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>

        <motion.div {...reveal(0.1)} className="flex flex-col justify-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-smoke">{t("What usually separates owners who benefit")}</p>
          <p className="mt-4 font-serif text-[clamp(1.6rem,2.8vw,2.4rem)] italic leading-[1.15] text-bone">{t("Not education, age or the size of the business.")}</p>
          <p className="mt-5 text-base leading-relaxed text-bone/80">
            {t("It is whether the worksheets get filled in, and whether one or two new habits survive the first busy week after the course.")}
          </p>
          <p className="mt-6 border-t border-veil/10 pt-5 text-base font-semibold leading-relaxed text-crimson-2">
            {t("Keep even one habit, such as checking cash every Monday, and the course has already changed how you run the business.")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
