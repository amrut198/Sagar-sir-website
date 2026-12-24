"use client";

import Breadcrumb from "@/components/shared/Breadcrumb";
import { useRef } from "react";
import Link from "@/components/shared/SiteLink";
import { motion, useInView } from "motion/react";
import { ArrowDown, CalendarCheck, Eye, History, PenLine, Share2, Smartphone, Users, Wallet } from "lucide-react";
import { courses } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { EASE, SectionHeading, Tilt, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { bkHero, books, cashPage, dayOne, whyPaper, yearRoutine } from "./worksheet-books";

const palette = (id: string) => courses.find((c) => c.id === id)!.palette;
const rupee = (n: number) => "₹" + n.toLocaleString("en-IN");

export function useRise() {
  const reduced = useReducedMotionPref();
  return {
    reduced,
    rise: (delay = 0, y = 24) => ({
      initial: { opacity: 0, y: reduced ? 0 : y },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-8% 0px" },
      transition: { duration: 0.7, delay: reduced ? 0 : delay, ease: EASE },
    }),
  };
}

/* A book cover drawn in the course's colours: a spine on the left, the title on the front. */
export function BookCover({ id, title, className = "" }: { id: string; title: string; className?: string }) {
  const { t } = useLanguage();
  return (
    <div className={`relative aspect-[3/4] overflow-hidden rounded-[4px_14px_14px_4px] ring-1 ring-white/15 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.85)] ${className}`}>
      <PosterBackdrop palette={palette(id)} />
      <span aria-hidden className="absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/60 to-transparent" />
      <span aria-hidden className="absolute inset-y-0 left-4 w-px bg-white/15" />
      <div className="absolute inset-0 flex flex-col justify-between p-5 pl-8">
        <span className="flex items-center gap-2">
          <span className="font-display text-lg leading-none text-[#ff3d5a]">S</span>
          <span className="text-[9px] font-bold tracking-[0.34em] text-paper/80">{t("WORKSHEET BOOK")}</span>
        </span>
        <span>
          <span className="block font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-[0.9] tracking-wide text-paper">{t(title)}</span>
          <span className="mt-2 block h-0.5 w-10 bg-[#ff3d5a]" />
          <span className="mt-2 block text-[10px] font-bold uppercase tracking-[0.24em] text-haze">{t("Sagar Babar")}</span>
        </span>
      </div>
    </div>
  );
}

/* 1. Hero: the promise on the left; the three books standing in a fanned stack on the right. */
export function BKHero() {
  const reduced = useReducedMotionPref();
  const { lang, t } = useLanguage();
  const load = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: d, ease: EASE } });
  const fan = [
    { x: 0, y: 0, r: 0 },
    { x: -60, y: 24, r: -10 },
    { x: 60, y: 24, r: 10 },
  ];
  const order = [1, 2, 0];

  return (
    <section aria-labelledby="bk-title" className="relative isolate overflow-hidden pb-16 pt-28">
      <div className="gutter grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div className="min-w-0">
          <Breadcrumb parent={{ name: "Courses", path: "/courses" }} here="Printed Worksheet Books" />
          <motion.p {...load(0)} lang={lang} className="flex items-center gap-3 text-sm font-semibold text-crimson-2">
            <span className="h-px w-8 shrink-0 bg-crimson-2" />
            {lang === "mr" ? bkHero.kickerMr : bkHero.kickerEn}
          </motion.p>
          <motion.h1 {...load(0.08)} id="bk-title" className="mt-5 font-display text-[clamp(2.9rem,6.4vw,6rem)] leading-[0.88] tracking-wide text-bone">
            {t(bkHero.title)} <span className="font-serif text-[0.66em] normal-case italic leading-[1.05] tracking-normal text-crimson-2">{t(bkHero.accent)}</span>
          </motion.h1>
          <motion.p {...load(0.16)} className="mt-6 max-w-2xl text-base leading-relaxed text-bone/80 sm:text-lg">
            {t(bkHero.sub)}
          </motion.p>
          <motion.p {...load(0.2)} className="mt-3 max-w-2xl text-sm leading-relaxed text-mist">
            {t(bkHero.note)}
          </motion.p>
          <motion.div {...load(0.28)} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href="#books" className="sb-slide-btn shine-sweep group inline-flex min-h-12 items-center gap-2 overflow-hidden rounded-full px-7 text-sm font-bold tracking-[0.12em] text-white lg:shadow-[0_0_40px_rgba(229,19,43,0.4)]">
              ▶ {t("SEE THE THREE BOOKS")} <ArrowDown className="size-4" aria-hidden />
            </a>
            <Link href="/courses/which-course" className="inline-flex items-center gap-1.5 text-sm font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 hover:text-crimson-2">
              {t("No course yet? Help me choose")}
            </Link>
          </motion.div>
          <motion.dl {...load(0.34)} className="mt-8 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-xl bg-veil/10">
            {[
              ["3", "Books"],
              ["₹99", "Starting price"],
              ["76", "Pages, Business 1.0"],
            ].map(([n, l]) => (
              <div key={l} className="flex flex-col-reverse bg-ink-2 p-4 sm:p-5">
                <dt className="mt-2 text-[10px] font-bold uppercase leading-snug tracking-[0.2em] text-smoke">{t(l)}</dt>
                <dd className="font-display text-3xl leading-none tracking-wide text-bone sm:text-4xl">{n}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="relative mx-auto w-full max-w-[14rem] pb-8 sm:max-w-[16rem] lg:max-w-xs">
          <div aria-hidden className="absolute -inset-16 -z-10 hidden rounded-full bg-[radial-gradient(closest-side,rgba(229,19,43,0.24),transparent)] lg:block light:opacity-40" />
          <Tilt max={5} className="relative aspect-[3/4]">
            {order.map((i) => (
              <motion.div
                key={books[i].id}
                aria-hidden={i !== 0}
                className="absolute inset-0"
                style={{ zIndex: i === 0 ? 2 : 1 }}
                initial={{ x: 0, y: 40, rotate: 0, opacity: reduced ? 1 : 0 }}
                animate={{ x: fan[i].x, y: fan[i].y, rotate: fan[i].r, opacity: 1, scale: i === 0 ? 1 : 0.9 }}
                transition={{ duration: reduced ? 0 : 1.1, delay: reduced ? 0 : 0.3 + i * 0.15, ease: EASE }}
              >
                <BookCover id={books[i].id} title={books[i].title} />
              </motion.div>
            ))}
          </Tilt>
        </div>
      </div>
    </section>
  );
}

/* 3. Why paper helps: five reasons, icon-led, in one band. */
export function BKWhyPaper() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const icons = [PenLine, Share2, Eye, History, Smartphone];
  return (
    <section aria-label={t("Why paper helps")} className="pt-24">
      <SectionHeading kicker="Why paper helps" title="Written Down, Followed Through" />
      <ul className="gutter grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {whyPaper.map((w, i) => {
          const Icon = icons[i];
          return (
            <motion.li key={w.title} {...rise(i * 0.08, 30)} className="group rounded-2xl bg-ink-2 p-5 ring-1 ring-veil/10 transition hover:-translate-y-1 hover:ring-crimson-2/40">
              <span className="grid size-12 place-items-center rounded-xl bg-crimson text-white transition-transform group-hover:scale-110">
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="mt-5 text-lg font-semibold leading-snug text-bone">{t(w.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{t(w.text)}</p>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}

/* 4. Day one: three pages to fill first, in order, then back to page one. */
export function BKDayOne() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  const icons = [Users, Wallet, CalendarCheck];
  return (
    <section aria-label={t("A simple way to start on day one")} className="pt-24">
      <SectionHeading kicker="When the book arrives" title="Start With These Three Pages" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Don't start at page one and try to fill everything. These three alone give you a clearer picture than many owners have after years.")}</p>} />
      <div className="gutter">
        <ol className="relative grid grid-cols-1 gap-4 md:grid-cols-3">
          <motion.span
            aria-hidden
            className="absolute left-10 right-10 top-10 hidden h-0.5 origin-left bg-crimson-2/50 md:block"
            initial={{ scaleX: reduced ? 1 : 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1.2, ease: EASE }}
          />
          {dayOne.map((d, i) => {
            const Icon = icons[i];
            return (
              <motion.li key={d.title} {...rise(0.15 + i * 0.18, 30)} className="relative rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10">
                <span className="relative z-10 flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-full bg-crimson text-white ring-4 ring-ink">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="font-display text-5xl leading-none text-veil/20">{i + 1}</span>
                </span>
                <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.22em] text-crimson-2">{t(d.tag)}</p>
                <h3 className="mt-1 font-display text-3xl leading-none tracking-wide text-bone">{t(d.title)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">{t(d.text)}</p>
              </motion.li>
            );
          })}
        </ol>
        <motion.p {...rise(0.1)} className="mt-6 font-serif text-xl italic text-bone">
          {t("Then go back to page one and follow the course in order.")}
        </motion.p>
      </div>
    </section>
  );
}

/* 5. One filled page, told in three steps: what the page showed, why, and the decision. Each step is a poster card with its own small picture. */
export function BKCashPage() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const ref = useRef<HTMLOListElement>(null);
  const on = useInView(ref, { once: true, margin: "-15% 0px" });
  const max = Math.max(...cashPage.weeks.map((w) => w.end));
  const low = cashPage.weeks[1];
  const at = (d: number) => (reduced ? 0 : d);
  const card = "relative flex min-h-[26rem] flex-col overflow-hidden rounded-2xl p-6 ring-1 ring-white/10 sm:p-7";

  return (
    <section aria-label={t("Example of one filled page")} className="pt-24">
      <SectionHeading kicker="Example" title="One Filled Page, One Decision" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t(cashPage.who)}. {t("An illustration written for this page; the real layout may differ.")}</p>} />
      <ol ref={ref} className="gutter relative grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
        <motion.span
          aria-hidden
          className="absolute left-[16%] right-[16%] top-1/2 z-0 hidden h-0.5 origin-left bg-[#ff3d5a] lg:block"
          initial={{ scaleX: reduced ? 1 : 0 }}
          animate={on ? { scaleX: 1 } : undefined}
          transition={{ duration: 1.4, delay: at(0.6), ease: EASE }}
        />

        <motion.li className={card} initial={{ opacity: 0, y: reduced ? 0 : 40 }} animate={on ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.7, ease: EASE }}>
          <PosterBackdrop palette={palette("ultimate-bundle")} />
          <div className="relative flex h-full flex-col">
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.26em] text-[#ff3d5a]">
              <span className="font-display text-3xl leading-none tracking-normal">01</span> {t("What the page showed")}
            </p>
            <p className="mt-6 text-sm text-haze">{t("Cash at the end of Week 2")}</p>
            <p className="font-display text-7xl leading-none text-[#ff6b80]">{rupee(low.end)}</p>
            <p className="mt-2 text-sm text-haze">{t("The lowest of the month, down from {price}.").replace("{price}", rupee(low.start))}</p>
            <div aria-hidden className="mt-auto flex h-24 items-end gap-2 pt-6">
              {cashPage.weeks.map((w, i) => (
                <div key={i} className="flex h-full flex-1 flex-col">
                  <span className="flex flex-1 items-end">
                    <motion.span
                      className={`block w-full origin-bottom rounded-t ${i === 1 ? "bg-[#e5132b]" : "bg-white/25"}`}
                      style={{ height: `${(w.end / max) * 100}%` }}
                      initial={{ scaleY: reduced ? 1 : 0 }}
                      animate={on ? { scaleY: 1 } : undefined}
                      transition={{ duration: 0.6, delay: at(0.3 + i * 0.1), ease: EASE }}
                    />
                  </span>
                  <span className={`mt-1 text-center text-[10px] font-bold ${i === 1 ? "text-[#ff6b80]" : "text-haze"}`}>{t("W")}{i + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.li>

        <motion.li className={card} initial={{ opacity: 0, y: reduced ? 0 : 40 }} animate={on ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.7, delay: at(0.25), ease: EASE }}>
          <PosterBackdrop palette={palette("business-canvas")} />
          <div className="relative flex h-full flex-col">
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.26em] text-[#ff3d5a]">
              <span className="font-display text-3xl leading-none tracking-normal">02</span> {t("Why")}
            </p>
            <p className="mt-6 font-display text-5xl leading-[0.92] tracking-wide text-paper">{t("Rent is due in Week 2")}</p>
            <div aria-hidden className="mt-6 space-y-1.5">
              {cashPage.weeks.map((_, i) => (
                <motion.div
                  key={i}
                  className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 ${i === 1 ? "bg-[#e5132b]" : "bg-black/30"}`}
                  initial={{ opacity: 0, x: reduced ? 0 : -12 }}
                  animate={on ? { opacity: 1, x: 0 } : undefined}
                  transition={{ duration: 0.4, delay: at(0.6 + i * 0.1), ease: EASE }}
                >
                  <span className={`w-8 text-[10px] font-bold ${i === 1 ? "text-white" : "text-haze"}`}>{t("W")}{i + 1}</span>
                  <span className="grid flex-1 grid-cols-7 gap-1">
                    {Array.from({ length: 7 }, (_, d) => (
                      <span key={d} className={`h-2.5 rounded-sm ${i === 1 ? "bg-white/70" : "bg-white/15"}`} />
                    ))}
                  </span>
                  {i === 1 && <span className="text-[9px] font-bold uppercase tracking-wider text-white">{t("Rent")}</span>}
                </motion.div>
              ))}
            </div>
            <p className="mt-auto pt-6 font-serif text-lg italic leading-snug text-paper">&ldquo;{t("Week 2 is always tight because rent is due.")}&rdquo;</p>
          </div>
        </motion.li>

        <motion.li className={`${card} ring-[#e5132b]/60`} initial={{ opacity: 0, y: reduced ? 0 : 40 }} animate={on ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.7, delay: at(0.5), ease: EASE }}>
          <PosterBackdrop palette={palette("business-1")} />
          <div className="relative flex h-full flex-col">
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.26em] text-[#ff3d5a]">
              <span className="font-display text-3xl leading-none tracking-normal">03</span> {t("The decision")}
            </p>
            <p className="mt-6 text-sm text-haze">{t("Pay the parts supplier on the")}</p>
            <p className="flex items-baseline gap-3 font-display leading-none">
              <span className="text-4xl text-paper/45 line-through decoration-[#ff3d5a] decoration-4">{t("5th")}</span>
              <span className="text-7xl text-paper">{t("15th")}</span>
            </p>
            <div aria-hidden className="mt-6 grid grid-cols-7 gap-1.5">
              {Array.from({ length: 21 }, (_, k) => {
                const day = k + 1;
                const from = day === 5;
                const to = day === 15;
                return (
                  <motion.span
                    key={day}
                    className={`grid aspect-square place-items-center rounded-md text-[10px] font-bold ${from ? "border border-dashed border-white/40 text-paper/60" : to ? "text-white" : "bg-black/30 text-haze"}`}
                    animate={on && to ? { backgroundColor: ["rgba(0,0,0,0.3)", "#e5132b"], scale: reduced ? 1 : [1, 1.25, 1] } : undefined}
                    transition={{ duration: 0.6, delay: at(1.6) }}
                  >
                    {day}
                  </motion.span>
                );
              })}
            </div>
            <p className="mt-auto pt-6 text-sm leading-relaxed text-haze">{t("One page, one decision, written in the owner's own hand. That is how the book is meant to be used.")}</p>
          </div>
        </motion.li>
      </ol>
    </section>
  );
}

function Laurel({ side }: { side: "l" | "r" }) {
  return (
    <svg viewBox="0 0 30 64" className={`h-14 w-auto text-[#d9b46a] ${side === "r" ? "-scale-x-100" : ""}`} aria-hidden>
      <path d="M26 62C10 52 4 36 8 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      {[10, 18, 26, 34, 42, 50].map((y, i) => (
        <ellipse key={y} cx={i < 2 ? 9 : 8 + i * 1.6} cy={y} rx="5" ry="2.2" fill="currentColor" opacity="0.85" transform={`rotate(-40 ${8 + i * 1.6} ${y})`} />
      ))}
    </svg>
  );
}

/* 6. Keeping the book useful for a year: four rhythms as laurel cards, in the style of the home page's Top Moments. */
export function BKYear() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  return (
    <section aria-label={t("Keeping the book useful for a year")} className="pt-24">
      <SectionHeading kicker="After the course" title="Keeping the Book Useful for a Year" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("A worksheet book is most valuable after the course is over.")}</p>} />
      <div className="gutter grid gap-4 sm:grid-cols-2 lg:grid-cols-4 [perspective:1400px]">
        {yearRoutine.map((r, i) => (
          <motion.div
            key={r.when}
            initial={{ opacity: 0, y: reduced ? 0 : 50, rotateX: reduced ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.9, delay: reduced ? 0 : i * 0.08, ease: EASE }}
          >
            <Tilt max={8} className="group h-full rounded-2xl">
              <article className="relative flex h-full min-h-[320px] flex-col items-center overflow-hidden rounded-2xl bg-[radial-gradient(120%_80%_at_50%_0%,#2a1f10,#0d0b08_60%,#07070a)] px-5 pb-6 pt-8 text-center ring-1 ring-[#d9b46a]/20 transition duration-500 group-hover:ring-[#d9b46a]/60">
                <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d9b46a]/70 to-transparent" />
                <div aria-hidden className="absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[#d9b46a]/10 blur-3xl transition duration-700 group-hover:bg-[#d9b46a]/25" />
                <div className="relative flex items-center gap-1">
                  <Laurel side="l" />
                  <p className="px-1 text-[9px] font-bold uppercase leading-tight tracking-[0.24em] text-[#d9b46a]">{r.dots === 1 ? t("Once a year") : t("{n} times a year").replace("{n}", String(r.dots))}</p>
                  <Laurel side="r" />
                </div>
                <h3 className="relative mt-6 font-display text-[2.1rem] leading-[0.92] tracking-wide text-paper">{t(r.when)}</h3>
                <p className="relative mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#d9b46a]">{t(r.pages)}</p>
                <p className="relative mt-4 text-base leading-relaxed text-paper/70">{t(r.text)}</p>
              </article>
            </Tilt>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
