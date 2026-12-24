"use client";

import { motion } from "motion/react";
import { FileSpreadsheet, Languages, PenLine, Store, Timer, type LucideIcon } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";

const points: { title: string; text: string; icon: LucideIcon; span: string }[] = [
  {
    title: "Short lessons",
    text: "No long lectures. In Business 1.0, for example, about 31 lessons fit into three hours, so one lesson is over before the next customer walks in.",
    icon: Timer,
    span: "lg:col-span-3",
  },
  {
    title: "Simple Marathi",
    text: "Business terms such as niche, value proposition and cash flow are explained with everyday examples, not left as jargon.",
    icon: Languages,
    span: "lg:col-span-3",
  },
  {
    title: "Worksheets about your own business",
    text: "You answer questions about your own shop, service or unit, not somebody else's. In Business 1.0 you can write in English or Marathi.",
    icon: PenLine,
    span: "lg:col-span-2",
  },
  {
    title: "Templates you keep",
    text: "Business 1.0 leaves you with two working files: a one-page canvas for the plan and an Excel sheet for the cash.",
    icon: FileSpreadsheet,
    span: "lg:col-span-2",
  },
  {
    title: "Local examples",
    text: "Tiffin services, kirana shops, agencies, clinics, small manufacturers and farm businesses rather than case studies of large multinational companies.",
    icon: Store,
    span: "lg:col-span-2",
  },
];

export default function HowBuilt() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  return (
    <section aria-label={t("How the courses are built")} className="pt-16">
      <SectionHeading kicker="The format" title="How the Courses Are Built" />
      <div className="gutter">
        <ol className="grid gap-px overflow-hidden rounded-2xl bg-veil/10 sm:grid-cols-2 lg:grid-cols-6">
          {points.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.li
                key={p.title}
                className={`group relative bg-ink-2 p-6 transition-colors duration-500 hover:bg-ink-3 sm:p-7 ${p.span} ${i === points.length - 1 ? "sm:col-span-2 lg:col-span-2" : ""}`}
                initial={{ opacity: 0, y: reduced ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-6% 0px" }}
                transition={{ duration: 0.7, delay: i * 0.06, ease: EASE }}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-4xl leading-none text-crimson-2/80 transition-colors group-hover:text-crimson-2">{String(i + 1).padStart(2, "0")}</span>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-veil/15 text-bone/80 transition-colors group-hover:border-crimson-2/50 group-hover:text-crimson-2">
                    <Icon className="size-5" aria-hidden />
                  </span>
                </div>
                <p className={`mt-5 font-semibold leading-snug text-bone ${i < 2 ? "text-xl sm:text-2xl" : "text-lg"}`}>{t(p.title)}</p>
                <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-mist">{t(p.text)}</p>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
