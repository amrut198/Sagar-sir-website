"use client";

import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight, MessageCircle, PlayCircle, UsersRound } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { crimson } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";

export default function CoursesOrMentorship() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: reduced ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-6% 0px" },
    transition: { duration: 0.7, delay, ease: EASE },
  });

  return (
    <section aria-label={t("Courses or mentorship")} className="pt-16">
      <SectionHeading kicker="Which path fits you" title="Courses or Mentorship?" />

      <div className="gutter grid gap-4 lg:grid-cols-2">
        <motion.div {...reveal()} className="flex flex-col rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 sm:p-8">
          <span className="grid size-12 place-items-center rounded-full border border-veil/15 text-crimson-2">
            <PlayCircle className="size-6" aria-hidden />
          </span>
          <p className="mt-6 font-display text-[clamp(2.4rem,4vw,3.4rem)] leading-[0.9] tracking-wide text-bone">{t("Courses")}</p>
          <p className="mt-3 text-base leading-relaxed text-bone/85">{t("A method and the worksheets to apply it on your own.")}</p>
          <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.24em] text-smoke">{t("Suits")}</p>
          <ul className="mt-2 flex-1 space-y-2 text-base text-mist">
            <li>{t("Most owners below ₹2 crore turnover")}</li>
            <li>{t("Anyone who prefers to learn at their own pace")}</li>
          </ul>
          <a
            href="#all-courses"
            className="mt-8 inline-flex min-h-12 items-center gap-2 self-start rounded-full border border-veil/25 px-6 text-sm font-bold tracking-[0.12em] text-bone transition hover:border-bone hover:bg-veil/10"
          >
            {t("SEE THE COURSES")} <ArrowRight className="size-4" aria-hidden />
          </a>
        </motion.div>

        <motion.div {...reveal(0.08)} className="relative isolate flex flex-col overflow-hidden rounded-2xl p-6 ring-1 ring-white/10 sm:p-8">
          <PosterBackdrop palette={crimson} className="-z-10" />
          <span className="grid size-12 place-items-center rounded-full border border-white/25 text-paper">
            <UsersRound className="size-6" aria-hidden />
          </span>
          <p className="mt-6 font-display text-[clamp(2.4rem,4vw,3.4rem)] leading-[0.9] tracking-wide text-paper">{t("6-Month Mentorship")}</p>
          <p className="mt-3 text-base leading-relaxed text-paper/90">{t("A six-month program with group sessions, one-on-one time and weekly reviews.")}</p>
          <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.24em] text-paper/70">{t("Suits")}</p>
          <p className="mt-2 flex-1 text-base leading-relaxed text-haze">{t("Owners whose business is running but stuck, especially when the owner has become the bottleneck.")}</p>
          <Link
            href="/mentorship"
            className="mt-8 inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-paper px-6 text-sm font-bold tracking-[0.12em] text-[#0b0a0d] transition hover:bg-white"
          >
            {t("SEE THE MENTORSHIP")} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </motion.div>
      </div>

      <motion.div
        {...reveal(0.12)}
        className="gutter mt-4"
      >
        <div className="flex flex-col gap-5 rounded-2xl border border-dashed border-veil/20 p-6 sm:flex-row sm:items-center sm:p-7">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-crimson text-white">
            <MessageCircle className="size-5" aria-hidden />
          </span>
          <p className="flex-1 text-base leading-relaxed text-mist">
            <span className="font-semibold text-bone">{t("Whichever path you choose,")}</span> {t("the free Growth Community on WhatsApp suits everyone.")}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href="/growth"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-6 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep"
            >
              {t("JOIN FREE")} <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link href="/programs" className="text-sm font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 transition-colors hover:text-crimson-2">
              {t("Compare all programs")}
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
