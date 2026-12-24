"use client";

import { motion } from "motion/react";
import { Building2, Calculator, Check, Landmark, Laptop, NotebookPen, UserRound, UsersRound, X } from "lucide-react";
import { crimson, ember, gold, rose, silver } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { EASE, SectionHeading } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useLanguage } from "@/app/i18n";
import { useRise } from "./BK";
import { bkFaqs, doThis, fit, notThis, ordering, paperVsDigital, withOthers } from "./worksheet-books";

/* 7. Using the book: a top-10 rail in the style of the home page's How I Help. 1 to 5 are habits, 6 to 10 are mistakes. */
export function BKDoDont() {
  const { t } = useLanguage();
  const cards = [
    ...doThis.map((item, i) => ({ ...item, good: true, palette: [crimson, ember, gold, rose, crimson][i] })),
    ...notThis.map((item) => ({ ...item, good: false, palette: silver })),
  ];

  return (
    <section aria-label={t("How to use a worksheet book well")} className="pt-24">
      <SectionHeading kicker="Top 10 · using the book" title="Do This, Not That" />
      <ol className="rail gutter mb-6 flex snap-x snap-mandatory gap-2 overflow-x-auto">
        {cards.map((c, i) => (
          <motion.li
            key={c.title}
            className="group relative flex h-[320px] shrink-0 snap-start items-end sm:h-[420px]"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "0px -5% 0px 0px" }}
            transition={{ duration: 0.7, delay: Math.min(i, 5) * 0.06, ease: EASE }}
          >
            <span
              aria-hidden
              className="text-outline -mr-6 select-none font-display leading-[0.78] transition duration-500 group-hover:[-webkit-text-stroke-color:rgba(255,61,90,0.85)] sm:-mr-8"
              style={{ fontSize: i === 9 ? "clamp(11rem, 25vw, 18rem)" : "clamp(13rem, 29vw, 23rem)", letterSpacing: i === 9 ? "-0.06em" : 0 }}
            >
              {i + 1}
            </span>
            <div className="relative z-10 h-[85%] w-[210px] overflow-hidden rounded-lg shadow-[-12px_0_30px_rgba(0,0,0,0.7)] light:shadow-[-8px_0_20px_-8px_rgba(0,0,0,0.25)] ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-white/30 sm:w-[260px]">
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                <PosterBackdrop palette={c.palette} />
              </div>
              <div className="absolute inset-0 flex flex-col justify-between p-4">
                <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.22em] ${c.good ? "bg-crimson text-white" : "bg-black/50 text-paper/80 ring-1 ring-white/20"}`}>
                  {c.good ? <Check className="size-3" aria-hidden /> : <X className="size-3" aria-hidden />}
                  {t(c.good ? "Do this" : "Avoid this")}
                </span>
                <div>
                  <p className="font-display text-[1.5rem] leading-[0.92] tracking-wide text-paper sm:text-[2rem]">{t(c.title)}</p>
                  <p className="mt-2 text-sm leading-snug text-haze">{t(c.text)}</p>
                </div>
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

/* 8. Paper or digital: two columns facing each other, the row names between them. */
export function BKPaperDigital() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Paper or digital worksheets")} className="pt-24">
      <SectionHeading kicker="Paper or digital?" title="Many People Use Both" />
      <div className="gutter">
        <motion.div {...rise()} className="overflow-hidden rounded-2xl ring-1 ring-veil/10">
          <div className="grid grid-cols-2 md:grid-cols-[minmax(0,1fr)_9rem_minmax(0,1fr)]">
            <p className="flex items-center gap-2 bg-crimson p-5 font-display text-2xl leading-none tracking-wide text-white sm:p-6 sm:text-3xl">
              <NotebookPen className="size-6 shrink-0" aria-hidden /> {t("Printed book")}
            </p>
            <p className="hidden items-center justify-center bg-ink-3 font-display text-3xl text-smoke md:flex">VS</p>
            <p className="flex items-center gap-2 bg-ink-2 p-5 font-display text-2xl leading-none tracking-wide text-bone/80 sm:p-6 sm:text-3xl">
              <Laptop className="size-6 shrink-0" aria-hidden /> {t("Digital worksheets")}
            </p>
          </div>
          {paperVsDigital.rows.map((r) => (
            <div key={r.k} className="grid grid-cols-2 border-t border-veil/10 md:grid-cols-[minmax(0,1fr)_9rem_minmax(0,1fr)]">
              <p className="col-span-2 bg-veil/[0.03] px-5 pt-4 text-[11px] font-bold uppercase tracking-[0.2em] text-smoke md:hidden">{t(r.k)}</p>
              <p className="bg-crimson-2/[0.06] p-5 text-sm font-semibold text-bone sm:p-6 sm:text-base">{t(r.paper)}</p>
              <p className="hidden items-center justify-center bg-ink-3/60 px-2 text-center text-[11px] font-bold uppercase tracking-[0.18em] text-smoke md:flex">{t(r.k)}</p>
              <p className="p-5 text-sm text-mist sm:p-6 sm:text-base">{t(r.digital)}</p>
            </div>
          ))}
        </motion.div>
        <motion.p {...rise(0.1)} className="mt-6 flex items-start gap-3 text-base text-bone/85">
          <Calculator className="mt-0.5 size-5 shrink-0 text-crimson-2" aria-hidden />
          {t(paperVsDigital.note)}
        </motion.p>
      </div>
    </section>
  );
}

/* 9. Using the book with others, and who it suits. */
export function BKPeople() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const icons = [UsersRound, Calculator, Landmark, Building2];
  return (
    <section aria-label={t("Using the book with others, and who it is for")} className="pt-24">
      <SectionHeading kicker="Across the table" title="Using the Book With Others" />
      <div className="gutter">
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {withOthers.map((w, i) => {
            const Icon = icons[i];
            return (
              <motion.li key={w.who} {...rise(i * 0.08, 30)} className="rounded-2xl bg-ink-2 p-5 ring-1 ring-veil/10">
                <span className="grid size-11 place-items-center rounded-xl bg-crimson-2/10 text-crimson-2 ring-1 ring-crimson-2/25">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-4 text-base font-semibold text-bone">{t(`With ${w.who.charAt(0).toLowerCase() + w.who.slice(1)}`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{t(w.text)}</p>
              </motion.li>
            );
          })}
        </ul>
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <motion.div {...rise(0.1)} className="relative overflow-hidden rounded-2xl p-6 ring-1 ring-white/10 sm:p-8">
            <PosterBackdrop palette={crimson} />
            <div className="relative">
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[#ff6b80]">
                <UserRound className="size-4" aria-hidden /> {t("Good fit")}
              </p>
              <ul className="mt-4 space-y-3">
                {fit.good.map((g) => (
                  <li key={g} className="flex gap-3 text-base leading-relaxed text-paper">
                    <Check className="mt-1 size-4 shrink-0 text-[#ff3d5a]" aria-hidden /> {t(g)}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
          <motion.div {...rise(0.2)} className="rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 sm:p-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-smoke">{t("Less useful for")}</p>
            <ul className="mt-4 space-y-3">
              {fit.less.map((g) => (
                <li key={g} className="flex gap-3 text-base leading-relaxed text-mist">
                  <X className="mt-1 size-4 shrink-0 text-smoke" aria-hidden /> {t(g)}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* 10. Ordering: four steps. */
export function BKOrdering() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Ordering")} className="pt-24">
      <SectionHeading kicker="Ordering" title="Four Steps to Your Book" />
      <ol className="gutter grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {ordering.map((s, i) => (
          <motion.li key={s.title} {...rise(i * 0.1)} className={`rounded-2xl p-6 ring-1 ${i === 1 ? "bg-crimson ring-crimson" : "bg-ink-2 ring-veil/10"}`}>
            <span className={`font-display text-5xl leading-none ${i === 1 ? "text-white/80" : "text-crimson-2"}`}>{String(i + 1).padStart(2, "0")}</span>
            <p className={`mt-4 text-lg font-semibold ${i === 1 ? "text-white" : "text-bone"}`}>{t(s.title)}</p>
            <p className={`mt-1 text-sm leading-relaxed ${i === 1 ? "text-white/90" : "text-mist"}`}>{t(s.text)}</p>
            {i === 1 && (
              <a href="#books" className="mt-3 inline-flex text-sm font-semibold text-white underline underline-offset-4">
                {t("Go to the books")}
              </a>
            )}
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

/* The site's standard FAQ. */
export function BKFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Worksheet book questions")} className="pt-24">
      <Faq items={bkFaqs} kicker="Before you order" title="Worksheet Book Questions" intro="Answers to what people ask most before they order a printed book." />
    </section>
  );
}
