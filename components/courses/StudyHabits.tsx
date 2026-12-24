"use client";

import { motion } from "motion/react";
import { CalendarDays, Clock, ListChecks, Users, type LucideIcon } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";

const habits: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Fix a time", text: "Twenty to forty minutes, the same time each day, usually early morning or after closing.", icon: Clock },
  { title: "One lesson, one action", text: "After each lesson, do the worksheet before moving on.", icon: ListChecks },
  { title: "Use the slow days", text: "Most businesses have a quieter weekday. Keep a longer session for that day.", icon: CalendarDays },
  { title: "Involve someone", text: "A spouse, partner or senior staff member who learns alongside you makes it far more likely that changes stick.", icon: Users },
];

export default function StudyHabits() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  return (
    <section aria-label={t("Studying while running a business")} className="pt-16">
      <SectionHeading
        kicker="A few habits that make it work"
        title="Studying While Running a Business"
        aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Most people who take these courses already have a full day.")}</p>}
      />

      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
        <ol className="border-t border-veil/10">
          {habits.map((h, i) => {
            const Icon = h.icon;
            return (
              <motion.li
                key={h.title}
                className="group grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-5 border-b border-veil/10 py-5 sm:grid-cols-[3rem_auto_minmax(0,1fr)] sm:items-center"
                initial={{ opacity: 0, y: reduced ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-6% 0px" }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: EASE }}
              >
                <span className="hidden font-display text-3xl leading-none text-crimson-2/80 transition-colors group-hover:text-crimson-2 sm:block">{String(i + 1).padStart(2, "0")}</span>
                <span className="grid size-11 place-items-center rounded-full border border-veil/15 text-bone/80 transition-colors group-hover:border-crimson-2/50 group-hover:text-crimson-2">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-lg font-semibold text-bone">
                    <span className="mr-2 font-display text-xl text-crimson-2 sm:hidden">{String(i + 1).padStart(2, "0")}</span>
                    {t(h.title)}
                  </span>
                  <span className="mt-1 block text-base leading-relaxed text-mist">{t(h.text)}</span>
                </span>
              </motion.li>
            );
          })}
        </ol>

        <motion.div
          className="flex flex-col justify-center rounded-2xl bg-ink-2 p-7 ring-1 ring-veil/10 sm:p-9"
          initial={{ opacity: 0, y: reduced ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-8% 0px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
        >
          <span className="font-display text-3xl leading-none text-crimson-2">05</span>
          <p className="mt-5 font-display text-[clamp(2.6rem,5vw,4.2rem)] leading-[0.9] tracking-wide text-bone">{t("Don't wait for a quiet month.")}</p>
          <p className="mt-4 font-serif text-[clamp(1.3rem,2vw,1.7rem)] italic leading-snug text-mist">{t("In a running business, it rarely comes.")}</p>
        </motion.div>
      </div>
    </section>
  );
}
