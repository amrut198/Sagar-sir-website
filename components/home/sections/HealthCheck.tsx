"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useLanguage } from "@/app/i18n";
import { SectionHeading } from "./sectionFx";
import { useRise } from "@/components/mentorship/MT";

const checks = [
  { ask: "Do you know the profit on your three best-selling items?", no: "Count every cost, including packing, wastage and your own time. The purchase price alone will mislead you.", drop: "lg:mt-16" },
  { ask: "Can you say how much customers owe you today?", no: "If you have to open three notebooks to answer, make one list with names, amounts and dates.", drop: "lg:mt-28" },
  { ask: "Do more than half your sales come from repeat customers?", no: "If they do not, find out why people buy once and stop, before you spend on advertising.", drop: "lg:mt-10" },
  { ask: "Could the business run for one week without you?", no: "Write down the jobs that would stop. The first one on that list is the first one to hand over.", drop: "lg:mt-24" },
  { ask: "Is business money kept apart from household money?", no: "A second bank account is enough to begin. Without it you cannot tell if the business earned anything.", drop: "lg:mt-14" },
];

const result = "Mostly no? Business 1.0 covers pricing, cash flow, customers and team in that order. If you said yes to most of them and growth has still stopped, the trouble is usually in sales or in systems, so look at Sales & Marketing or the mentorship. If you were not sure how to answer, begin by writing down your sales every evening for two weeks.";

/* A five-minute health check: five shop tags hang on strings of different lengths across a photo of a store room. */
export default function HealthCheck() {
  const { rise } = useRise();
  const { t } = useLanguage();
  return (
    <section aria-label="A five-minute health check for your business">
      <SectionHeading kicker={t("Before you buy any course")} title={t("A Five-Minute Health Check")} aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("Answer yes or no to each one. If you say no to three or more, begin with the basics.")}</p>} />
      <div className="relative isolate overflow-hidden bg-[#07070a]">
        <Image src="/images/msme/stock.webp" alt="Hundreds of yellow crates and boxes in a large store" fill sizes="(max-width: 1024px) 180vw, 100vw" quality={90} className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[#07070a]/45" />
        <ul className="gutter grid gap-5 py-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4 lg:pb-16 lg:pt-0">
          {checks.map((c, k) => (
            <motion.li key={c.ask} {...rise(k * 0.06, -30)} className={`relative ${c.drop}`}>
              <span aria-hidden className="absolute bottom-full left-1/2 hidden h-32 w-px bg-white/70 lg:block" />
              <article className="relative h-full rounded-2xl bg-paper px-5 pb-6 pt-11 text-[#0b0a0d] shadow-[0_24px_50px_-18px_rgba(0,0,0,0.8)]">
                <span aria-hidden className="absolute left-1/2 top-4 size-4 -translate-x-1/2 rounded-full bg-[#07070a]/80" />
                <h3 className="text-xl font-bold leading-snug">{t(c.ask)}</h3>
                <p className="mt-3 text-base leading-[1.6] text-black/75">{t(c.no)}</p>
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
      <motion.p {...rise()} className="gutter mt-7 text-base leading-[1.75] text-mist lg:text-lg">
        <span className="block max-w-4xl">{t(result)}</span>
      </motion.p>
    </section>
  );
}
