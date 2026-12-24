"use client";

import { useEffect, useState } from "react";
import Link from "@/components/shared/SiteLink";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Mic } from "lucide-react";
import { caseStudies, caseStudiesIntro } from "./data";
import { EASE, SectionHeading, useReducedMotionPref } from "./sectionFx";
import { useLanguage } from "@/app/i18n";

const DURATION = 8000;
const COUNT = caseStudies.length;

const nameParts = (name: string) => name.replace(/^(Dr|डॉ)\.\s*/, "").split(" ");

// A Marathi letter keeps its joined consonants and vowel sign (प्र, सु), so one is enough for the badge.
const initials = (name: string) => {
  const parts = nameParts(name);
  const marathi = parts[0].match(/^(?:[क-ह]्)*[ऄ-ह][ऀ-ःऺ-ॏ]*/);
  return marathi ? marathi[0] : parts.map((w) => w[0]).slice(0, 2).join("");
};

export default function CaseStudies() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const c = caseStudies[active];
  const hue = c.palette.accent;
  const autoplay = !reduced && !paused;

  const step = (d: number) => setActive((a) => (a + d + COUNT) % COUNT);

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % COUNT), DURATION);
    return () => window.clearTimeout(id);
  }, [autoplay, active]);

  return (
    <>
      <SectionHeading
        kicker={t("Real people. Real stories.")}
        title={t("Case Studies")}
        aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t(caseStudiesIntro)}</p>}
      />

      <div className="gutter">
        <div
          className="relative isolate overflow-hidden rounded-2xl ring-1 ring-white/10"
          onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          aria-roledescription={t("carousel")}
          aria-label={t("Founder case studies")}
        >
          <div
            aria-hidden
            className="absolute inset-0 -z-10"
            style={{ background: `radial-gradient(80% 90% at 100% 0%, ${c.palette.via}d0 0%, transparent 60%), linear-gradient(160deg, ${c.palette.from} 0%, #0b0a0d 75%)` }}
          />
          <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.15] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" />

          <div className="flex gap-1.5 px-5 pt-5 sm:px-8 sm:pt-7" aria-hidden>
            {caseStudies.map((s, i) => (
              <span key={s.id} className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
                {i < active && <span className="block h-full w-full" style={{ background: hue }} />}
                {i === active && (
                  <motion.span
                    key={`${s.id}-${autoplay}`}
                    className="block h-full origin-left"
                    style={{ background: hue }}
                    initial={{ scaleX: autoplay ? 0 : 1 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: autoplay ? DURATION / 1000 : 0, ease: "linear" }}
                  />
                )}
              </span>
            ))}
          </div>

          <div aria-live={autoplay ? "off" : "polite"}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={c.id}
                className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.42fr)] lg:gap-12"
                initial={{ opacity: 0, y: reduced ? 0 : 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduced ? 0 : -10 }}
                transition={{ duration: reduced ? 0 : 0.4, ease: EASE }}
              >
                <div className="min-w-0">
                  <p className="text-lg font-semibold text-paper">{t(c.name)}</p>
                  <p className="mt-1 text-sm text-haze">
                    {t(c.role)} · {t("Podcast guest")}
                  </p>

                  <h3 className="mt-5 font-display text-[clamp(2.2rem,4.6vw,4rem)] leading-[0.92] tracking-wide text-paper">{t(c.headline)}</h3>

                  <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
                    <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-paper/75">
                      <span className="mr-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-haze/70">{t("Before")}</span>
                      {t(c.before)}
                    </span>
                    <ArrowRight className="size-4 text-haze" aria-hidden />
                    <span className="rounded-full px-3 py-1.5 font-semibold text-[#0b0a0d]" style={{ background: hue }}>
                      <span className="mr-1.5 text-[10px] font-bold uppercase tracking-[0.2em] opacity-70">{t("After")}</span>
                      {t(c.after)}
                    </span>
                  </div>

                  <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/80">{t(c.story)}</p>
                  <p className="mt-3 max-w-2xl border-l-2 pl-4 text-base leading-relaxed text-paper" style={{ borderColor: hue }}>
                    {t(c.lesson)}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-5 lg:items-center lg:justify-center">
                  <div className="relative hidden rotate-[3deg] rounded-md bg-paper p-3 pb-10 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] sm:block">
                    <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 -rotate-2 rounded-sm opacity-90" style={{ background: hue }} />
                    <div
                      className="grid size-40 place-items-center rounded-sm font-display text-6xl text-paper lg:size-44"
                      style={{ background: `linear-gradient(150deg, ${c.palette.via}, ${c.palette.from})` }}
                      aria-hidden
                    >
                      {initials(t(c.name))}
                    </div>
                    <p className="absolute inset-x-0 bottom-3 text-center font-serif text-lg italic text-[#0b0a0d]">{nameParts(t(c.name))[0]}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-sm text-paper/85">
                    <Mic className="size-4" style={{ color: hue }} aria-hidden />
                    {t("Conversations That Matter")} · {t(c.episode)}
                  </span>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="mx-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-5 sm:mx-8">
            <Link
              href={c.href}
              className="inline-flex min-h-11 items-center gap-2 rounded-md px-5 text-sm font-bold text-[#0b0a0d] transition hover:brightness-110"
              style={{ background: hue }}
            >
              {t("Listen to the full episode")} →
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-sm tabular-nums text-haze">
                {String(active + 1).padStart(2, "0")} / {String(COUNT).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={t("Previous story")}
                className="grid size-11 place-items-center rounded-full border border-white/20 text-paper transition hover:border-paper hover:bg-white/10"
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={t("Next story")}
                className="grid size-11 place-items-center rounded-full border border-white/20 text-paper transition hover:border-paper hover:bg-white/10"
              >
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="rail -mx-[var(--gutter)] mt-4 flex snap-x gap-3 overflow-x-auto px-[var(--gutter)] pb-2 xl:mx-0 xl:grid xl:grid-cols-5 xl:overflow-visible xl:px-0">
          {caseStudies.map((s, i) => {
            const on = i === active;
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(i)}
                className={`flex w-[260px] shrink-0 snap-start items-center gap-3 rounded-xl p-3 text-left ring-1 transition duration-300 xl:w-auto ${
                  on ? "bg-veil/[0.08] ring-veil/30" : "bg-veil/[0.02] ring-veil/10 hover:bg-veil/[0.05] hover:ring-veil/20"
                }`}
              >
                <span
                  className="grid size-11 shrink-0 place-items-center rounded-full font-display text-lg text-paper"
                  style={{ background: `linear-gradient(150deg, ${s.palette.via}, ${s.palette.from})`, boxShadow: on ? `0 0 0 2px ${s.palette.accent}` : undefined }}
                  aria-hidden
                >
                  {initials(t(s.name))}
                </span>
                <span className="min-w-0">
                  <span className={`block truncate text-base font-semibold ${on ? "text-bone" : "text-bone/75"}`}>{t(s.name)}</span>
                  <span className="block truncate text-sm text-mist">
                    {t(s.before)} → {t(s.after)}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="gutter mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-3xl text-base leading-relaxed text-mist">
          {t("These founders are podcast guests, not course students.")}
        </p>
        <Link href="/podcast" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-veil/25 px-5 text-sm font-bold text-bone transition hover:border-bone">
          {t("Hear all episodes")} →
        </Link>
      </div>
    </>
  );
}
