"use client";

import { motion } from "motion/react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { useRise } from "@/components/mentorship/MT";

const left = [
  ["Idea", "a short list of ideas, each marked for money, skill and local demand"],
  ["Passion", "what will keep you going in a slow month"],
  ["Market research", "what buyers told you they pay now, and what annoys them"],
  ["Niche", "one paragraph about the customer you will serve first"],
  ["Vision", "turnover, team and your own role after three and five years"],
  ["Business canvas", "the nine parts of your business on one spread"],
  ["Team", "the jobs you do today, marked for who could take them"],
  ["Investment", "your budget, with something kept aside for surprises"],
  ["Cash flow", "money in and money out, week by week"],
];
const right = [
  ["Technology", "the one tool you will use for bills and customer records"],
  ["Marketing", "a plan for the month with a fixed budget"],
  ["Sales", "your answers to the objections you hear most"],
  ["Execution", "five numbers to check every Monday"],
  ["Customer service", "what happens, step by step, when somebody complains"],
  ["Mentorship", "three people you will ask for advice, and what you will ask them"],
];

/* 11. What you write: an open book with a centre fold, the fifteen Business 1.0 lessons running across both pages. */
export function BKSpread() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const lines = (list: string[][]) => (
    <dl>
      {list.map(([k, v]) => (
        <div key={k} className="border-b border-[#2b4a7a]/20 py-2.5 text-base leading-[1.55] sm:grid sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4">
          <dt className="font-bold">{t(k)}</dt>
          <dd className="text-black/75">{t(v)}</dd>
        </div>
      ))}
    </dl>
  );
  return (
    <section aria-label={t("What you write in the books")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Lesson by lesson" title="What Goes on the Pages?" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("The kind of thing you write for each Business 1.0 lesson. The printed layout may look a little different.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="rounded-xl bg-paper text-[#0b0a0d] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7)] ring-1 ring-black/10 lg:grid lg:grid-cols-2">
          <div className="p-5 sm:p-9 lg:bg-gradient-to-l lg:from-black/15 lg:to-transparent lg:to-12% lg:p-12">{lines(left)}</div>
          <div className="p-5 pt-0 sm:p-9 sm:pt-0 lg:bg-gradient-to-r lg:from-black/20 lg:to-transparent lg:to-12% lg:p-12">
            {lines(right)}
            <p className="mt-6 font-serif text-[clamp(1.4rem,1.9vw,1.8rem)] italic leading-snug">{t("By the last page you have a plan for your own business, in your own handwriting.")}</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
