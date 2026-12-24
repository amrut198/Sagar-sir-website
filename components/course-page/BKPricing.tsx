"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { courses } from "@/components/home/sections/data";
import { EASE, SectionHeading } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { useRise } from "@/components/mentorship/MT";
import Link from "@/components/shared/SiteLink";
import { photoAlt } from "@/lib/photo-alt";
import { bkPricing, books } from "./worksheet-books";

const amount = (s: string) => Number(s.replace(/\D/g, ""));
const rows = books.map((b) => {
  const course = courses.find((c) => c.id === b.id)!;
  return { ...b, course, both: `₹${(amount(b.price) + amount(course.price)).toLocaleString("en-IN")}` };
});

/* 11. Pricing: a price list with one long row per book. Saying whether you already own the course changes every total and where each button goes. */
export function BKPricing() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const [owned, setOwned] = useState(true);
  const choice = (on: boolean) => `min-h-11 rounded-full px-5 text-base font-semibold transition-colors ${on ? "bg-crimson text-white" : "text-bone hover:bg-veil/10"}`;
  const button = "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 text-center text-base font-semibold";
  return (
    <section id="pricing" aria-label={t("Pricing")} className="scroll-mt-28 pt-24">
      <SectionHeading
        kicker="Pricing"
        title={bkPricing.title}
        aside={
          <div role="group" aria-label={t(bkPricing.ask)} className="flex w-full flex-wrap gap-1 rounded-3xl border border-veil/20 p-1 sm:w-auto sm:rounded-full">
            <button type="button" aria-pressed={owned} onClick={() => setOwned(true)} className={`flex-auto ${choice(owned)}`}>
              {t(bkPricing.have)}
            </button>
            <button type="button" aria-pressed={!owned} onClick={() => setOwned(false)} className={`flex-auto ${choice(!owned)}`}>
              {t(bkPricing.need)}
            </button>
          </div>
        }
      />
      <motion.div {...rise(0, 40)} className="gutter">
        <ul className="divide-y divide-veil/10 overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-veil/10">
          {rows.map((b) => {
            const img = b.course.image!;
            return (
              <li key={b.id} className="group grid grid-cols-1 md:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[20rem_minmax(0,1fr)_13rem_15rem]">
                <div className="relative h-52 overflow-hidden md:row-span-2 md:h-auto xl:row-span-1 xl:min-h-52">
                  <Image
                    src={img.src}
                    alt={photoAlt(img.src)}
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    quality={90}
                    className="object-cover object-[50%_12%] transition-[scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <div className="p-5 pb-0 sm:p-7 md:pb-0 xl:self-center xl:p-8">
                  <h3 className="font-display text-[clamp(1.9rem,2.8vw,2.6rem)] leading-none tracking-wide text-bone">{t(b.title)}</h3>
                  <p className="mt-3 text-base leading-relaxed text-mist">{t(b.text)}</p>
                  {b.meta && <p className="mt-2 text-sm font-semibold text-bone">{t(b.meta)}</p>}
                </div>
                <div className="grid grid-cols-1 gap-4 p-5 sm:p-7 md:grid-cols-2 md:items-center xl:contents">
                  <div aria-live="polite" className="xl:self-center">
                    <motion.p
                      key={owned ? "book" : "both"}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="font-display text-[clamp(3rem,4.4vw,4rem)] leading-none tracking-wide text-bone"
                    >
                      {owned ? b.price : b.both}
                    </motion.p>
                    <p className="mt-2 text-sm text-mist">
                      {owned ? (
                        <>
                          <s>{b.mrp}</s> {t("for the book")}
                        </>
                      ) : (
                        `${t("Course")} ${b.course.price} + ${t("book")} ${b.price}`
                      )}
                    </p>
                  </div>
                  <div className="xl:self-center xl:pr-8">
                    {owned ? (
                      <a href={b.url} target="_blank" rel="noopener noreferrer" aria-label={`${t("Order the book")}: ${t(b.title)}, ${b.price}`} className={`sb-slide-btn text-white ${button}`}>
                        {t("Order the book")} <ArrowRight className="size-4" aria-hidden />
                      </a>
                    ) : (
                      <Link href={b.course.href} aria-label={`${t("See the course")}: ${t(b.course.title)}`} className={`border border-veil/30 text-bone transition-colors hover:border-crimson-2 hover:text-crimson-2 ${button}`}>
                        {t("See the course")} <ArrowRight className="size-4" aria-hidden />
                      </Link>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-mist">
          {t(owned ? bkPricing.noteHave : bkPricing.noteNeed)}{" "}
          <Link href="/refund-policy" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">
            {t("Read the refund policy")}
          </Link>
        </p>
      </motion.div>
    </section>
  );
}
