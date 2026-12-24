"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { courses } from "@/components/home/sections/data";
import { EASE, SectionHeading } from "@/components/home/sections/sectionFx";
import Link from "@/components/shared/SiteLink";
import { photoAlt } from "@/lib/photo-alt";
import { useLanguage } from "@/app/i18n";
import { useRise } from "./LG";
import { lgEnrolUrl, lgPricing } from "./linkedin-growth";

const course = courses.find((c) => c.id === "linkedin-growth")!;
const PHOTO = "/images/course-linkedin.webp";

/* 14. Pricing: a light price card beside Sagar's photo, sitting on the seven days of the money-back guarantee. A crimson line runs from the day you pay to the day you decide. */
export function LGPricing() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  const last = lgPricing.days.length - 1;
  return (
    <section id="pricing" aria-label={t("Pricing")} className="scroll-mt-28 pt-24">
      <SectionHeading kicker="Pricing" title={lgPricing.title} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="overflow-hidden rounded-2xl bg-[#0b0a0d] ring-1 ring-veil/10">
          <div className="grid grid-cols-1 bg-paper text-[#0b0a0d] lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
            <div className="relative h-80 sm:h-[26rem] lg:h-auto">
              <Image src={PHOTO} alt={photoAlt(PHOTO)} fill sizes="(max-width: 1024px) 100vw, 40vw" quality={90} className="object-cover object-[45%_0%]" />
            </div>
            <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 md:grid-cols-2 lg:min-h-[26rem] lg:gap-10 lg:p-10">
              <div className="flex flex-col">
                <h3 className="text-lg font-semibold leading-snug">{t(course.title)}</h3>
                <p className="mt-4 flex flex-wrap items-baseline gap-x-3">
                  <span className="font-display text-[4.6rem] leading-none tracking-wide">{course.price}</span>
                  <s className="text-lg">{course.mrp}</s>
                </p>
                <p className="mt-2 text-base leading-relaxed">{t(lgPricing.terms)}</p>
                <a
                  href={lgEnrolUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sb-slide-btn group mt-8 flex min-h-13 items-center justify-center gap-2 rounded-full px-5 text-center text-base font-semibold text-white md:mt-auto"
                >
                  {t("Join for {price}").replace("{price}", course.price)}
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                </a>
              </div>
              <div>
                <h3 className="text-lg font-semibold leading-snug">{t("What you get")}</h3>
                <ul className="mt-4 divide-y divide-black/15 border-t border-black/15">
                  {lgPricing.points.map((p) => (
                    <li key={p} className="flex gap-3 py-3.5 text-base leading-snug">
                      <Check className="mt-0.5 size-4 shrink-0 text-crimson" strokeWidth={3} aria-hidden /> {t(p)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="p-6 text-paper sm:p-8 lg:p-10">
            <h3 className="text-lg font-semibold leading-snug">{t(lgPricing.daysTitle)}</h3>
            <div className="relative mt-6">
              <span aria-hidden className="absolute inset-x-0 top-0 hidden h-0.5 bg-paper/20 lg:block" />
              <motion.span
                aria-hidden
                className="absolute inset-x-0 top-0 hidden h-0.5 origin-left bg-[#ff3d5a] lg:block"
                initial={{ scaleX: reduced ? 1 : 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 2.2, ease: EASE }}
              />
              <ol className="grid grid-cols-1 lg:grid-cols-7">
                {lgPricing.days.map((d, i) => (
                  <motion.li
                    key={d}
                    initial={{ opacity: reduced ? 1 : 0.35 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{ duration: 0.5, delay: reduced ? 0 : i * 0.14 }}
                    className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-baseline gap-x-4 border-t border-paper/20 py-3.5 first:border-t-0 lg:block lg:border-t-0 lg:pb-0 lg:pr-5 lg:pt-5"
                  >
                    <span className={`block font-display text-3xl leading-none tracking-wide ${i === 0 || i === last ? "text-[#ff3d5a]" : ""}`}>{t(`Day ${i + 1}`)}</span>
                    <span className="block text-base leading-snug lg:mt-2.5">{t(d)}</span>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </div>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-mist">
          {t(lgPricing.refund)}{" "}
          <Link href="/refund-policy" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">
            {t("Read the refund policy")}
          </Link>
        </p>
      </motion.div>
    </section>
  );
}
