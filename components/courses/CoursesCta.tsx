"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRightCircle } from "lucide-react";
import { EASE, Particles, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useDesktopLayout } from "@/components/home/fx";

const ACCESS_URL = "https://course.sagarbabar.com/s/authenticate?url=/t/activecourses";

export default function CoursesCta() {
  const reduced = useReducedMotionPref();
  const desktop = useDesktopLayout();
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-8% 0px" },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <section aria-labelledby="courses-cta-title" className="relative isolate flex flex-col items-center overflow-hidden px-4 pb-16 text-center lg:min-h-[80svh] lg:justify-center">
      <div aria-hidden className="absolute inset-0 -z-10 hidden bg-[radial-gradient(60%_50%_at_50%_55%,rgba(229,19,43,0.18),transparent_70%)] lg:block light:opacity-50" />
      {desktop && !reduced && <Particles count={30} className="-z-10" />}

      <motion.p {...rise(0)} className="text-[11px] font-bold uppercase tracking-[0.5em] text-crimson-2">
        The next episode is yours
      </motion.p>
      <motion.h2 {...rise(0.08)} id="courses-cta-title" className="mt-6 font-display uppercase leading-[0.86] text-bone" style={{ fontSize: "clamp(3rem, 9vw, 8rem)" }}>
        <span className="mb-1 block text-[0.42em] text-crimson-2 sm:mb-2">Pick the one problem that costs you most.</span>
        Start there this week.
      </motion.h2>

      <motion.div {...rise(0.18)} className="mt-10 flex flex-wrap justify-center gap-3">
        <Link
          href="/courses/business-1.0"
          className="flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep lg:shadow-[0_0_50px_rgba(229,19,43,0.45)]"
        >
          ▶ START WITH BUSINESS 1.0
        </Link>
        <Link
          href="/courses/ultimate-business-bundle"
          className="flex min-h-12 items-center rounded-full border border-veil/25 px-7 text-sm font-bold tracking-[0.12em] text-bone transition hover:border-bone hover:bg-veil/10"
        >
          GET THE BUNDLE
        </Link>
      </motion.div>

      <motion.p {...rise(0.26)} className="mt-8 text-base text-mist">
        Already a learner?{" "}
        <a
          href={ACCESS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 transition-colors hover:text-crimson-2"
        >
          Access your courses <ArrowRightCircle className="size-4" aria-hidden />
        </a>
      </motion.p>
    </section>
  );
}
