"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Check, Plus } from "lucide-react";
import { courses } from "@/components/home/sections/data";
import { EASE, SectionHeading } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { useRise } from "@/components/mentorship/MT";
import Link from "@/components/shared/SiteLink";
import { photoAlt } from "@/lib/photo-alt";
import { ubEnrolUrl } from "./bundle";
import { smEnrolUrl } from "./sales-marketing";

const find = (id: string) => courses.find((c) => c.id === id)!;
const single = find("sales-marketing");
const bundle = find("ultimate-bundle");
const extras = [
  { course: find("business-1"), text: "Idea, team, investment and cash flow, in 15 modules." },
  { course: find("business-canvas"), text: "Your whole business planned on one page." },
];
const rupees = (s: string) => Number(s.replace(/\D/g, ""));
const more = (rupees(bundle.price) - rupees(single.price)).toLocaleString("en-IN");
const apart = extras.reduce((n, e) => n + rupees(e.course.price), 0).toLocaleString("en-IN");

const offers = {
  one: { name: "Sales & Marketing", price: single.price, mrp: single.mrp, href: smEnrolUrl, points: ["8 sales topics and 9 marketing topics", "Taught in Marathi, with examples from shops and services", "Methods that work with a notebook, no software needed"] },
  all: { name: "All three courses", price: bundle.price, mrp: bundle.mrp, href: ubEnrolUrl, points: ["Sales & Marketing, all 17 topics", "Business 1.0, all 15 modules with worksheets", "Business Canvas, the one-page plan"] },
};

/* 11. Pricing: one order card that grows. Adding the other two courses slides their photos open and changes the price and the button. */
export function SMPricing() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const [all, setAll] = useState(false);
  const offer = all ? offers.all : offers.one;
  const slide = "transition-[flex-grow,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";
  return (
    <section id="pricing" aria-label={t("Pricing")} className="scroll-mt-28 pt-24">
      <SectionHeading kicker="Pricing" title="Pay Once. Start Today." aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("One payment on course.sagarbabar.com. There is no monthly fee.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="flex flex-col gap-2 lg:h-[40rem] lg:flex-row">
          <div className="flex min-w-0 flex-col gap-2 lg:flex-1 lg:flex-row">
            <div className="relative h-80 min-w-0 overflow-hidden rounded-2xl sm:h-[28rem] lg:h-auto lg:grow-[6] lg:basis-0">
              <Image src="/images/course-sales-marketing.webp" alt={photoAlt("/images/course-sales-marketing.webp")} fill sizes="(max-width: 1024px) 100vw, 60vw" quality={90} className="object-cover object-[50%_20%]" />
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 via-45% to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                <h3 className="font-display text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[0.92] tracking-wide text-paper">{t(single.title)}</h3>
                <p className="mt-2 max-w-md text-base leading-relaxed text-haze">{t(single.logline)}</p>
              </div>
            </div>
            <div className={`flex min-w-0 gap-2 lg:basis-0 ${slide} ${all ? "lg:grow-[7]" : "lg:grow-[1.7]"}`}>
              {extras.map(({ course: c, text }) => (
                <div key={c.id} className={`relative h-56 min-w-0 flex-1 overflow-hidden rounded-2xl bg-[#0e0e13] lg:h-auto ${slide} ${all ? "" : "grayscale"}`}>
                  <Image src={c.image!.src} alt={photoAlt(c.image!.src)} fill sizes="(max-width: 1024px) 60vw, 45vw" quality={90} style={{ objectPosition: c.image!.position }} className="object-cover" />
                  <div aria-hidden className={`absolute inset-0 bg-linear-to-t from-black/90 to-black/10 transition-opacity duration-700 ${all ? "" : "lg:bg-black/50"}`} />
                  <div className={`absolute bottom-0 left-0 w-full p-4 transition-opacity lg:p-5 ${all ? "lg:opacity-100 lg:delay-300 lg:duration-500" : "lg:opacity-0"}`}>
                    <h3 className="font-display text-2xl leading-none tracking-wide text-paper lg:text-3xl">{t(c.title)}</h3>
                    <p className="mt-1.5 text-sm leading-snug text-haze">{t(text)}</p>
                    <p className="mt-1.5 text-sm text-haze">{t("{price} on its own").replace("{price}", c.price)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 flex-col rounded-2xl bg-paper p-6 text-[#0b0a0d] ring-1 ring-veil/10 sm:p-8 lg:w-[25rem]">
            <div aria-live="polite">
              <p className="text-lg font-semibold">{t(offer.name)}</p>
              <p className="mt-3 flex items-baseline gap-3">
                <motion.span key={offer.price} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE }} className="font-display text-[4.6rem] leading-none tracking-wide">
                  {offer.price}
                </motion.span>
                <s className="text-lg">{offer.mrp}</s>
              </p>
              <p className="mt-1 text-sm">{t("One-time payment")}</p>
            </div>
            <ul className="mt-6 space-y-3 border-t border-black/15 pt-5">
              {offer.points.map((p) => (
                <li key={p} className="flex gap-3 text-base leading-snug">
                  <Check className="mt-0.5 size-4 shrink-0 text-crimson" strokeWidth={3} aria-hidden /> {t(p)}
                </li>
              ))}
            </ul>
            <button
              type="button"
              aria-pressed={all}
              onClick={() => setAll((v) => !v)}
              className={`mt-6 flex items-center gap-4 rounded-xl border-2 p-4 text-left transition-colors lg:mt-auto ${all ? "border-crimson bg-crimson/5" : "border-black/20 hover:border-crimson"}`}
            >
              <span aria-hidden className={`grid size-7 shrink-0 place-items-center rounded-md border-2 ${all ? "border-crimson bg-crimson text-white" : "border-black/40"}`}>
                {all ? <Check className="size-4" strokeWidth={3} /> : <Plus className="size-4" strokeWidth={2.5} />}
              </span>
              <span>
                <span className="block text-base font-semibold leading-snug">{t("Add two more courses for {price}").replace("{price}", `₹${more}`)}</span>
                <span className="mt-0.5 block text-sm leading-snug">{t("Business 1.0 and Business Canvas cost {price} separately.").replace("{price}", `₹${apart}`)}</span>
              </span>
            </button>
            <a href={offer.href} target="_blank" rel="noopener noreferrer" className="sb-slide-btn mt-4 flex min-h-13 items-center justify-center rounded-full px-5 text-center text-base font-semibold text-white">
              {t(all ? "Get all three for {price}" : "Enrol for {price}").replace("{price}", offer.price)}
            </a>
          </div>
        </div>
        <p className="mt-5 text-base leading-relaxed text-mist">
          {t("The printed worksheet book is ₹199 extra for buyers.")}{" "}
          <Link href="/courses/worksheet-books" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{t("See the book")}</Link>{" "}
          {t("or")}{" "}
          <Link href="/refund-policy" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{t("read the refund policy")}</Link>{" "}
          {t("before you pay.")}
        </p>
      </motion.div>
    </section>
  );
}
