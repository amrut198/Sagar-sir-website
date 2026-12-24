"use client";

import { photoAlt } from "@/lib/photo-alt";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowRight, Briefcase, CalendarDays, ClipboardList, Home, LayoutGrid, LineChart, Store, Wallet, X } from "lucide-react";
import { crimson, ember, gold } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useLanguage } from "@/app/i18n";
import { ACCESS_URL } from "./business-1";
import { byId, trioIcons, useRise } from "./UB";
import { chooser, documents, notIncluded, personas, sixWeeks, trio, ubAfterPay, ubFaqs, ubMistakes, ubQuote } from "./bundle";

/* 7. The six-week plan as a timeline: one row per course, bars across the weeks it takes. */
export function UBSixWeeks() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { once: true, margin: "-15% 0px" });

  return (
    <section aria-label={t("A six-week study plan")} className="pt-24">
      <SectionHeading kicker="A suggested pace" title="A Six-Week Study Plan for the Bundle" />
      <div className="gutter">
        <div ref={ref} className="rail overflow-x-auto rounded-2xl bg-ink-2 p-5 ring-1 ring-veil/10 sm:p-7" role="region" aria-label={t("Six-week timeline")} tabIndex={0}>
          <div className="min-w-[36rem]">
            <div className="grid grid-cols-[9rem_repeat(6,minmax(0,1fr))] gap-2 pb-3">
              <span />
              {[1, 2, 3, 4, 5, 6].map((w) => (
                <span key={w} className="text-center text-[11px] font-bold uppercase tracking-[0.2em] text-smoke">
                  {t(`Week ${w}`)}
                </span>
              ))}
            </div>
            {sixWeeks.bars.map((b, i) => {
              const Icon = trioIcons[b.course];
              return (
                <div key={b.label} className="grid grid-cols-[9rem_repeat(6,minmax(0,1fr))] items-center gap-2 border-t border-veil/10 py-3">
                  <span className="flex items-center gap-2 text-sm font-semibold text-bone">
                    <Icon className="size-4 shrink-0 text-crimson-2" aria-hidden /> {t(b.label)}
                  </span>
                  <motion.span
                    className="flex h-11 origin-left items-center rounded-lg bg-crimson px-3 text-xs font-bold text-white"
                    style={{ gridColumn: `${b.from + 1} / ${b.to + 2}` }}
                    initial={{ scaleX: reduced ? 1 : 0 }}
                    animate={on ? { scaleX: 1 } : undefined}
                    transition={{ duration: 0.7, delay: reduced ? 0 : 0.2 + i * 0.45, ease: EASE }}
                  >
                    {t(`${b.to - b.from + 1} ${b.to === b.from ? "week" : "weeks"}`)}
                  </motion.span>
                </div>
              );
            })}
          </div>
        </div>
        <ol className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {sixWeeks.weeks.map((w, i) => (
            <motion.li
              key={w.w}
              className="rounded-xl bg-ink-2 p-4 ring-1 ring-veil/10"
              initial={{ opacity: 0, y: reduced ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-6% 0px" }}
              transition={{ duration: 0.5, delay: reduced ? 0 : i * 0.08, ease: EASE }}
            >
              <p className="font-display text-2xl leading-none text-crimson-2">{t(w.w)}</p>
              <p className="mt-2 text-sm leading-relaxed text-bone/85">{t(w.t)}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 8. The five documents: what stays with the business after the videos end, each with how often to use it. */
export function UBDocuments() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const icons = [LayoutGrid, Wallet, LineChart, ClipboardList, CalendarDays];
  return (
    <section aria-label={t("The five documents you will keep using")} className="pt-24">
      <SectionHeading kicker="The real output" title="Five Documents You Will Keep Using" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("The videos end. These five working documents are what stay with the business.")}</p>} />
      <ol className="gutter grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {documents.map((d, i) => {
          const Icon = icons[i];
          return (
            <motion.li
              key={d.title}
              className="group flex flex-col rounded-2xl bg-ink-2 p-5 ring-1 ring-veil/10 transition hover:-translate-y-1 hover:ring-crimson-2/40"
              initial={{ opacity: 0, y: reduced ? 0 : 30, rotate: reduced ? 0 : i % 2 ? 2 : -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-6% 0px" }}
              transition={{ duration: 0.6, delay: reduced ? 0 : i * 0.1, ease: EASE }}
            >
              <span className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-xl bg-crimson text-white transition-transform group-hover:scale-110">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="font-display text-3xl leading-none text-veil/25">{i + 1}</span>
              </span>
              <h3 className="mt-5 text-lg font-semibold leading-snug text-bone">{t(d.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{t(d.text)}</p>
              <span className="mt-auto pt-4">
                <span className="inline-flex rounded-full bg-crimson-2/10 px-3 py-1 text-xs font-bold text-crimson-2 ring-1 ring-crimson-2/25">{t(d.when)}</span>
              </span>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}

/* 9. Mistakes when buying a bundle: a two-by-two of crossed-out habits. */
export function UBMistakes() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Mistakes people make with a course bundle")} className="pt-24">
      <SectionHeading kicker="Avoid these" title="Mistakes People Make With a Course Bundle" />
      <ul className="gutter grid grid-cols-1 gap-3 md:grid-cols-2">
        {ubMistakes.map((m, i) => (
          <motion.li key={m.title} {...rise((i % 2) * 0.1)} className="flex gap-4 rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-crimson-2/10 text-crimson-2 ring-1 ring-crimson-2/30">
              <X className="size-5" aria-hidden />
            </span>
            <span>
              <span className="block text-lg font-semibold text-bone">{t(m.title)}</span>
              <span className="mt-1 block text-base leading-relaxed text-mist">{t(m.text)}</span>
            </span>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

/* 10. Three people the bundle is built for: poster cards in the home page style. */
export function UBPersonas() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const palettes = [crimson, gold, ember];
  const icons = [Briefcase, Store, Home];
  return (
    <section aria-label={t("Who the bundle is built for")} className="pt-24">
      <SectionHeading kicker="Built for" title="Three People the Bundle Is Built For" />
      <ul className="gutter grid grid-cols-1 gap-4 md:grid-cols-3">
        {personas.map((p, i) => {
          const Icon = icons[i];
          return (
            <motion.li
              key={p.title}
              className="group"
              initial={{ opacity: 0, y: reduced ? 0 : 40, filter: reduced ? "blur(0px)" : "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-5% 0px" }}
              transition={{ duration: 0.6, delay: reduced ? 0 : i * 0.12, ease: EASE }}
            >
              <div className="relative flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-xl p-6 ring-1 ring-white/10 transition duration-500 lg:group-hover:-translate-y-2 lg:group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,61,90,0.6)]">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                  <PosterBackdrop palette={palettes[i]}>
                    <Icon aria-hidden className="absolute -right-8 -top-8 size-52 text-white/[0.07]" strokeWidth={1.25} />
                  </PosterBackdrop>
                </div>
                <span className="absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-white/40 bg-black/40 text-paper backdrop-blur transition group-hover:bg-paper group-hover:text-[#0b0a0d]">
                  <Icon className="size-4" aria-hidden />
                </span>
                <div className="relative">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#ff3d5a]">{t("Person")} {String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-1 font-display text-[2.2rem] leading-[0.95] tracking-wide text-paper">{t(p.title)}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-haze">{t(p.text)}</p>
                </div>
              </div>
            </motion.li>
          );
        })}
      </ul>
      <p className="gutter mt-6 max-w-3xl text-base text-mist">{t("If none of these sound like you, a single course is probably the better buy. There is no point paying for three courses to use one.")}</p>
    </section>
  );
}

/* 11. Bundle or single course: pick your situation, see the recommendation. */
export function UBChooser() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const [sel, setSel] = useState(0);
  const c = chooser[sel];
  const bundlePick = c.pick === "Bundle";

  return (
    <section aria-label={t("Bundle or single course")} className="pt-24">
      <SectionHeading kicker="Bundle or single course?" title="Pick Your Situation" />
      <div className="gutter grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div role="radiogroup" aria-label={t("Your situation")} className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {chooser.map((x, i) => (
            <button
              key={x.situation}
              type="button"
              role="radio"
              aria-checked={i === sel}
              onClick={() => setSel(i)}
              className={`flex min-h-16 items-center gap-3 rounded-xl p-4 text-left text-sm font-semibold ring-1 transition-colors ${i === sel ? "bg-crimson text-white ring-crimson" : "bg-ink-2 text-bone/85 ring-veil/10 hover:ring-veil/30"}`}
            >
              <span className={`grid size-5 shrink-0 place-items-center rounded-full ring-2 ${i === sel ? "ring-white" : "ring-veil/30"}`}>{i === sel && <span className="size-2.5 rounded-full bg-white" />}</span>
              {t(x.situation)}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="relative min-h-64 overflow-hidden rounded-2xl p-7 ring-1 ring-white/10">
          <PosterBackdrop palette={bundlePick ? crimson : gold} />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={sel} className="relative flex h-full flex-col" initial={{ opacity: 0, y: reduced ? 0 : 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -8 }} transition={{ duration: 0.35, ease: EASE }}>
              <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-haze">{t("Best choice")}</p>
              <p className="mt-2 font-display text-[clamp(2.6rem,5vw,3.8rem)] leading-[0.9] tracking-wide text-paper">{t(c.pick)}</p>
              <p className="mt-3 text-base leading-relaxed text-haze">{t(c.note)}</p>
              {bundlePick && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {trio.map((part, k) => {
                    const Icon = trioIcons[k];
                    return (
                      <span key={part.id} className="inline-flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1.5 text-xs font-semibold text-paper ring-1 ring-white/15">
                        <Icon className="size-3.5" aria-hidden /> {t(byId(part.id).title)}
                      </span>
                    );
                  })}
                </div>
              )}
              {c.href && (
                <span className="mt-auto pt-6">
                  <Link href={c.href} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-paper px-5 text-sm font-semibold text-[#0b0a0d] hover:bg-white">
                    {t(`See ${bundlePick ? "Business 1.0" : c.pick.replace("Add the ", "")}`)} <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </span>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* 12. What the bundle does not include, beside a learner's words. */
export function UBNotIncluded() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("What the bundle does not include")} className="pt-24">
      <SectionHeading kicker="Honest answers" title="What the Bundle Does Not Include" />
      <div className="gutter grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
        <ul className="space-y-3">
          {notIncluded.map((n, i) => (
            <motion.li key={n.title} {...rise(i * 0.1, 16)} className="flex items-center gap-4 rounded-2xl bg-ink-2 p-5 ring-1 ring-veil/10">
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-dashed border-veil/35 text-smoke">
                <X className="size-4" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-bone">{t(n.title)}</span>
                <span className="block text-sm text-mist">{t(n.text)}</span>
              </span>
              {n.href && (
                <Link href={n.href} aria-label={t(n.title)} className="grid size-10 shrink-0 place-items-center rounded-full border border-veil/25 text-bone hover:border-crimson-2 hover:text-crimson-2">
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              )}
            </motion.li>
          ))}
        </ul>
        <motion.figure {...rise(0.15)} className="relative overflow-hidden rounded-2xl p-7 ring-1 ring-white/10 sm:p-8">
          <PosterBackdrop palette={crimson} />
          <div className="relative">
            <span aria-hidden className="block font-serif text-7xl leading-[0.5] text-[#ff3d5a]">
              &ldquo;
            </span>
            <blockquote className="mt-5 font-serif text-xl italic leading-snug text-paper">{t(ubQuote.quote)}</blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <Image src={ubQuote.avatar} alt={photoAlt(ubQuote.avatar)} width={48} height={48} className="size-12 rounded-full object-cover ring-2 ring-white/20" />
              <span>
                <span className="block text-base font-semibold text-paper">{t(ubQuote.name)}</span>
                <span className="block text-sm text-haze">{t(ubQuote.business)}</span>
              </span>
            </figcaption>
          </div>
        </motion.figure>
      </div>
    </section>
  );
}

/* 13. After you pay: four steps along one line. */
export function UBAfterPay() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("After you pay")} className="pt-24">
      <SectionHeading kicker="After you pay" title="Four Steps to Your First Lesson" />
      <ol className="gutter grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {ubAfterPay.map((s, i) => (
          <motion.li key={s.title} {...rise(i * 0.1)} className={`rounded-2xl p-6 ring-1 ${i === ubAfterPay.length - 1 ? "bg-crimson text-white ring-crimson" : "bg-ink-2 ring-veil/10"}`}>
            <span className={`font-display text-5xl leading-none ${i === ubAfterPay.length - 1 ? "text-white/80" : "text-crimson-2"}`}>{String(i + 1).padStart(2, "0")}</span>
            <p className={`mt-4 text-lg font-semibold ${i === ubAfterPay.length - 1 ? "text-white" : "text-bone"}`}>{t(s.title)}</p>
            <p className={`mt-1 text-sm leading-relaxed ${i === ubAfterPay.length - 1 ? "text-white/90" : "text-mist"}`}>{t(s.text)}</p>
            {s.access && (
              <a href={ACCESS_URL} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-crimson-2 underline underline-offset-4">
                {t("Access your courses")} <ArrowRight className="size-4" aria-hidden />
              </a>
            )}
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

/* The site's standard FAQ. */
export function UBFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Bundle questions")} className="pt-24">
      <Faq items={ubFaqs} kicker="Before you buy" title="Bundle Questions" intro="Answers to what people ask most before they buy the Ultimate Business Bundle." />
    </section>
  );
}
