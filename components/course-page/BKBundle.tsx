"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { EASE } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { useRise } from "@/components/mentorship/MT";
import { photoAlt } from "@/lib/photo-alt";
import { bundleBook } from "./worksheet-books";

const LOUNGE = "/images/sagar-lounge.webp";

/* 8. The bundle book: the canvas filled in twice, today and wanted, over a full-width photo. */
export function BKBundle() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section aria-label={t("What is in the bundle book")} className="pt-16 lg:pt-24">
      <div className="gutter">
        <motion.div {...rise(0, 40)} className="relative overflow-hidden rounded-2xl bg-[#0b0a0d] text-paper">
          <div className="relative h-64 sm:h-96 lg:absolute lg:inset-0 lg:h-auto">
            <Image src={LOUNGE} alt={photoAlt(LOUNGE)} fill sizes="100vw" quality={90} className="object-cover object-[25%_40%] lg:object-[0%_45%]" />
            <div aria-hidden className="absolute inset-0 hidden bg-linear-to-l from-black/95 via-black/90 via-55% to-transparent to-80% lg:block" />
          </div>
          <div className="relative p-5 sm:p-8 lg:ml-auto lg:w-[60%] lg:p-10 xl:p-12">
            <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide">{t(bundleBook.title)}</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-paper/85">{t(bundleBook.intro)}</p>
            <table className="mt-7 w-full table-fixed border-collapse text-left text-base leading-snug">
              <thead>
                <tr className="font-display text-[clamp(1.5rem,2.4vw,2.2rem)] tracking-wide">
                  <th scope="col" className="w-1/2 pb-3 pr-4 font-normal leading-none">
                    {t(bundleBook.now)}
                  </th>
                  <th scope="col" className="w-1/2 pb-3 pl-4 font-normal leading-none text-[#ff3d5a] sm:pl-6">
                    {t(bundleBook.next)}
                  </th>
                </tr>
              </thead>
              <tbody>
                {bundleBook.rows.map((r, i) => (
                  <tr key={r.k} className="border-t border-paper/25 align-top">
                    <td className="py-4 pr-4">
                      <span className="mb-1 block text-sm text-haze">{t(r.k)}</span>
                      {t(r.now)}
                    </td>
                    <td className="py-4 pl-4 sm:pl-6">
                      <motion.span
                        className="block"
                        initial={{ opacity: reduced ? 1 : 0, x: reduced ? 0 : -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-8% 0px" }}
                        transition={{ duration: 0.7, delay: reduced ? 0 : 0.4 + i * 0.2, ease: EASE }}
                      >
                        <span className="mb-1 block text-sm text-haze">{t(r.k)}</span>
                        <span className="font-semibold">{t(r.next)}</span>
                      </motion.span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-t border-paper/25 pt-4 text-base leading-relaxed text-paper/85">{t(bundleBook.note)}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
