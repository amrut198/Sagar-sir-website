"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Plus } from "lucide-react";
import { faqs } from "./data";
import { EASE, SectionHeading, useReducedMotionPref } from "./sectionFx";
import { useLanguage } from "@/app/i18n";

export default function Faq() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <SectionHeading kicker={t("Before you decide")} title={t(`Common Questions`)} />

      <div className="gutter grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
        <div className="text-base leading-relaxed text-mist">
          <p>{t("Still unsure which step to take first? The course chooser asks a few questions about your business and points you to the right start.")}</p>
          <Link href="/courses/which-course" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-md border border-white/25 px-5 text-sm font-bold text-bone transition hover:border-bone">
            {t("Find the right course")} →
          </Link>
        </div>

        <ul className="border-t border-white/10">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className="border-b border-white/10">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold text-bone transition hover:text-white"
                  >
                    {t(f.q)}
                    <motion.span
                      className="grid size-9 shrink-0 place-items-center rounded-full border border-white/20"
                      animate={{ rotate: isOpen ? 45 : 0, borderColor: isOpen ? "#ff3d5a" : "rgba(255,255,255,0.2)" }}
                      transition={{ duration: reduced ? 0 : 0.35, ease: EASE }}
                      aria-hidden
                    >
                      <Plus className="size-4" />
                    </motion.span>
                  </button>
                </h3>
                <motion.div
                      id={`faq-${i}`}
                      className="overflow-hidden"
                      inert={!isOpen}
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                      transition={{ duration: reduced ? 0 : 0.4, ease: EASE }}
                    >
                      <p className="max-w-3xl pb-6 text-base leading-relaxed text-bone/75">
                        {t(f.a)}
                        {f.link && (
                          <>
                            {" "}
                            <Link href={f.link.href} className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-white">
                              {t(f.link.label)}
                            </Link>
                          </>
                        )}
                      </p>
                </motion.div>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
