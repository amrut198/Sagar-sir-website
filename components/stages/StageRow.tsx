"use client";

import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { useLanguage } from "@/app/i18n";
import { EASE, useReducedMotionPref } from "@/components/home/sections/sectionFx";

/* The six stages; every stage hero links to the other five. */
const stages: { name: string; href: string }[] = [
  { name: "Idea", href: "/stages/idea-stage" },
  { name: "₹0 to ₹10 lakh", href: "/stages/0-to-10-lakh" },
  { name: "₹10 lakh to ₹1 crore", href: "/stages/10-lakh-to-1-crore" },
  { name: "₹1 to ₹2 crore", href: "/stages/1-to-2-crore" },
  { name: "₹2 to ₹10 crore", href: "/stages/2-to-10-crore" },
  { name: "₹10 crore and above", href: "/stages/10-crore-plus" },
];

/* The ruled row under every stage hero, with the current stage marked. */
export default function StageRow({ current }: { current: number }) {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  return (
    <motion.ol aria-label={t("The six business stages by yearly turnover")} className="rail gutter mt-10 flex gap-6 overflow-x-auto bg-ink pb-6 lg:mt-0 lg:grid lg:grid-cols-6 lg:gap-0 lg:pb-7" initial={{ opacity: 0, y: reduced ? 0 : 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35, ease: EASE }}>
      {stages.map((s, i) => {
        const here = i + 1 === current;
        return (
          <li key={s.name} aria-current={here ? "step" : undefined} className={`shrink-0 border-t-2 pt-3 text-base lg:pr-4 ${here ? "border-crimson-2 font-bold text-bone" : "border-veil/20 text-mist"}`}>
            {!here ? (
              <Link href={s.href} className="underline decoration-veil/30 underline-offset-4 transition-colors hover:text-bone">
                {i + 1}. {t(s.name)}
              </Link>
            ) : (
              `${i + 1}. ${t(s.name)}`
            )}
            {here && <span className="block text-sm font-normal text-crimson-2">{t("You are here")}</span>}
          </li>
        );
      })}
    </motion.ol>
  );
}
