"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useDesktopLayout } from "@/components/home/fx";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { useRise } from "@/components/mentorship/MT";
import Link from "@/components/shared/SiteLink";
import { photoAlt } from "@/lib/photo-alt";
import { bcTeacher, blocks } from "./business-canvas";

const PHOTO = "/images/course-s4.webp";
const DROPS = [0, 120, 48, 176];

function Piece({ i, q, answer, progress, moving }: { i: number; q: string; answer: string; progress: MotionValue<number>; moving: boolean }) {
  const { t } = useLanguage();
  const y = useTransform(progress, [0, 1], [DROPS[i], 0]);
  return (
    <motion.li
      style={moving ? { y } : undefined}
      className="border-t border-veil/15 py-5 lg:relative lg:h-[38rem] lg:overflow-hidden lg:border-0 lg:bg-[#0e0e13] lg:py-0 lg:first:rounded-l-2xl lg:last:rounded-r-2xl"
    >
      <div aria-hidden className="absolute inset-y-0 hidden w-[calc(400%+18px)] lg:block" style={{ left: `calc(${-i} * (100% + 6px))` }}>
        <Image src={PHOTO} alt="" fill sizes="100vw" quality={90} className="object-cover object-[56%_50%]" />
      </div>
      <div aria-hidden className="absolute inset-0 hidden bg-linear-to-t from-black via-black/75 via-40% to-transparent to-75% lg:block" />
      <div className="lg:absolute lg:inset-x-0 lg:bottom-0 lg:flex lg:h-72 lg:flex-col xl:h-56 lg:p-6">
        <h3 className="font-display text-[clamp(1.9rem,2.7vw,2.6rem)] leading-[0.95] tracking-wide text-bone lg:text-paper">{t(q)}</h3>
        <p className="mt-2 text-base leading-relaxed text-mist lg:mt-3 lg:text-paper/85">{t(answer)}</p>
      </div>
    </motion.li>
  );
}

/* 2. Why this tool: one wide photo of Sagar in four pieces, one canvas question on each. The pieces slide into a single picture as you scroll. */
export function BCWhy() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  const desktop = useDesktopLayout();
  const list = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start end", "start 0.4"] });

  return (
    <section aria-label={t("Why this tool")} className="pt-20">
      <div className="[&_h2]:max-w-[11.5em]">
        <SectionHeading kicker={bcTeacher.kicker} title={bcTeacher.title} />
      </div>
      <div className="gutter">
        <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[2/1] lg:hidden">
          <Image src={PHOTO} alt={photoAlt(PHOTO)} fill sizes="(max-width: 1024px) 100vw, 1px" quality={90} className="object-cover object-[68%_50%]" />
        </div>
        <div ref={list}>
          <ol className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4 lg:gap-[6px]">
            {bcTeacher.questions.map((x, i) => (
              <Piece key={x.q} i={i} q={x.q} answer={blocks.find((b) => b.key === x.block)!.bakery} progress={scrollYProgress} moving={desktop && !reduced} />
            ))}
          </ol>
        </div>
        <p className="mt-3 text-sm text-mist">{t(bcTeacher.note)}</p>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-2 lg:gap-16">
          <motion.div {...rise()} className="space-y-4 text-base leading-relaxed text-mist">
            <p className="text-lg font-semibold leading-snug text-bone">{t(bcTeacher.lead)}</p>
            <p>{t(bcTeacher.anyone)}</p>
            <p>
              {t(bcTeacher.module)}{" "}
              <Link href="/courses/business-1.0" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">
                {t("See Business 1.0")}
              </Link>
            </p>
          </motion.div>
          <motion.div {...rise(0.1)}>
            <p className="text-lg font-semibold leading-snug text-bone">{t("Taught by Sagar Babar")}</p>
            <p className="mt-4 text-base leading-relaxed text-mist">{t(bcTeacher.bio)}</p>
            <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-veil/15 pt-5">
              {bcTeacher.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-sm leading-snug text-mist">{t(s.label)}</dt>
                  <dd className="font-display text-4xl leading-none tracking-wide text-bone sm:text-5xl">{s.n}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
