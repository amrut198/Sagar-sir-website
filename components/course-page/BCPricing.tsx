"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { courses } from "@/components/home/sections/data";
import { EASE, SectionHeading } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { useRise } from "@/components/mentorship/MT";
import Link from "@/components/shared/SiteLink";
import { photoAlt } from "@/lib/photo-alt";
import { bcEnrolUrl, bcPricing } from "./business-canvas";

const find = (id: string) => courses.find((c) => c.id === id)!;
const canvas = find("business-canvas");

/* 11. Pricing: one wide crimson card with the price and what is inside; Sagar rises out of its top edge, and two larger courses sit in the strip below. */
export function BCPricing() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section id="pricing" aria-label={t("Pricing")} className="scroll-mt-28 pt-24">
      <SectionHeading kicker="Pricing" title={bcPricing.title} />
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} className="gutter">
        <div className="relative rounded-t-2xl bg-blaze-deep text-paper lg:pr-[25rem] xl:pr-[32rem]">
          <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 md:grid-cols-2 lg:min-h-[27rem] lg:gap-10 lg:p-10">
            <div className="flex flex-col">
              <h3 className="text-lg font-semibold leading-snug">{t(canvas.title)}</h3>
              <p className="mt-4 flex items-baseline gap-3">
                <span className="font-display text-[4.6rem] leading-none tracking-wide">{canvas.price}</span>
                <s className="text-lg">{canvas.mrp}</s>
              </p>
              <p className="mt-2 text-base leading-relaxed">{t(bcPricing.terms)}</p>
              <a
                href={bcEnrolUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-paper px-6 text-center text-base font-semibold text-[#0b0a0d] transition-colors hover:bg-white md:mt-auto"
              >
                {t("Enrol for {price}").replace("{price}", canvas.price)}
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </a>
            </div>
            <div>
              <h3 className="text-lg font-semibold leading-snug">{t("What you get")}</h3>
              <ul className="mt-4 divide-y divide-paper/25 border-t border-paper/25">
                {bcPricing.points.map((p) => (
                  <li key={p} className="flex gap-3 py-3.5 text-base leading-snug">
                    <Check className="mt-0.5 size-4 shrink-0" strokeWidth={3} aria-hidden /> {t(p)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mx-auto aspect-[1134/1165] w-64 overflow-hidden sm:w-80 lg:absolute lg:bottom-0 lg:right-4 lg:w-[23rem] xl:right-6 xl:w-[30.5rem]">
            <motion.div
              className="relative size-full"
              variants={{ hidden: { y: reduced ? "0%" : "45%" }, show: { y: "0%", transition: { duration: 1.1, ease: EASE } } }}
            >
              <Image src="/images/sagar-blazer.webp" alt={photoAlt("/images/sagar-blazer.webp")} fill sizes="(max-width: 1024px) 320px, 488px" quality={90} className="object-cover object-top" />
            </motion.div>
          </div>
        </div>

        <ul className="grid grid-cols-1 divide-y divide-veil/10 overflow-hidden rounded-b-2xl bg-ink-2 ring-1 ring-inset ring-veil/10 md:grid-cols-2 md:divide-x md:divide-y-0">
          {bcPricing.larger.map((l) => {
            const c = find(l.id);
            return (
              <li key={l.id}>
                <Link href={l.href} className="group flex h-full items-start justify-between gap-5 p-6 transition-colors hover:bg-ink-3 focus-visible:!-outline-offset-4 sm:p-8 lg:px-10">
                  <span>
                    <span className="block text-lg font-semibold leading-snug text-bone">{t(l.when)}</span>
                    <span className="mt-1.5 block text-base leading-relaxed text-mist">{t(l.text)}</span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block font-display text-4xl leading-none tracking-wide text-bone">{c.price}</span>
                    <ArrowRight className="ml-auto mt-3 size-5 text-crimson-2 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <motion.p {...rise()} className="mt-5 text-base leading-relaxed text-mist">
          {t(bcPricing.before)}{" "}
          <Link href="/refund-policy" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">
            {t("Read the refund policy")}
          </Link>
        </motion.p>
      </motion.div>
    </section>
  );
}
