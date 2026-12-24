"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Check, Phone, Users } from "lucide-react";
import { crimson, ember, gold, rose, silver, type Palette } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { RailButtons } from "@/components/home/sections/Rail";
import { EASE, SectionHeading, Tilt, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import PosterRail from "@/components/course-page/PosterRail";
import { useRise } from "./MT";
import { applyHref, applySteps, fitFor, month, mostOut, mtFaqs, review, sagarQuote, selfCheck, voices } from "./data";


/* 5. A typical month, built like the home page's "4 Seasons": one row per week, the title fills with colour as it opens. */
const weekMeta = [
  { title: "Group session", palette: crimson, photo: "/images/course-s1.webp", position: "24% 35%", chips: ["4-hour working session", "2 or 3 commitments", "One-on-one with Sagar"] },
  { title: "First review", palette: gold, photo: "/images/sagar-office-team.webp", position: "30% 35%", chips: ["Did it get done?", "What's stuck?", "Time, information or avoidance"] },
  { title: "Second review", palette: ember, photo: "/images/sagar-lounge.webp", position: "40% 40%", chips: ["Progress on commitments", "New problems", "A week of real business"] },
  { title: "Review and prep", palette: rose, photo: "/images/course-s4.webp", position: "72% 30%", chips: ["The month's numbers", "List for the next session", "Then the cycle repeats"] },
];

export function MTMonth() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const hoverTimer = useRef<number | undefined>(undefined);
  const [open, setOpen] = useState(0);
  const pad = (n: number) => String(n).padStart(2, "0");

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);
  const openOnHover = (i: number) => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpen(i), 110);
  };

  return (
    <section aria-label={t("What a typical month looks like")} className="pt-24">
      <SectionHeading
        kicker="4 weeks"
        title="What a Typical Month Looks Like"
        aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("One long session, then a review call every week. Hover or tap each week. Over six months, the cycle repeats six times.")}</p>}
      />
      <div className="gutter relative" onPointerLeave={() => window.clearTimeout(hoverTimer.current)}>
        <ol className="relative">
          {month.map((w, i) => {
            const m = weekMeta[i];
            const hue = m.palette.accent;
            const isActive = open === i;
            return (
              <motion.li
                key={w.week}
                className="relative"
                initial={{ opacity: 0, y: reduced ? 0 : 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.8, delay: reduced ? 0 : i * 0.1, ease: EASE }}
                onPointerEnter={(e) => e.pointerType === "mouse" && openOnHover(i)}
              >
                <motion.span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px origin-left bg-veil/15"
                  initial={{ scaleX: reduced ? 1 : 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: 0.15 + i * 0.1, ease: EASE }}
                />
                <motion.span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px origin-left"
                  style={{ background: hue }}
                  animate={{ scaleX: isActive ? 1 : 0 }}
                  transition={{ duration: 0.7, ease: EASE }}
                />

                <button type="button" aria-expanded={isActive} onFocus={() => setOpen(i)} onClick={() => setOpen(i)} className="group block w-full py-5 text-left sm:py-7">
                  <motion.span className="flex items-center gap-4 sm:gap-8" animate={{ opacity: isActive ? 1 : 0.6 }} transition={{ duration: 0.4 }}>
                    <span className="w-10 shrink-0 font-display text-lg tracking-wide transition-colors sm:w-14 sm:text-2xl" style={{ color: isActive ? hue : "#6d6c75" }}>
                      {t("W")}{pad(i + 1)}
                    </span>
                    <span className="relative block min-w-0 flex-1 font-display uppercase leading-[0.9] tracking-wide" style={{ fontSize: "clamp(2rem, 6vw, 5.5rem)" }}>
                      <span className="text-outline block truncate" style={{ WebkitTextStrokeColor: "color-mix(in oklab, var(--bone) 65%, transparent)" }}>
                        {t(m.title)}
                      </span>
                      <motion.span
                        aria-hidden
                        className="absolute inset-0 block truncate"
                        style={{ color: hue, textShadow: `0 0 40px ${hue}55` }}
                        initial={false}
                        animate={{ clipPath: isActive ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
                        transition={{ duration: reduced ? 0 : 0.7, ease: EASE }}
                      >
                        {t(m.title)}
                      </motion.span>
                    </span>
                    <motion.span
                      className="grid size-11 shrink-0 place-items-center rounded-full border sm:size-14"
                      animate={{
                        rotate: isActive ? 45 : 0,
                        borderColor: isActive ? hue : "rgba(128,128,128,0.35)",
                        backgroundColor: isActive ? hue : "rgba(0,0,0,0)",
                        color: isActive ? "#07070a" : "var(--bone)",
                      }}
                      transition={{ duration: 0.45, ease: EASE }}
                      aria-hidden
                    >
                      <ArrowUpRight className="size-5 sm:size-6" strokeWidth={2} />
                    </motion.span>
                  </motion.span>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.span
                        className="block overflow-hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reduced ? 0 : 0.55, ease: EASE }}
                      >
                        <span className="flex flex-col gap-5 pb-2 pl-14 pt-5 md:flex-row md:items-start md:gap-10 md:pl-[5.5rem]">
                          <span className="relative block aspect-[16/10] w-full max-w-sm shrink-0 overflow-hidden rounded-xl ring-1 ring-white/15">
                            <Image src={m.photo} alt={photoAlt(m.photo)} fill sizes="(max-width: 768px) 90vw, 380px" quality={90} className="object-cover" style={{ objectPosition: m.position }} />
                            <span className="absolute inset-0" style={{ background: hue, mixBlendMode: "color", opacity: 0.3 }} />
                            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-xs font-semibold text-paper">
                              {i === 0 ? <Users className="size-3.5" aria-hidden /> : <Phone className="size-3.5" aria-hidden />} {t(w.kind)}
                            </span>
                          </span>
                          <span className="block max-w-2xl">
                            <span className="mb-3 inline-flex rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.24em] text-[#0b0a0d]" style={{ background: hue }}>
                              {t(w.week)} · {t("{n} of {total}").replace("{n}", String(i + 1)).replace("{total}", String(month.length))}
                            </span>
                            <span className="block text-xl font-medium leading-snug text-bone sm:text-2xl">{t(w.text)}</span>
                            <span className="mt-5 flex flex-wrap gap-2">
                              {m.chips.map((h, k) => (
                                <motion.span
                                  key={h}
                                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold text-bone"
                                  style={{ borderColor: `${hue}55`, background: `${hue}12` }}
                                  initial={{ opacity: 0, y: reduced ? 0 : 8 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ duration: 0.4, delay: reduced ? 0 : 0.25 + k * 0.07, ease: EASE }}
                                >
                                  <Check className="size-3.5" style={{ color: hue }} strokeWidth={2.5} />
                                  {t(h)}
                                </motion.span>
                              ))}
                            </span>
                          </span>
                        </span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </motion.li>
            );
          })}
          <motion.li
            aria-hidden
            className="h-px origin-left bg-veil/15"
            initial={{ scaleX: reduced ? 1 : 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.55, ease: EASE }}
          />
        </ol>
      </div>
    </section>
  );
}

/* 6. One weekly review call, built like the home page's "Our Courses": big poster cards on a pinned sideways track. */
type CallCard = { key: string; chapter: string; glyph: string; status: "done" | "slipped" | "partial" | "plan"; title: string; text: string; next?: string; palette: Palette };

const callCards: CallCard[] = [
  { key: "report", chapter: "Daily sales report", glyph: "SAT", status: "done", title: "The report is running", text: review.onCall[0], next: review.agreed[0], palette: gold },
  { key: "discount", chapter: "Discount rule", glyph: "10%", status: "slipped", title: "The rule slipped", text: review.onCall[1], next: review.agreed[1], palette: crimson },
  { key: "overdue", chapter: "Overdue payments", glyph: "₹", status: "partial", title: "₹80,000 of ₹2.5 lakh", text: review.onCall[2], next: review.agreed[2], palette: ember },
  { key: "plan", chapter: "End of the call", glyph: "3", status: "plan", title: "Agreed for next week", text: "Nothing dramatic. Small, specific steps.", palette: rose },
];

const callChip = {
  done: { label: "Working", cls: "bg-emerald-400 text-[#0b0a0d]" },
  slipped: { label: "Slipped", cls: "bg-[#ff3d5a] text-white" },
  partial: { label: "In progress", cls: "bg-[#d9b46a] text-[#0b0a0d]" },
  plan: { label: "The plan", cls: "bg-paper text-[#0b0a0d]" },
};

function CallPoster({ c, index }: { c: CallCard; index: number }) {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const pct = Math.round((review.collected / review.owed) * 100);
  return (
    <motion.article
      className="w-[84vw] shrink-0 snap-start sm:w-[62vw] lg:w-[46vw] xl:w-[42vw]"
      initial={{ opacity: 0, y: reduced ? 0 : 40, filter: reduced ? "blur(0px)" : "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px -10% 0px 0px" }}
      transition={{ duration: 0.9, delay: reduced ? 0 : index * 0.08, ease: EASE }}
    >
      <Tilt max={5} className="group rounded-2xl">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/10 transition duration-500 group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] group-hover:ring-white/25 sm:aspect-[16/12] lg:aspect-auto lg:h-[66vh]">
          <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]">
            <PosterBackdrop palette={c.palette}>
              <span aria-hidden className="absolute -right-4 top-10 font-display leading-none text-white/[0.08]" style={{ fontSize: c.glyph.length > 2 ? "clamp(9rem,16vw,15rem)" : "clamp(12rem,22vw,20rem)" }}>
                {t(c.glyph)}
              </span>
            </PosterBackdrop>
          </div>
          <div className="absolute left-5 top-5 flex items-center gap-2 sm:left-7 sm:top-7">
            <span className="font-display text-xl leading-none text-crimson-2">S</span>
            <span className="text-[10px] font-bold tracking-[0.34em] text-paper/80">{t("REVIEW CALL")}</span>
          </div>
          <span className="absolute right-5 top-5 rounded border border-white/30 px-1.5 py-px text-[10px] font-bold text-paper sm:right-7 sm:top-7">{String(index + 1).padStart(2, "0")}</span>

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
            <p className="mb-3 flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-haze">
              <span className={`rounded-full px-2.5 py-0.5 text-[10px] tracking-[0.14em] ${callChip[c.status].cls}`}>{t(callChip[c.status].label)}</span>
              {t(c.chapter)}
            </p>
            <h3 className="font-display text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[0.88] tracking-wide text-paper">{t(c.title)}</h3>
            <p className={`mt-3 max-w-lg leading-relaxed ${c.status === "plan" ? "font-serif text-xl italic text-paper/90" : "text-base text-paper/75"}`}>{t(c.text)}</p>
            {c.key === "overdue" && (
              <span className="mt-3 flex max-w-sm items-center gap-3">
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-white/15">
                  <span className="block h-full rounded-full bg-[#d9b46a]" style={{ width: `${pct}%` }} />
                </span>
                <span className="text-sm font-bold text-paper">{pct}%</span>
              </span>
            )}
            {c.next && (
              <span className="mt-5 flex max-w-lg items-start gap-2 rounded-md bg-paper px-4 py-3 text-sm font-bold leading-snug text-[#0b0a0d]">
                <ArrowRight className="mt-0.5 size-4 shrink-0" aria-hidden />
                <span>
                  <span className="text-crimson">{t("Next week:")} </span>
                  {t(c.next)}
                </span>
              </span>
            )}
            {c.status === "plan" && (
              <ol className="mt-5 max-w-lg space-y-2">
                {review.agreed.map((a, k) => (
                  <li key={a} className="flex items-start gap-3 rounded-md bg-black/40 px-4 py-2.5 text-sm font-semibold text-paper ring-1 ring-white/10">
                    <span className="font-display text-xl leading-none text-[#ff3d5a]">{k + 1}</span>
                    {t(a)}
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </Tilt>
    </motion.article>
  );
}

export function MTReviewCall() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("What a weekly review call covers")}>
      <PosterRail
        kicker="Example · Month 3"
        title="What a Weekly Review Call Covers"
        intro={`${t(review.who)}. ${t("An illustration written for this page.")}`}
        label="card"
        slides={callCards.map((c, i) => (
          <CallPoster key={c.key} c={c} index={i} />
        ))}
        outro={
          <Link
            href={applyHref}
            data-cursor="link"
            className="group flex aspect-[3/4] w-[70vw] shrink-0 snap-start flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-veil/15 p-6 text-center transition hover:border-crimson-2/60 sm:w-[44vw] lg:aspect-auto lg:h-[66vh] lg:w-[24vw]"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-veil/25 text-2xl text-bone transition group-hover:scale-110 group-hover:border-crimson-2 group-hover:text-crimson-2">↗</span>
            <span className="font-display text-3xl tracking-wide text-bone">{t("Want this rhythm?")}</span>
            <span className="text-sm text-mist">{t("Apply for the next batch.")}</span>
          </Link>
        }
      />
      <p className="gutter mt-4 max-w-4xl font-serif text-xl italic leading-snug text-bone">{t(review.close)}</p>
    </section>
  );
}

/* 7. Five questions before applying: answer each, and the verdict updates. Nothing is saved. */
export function MTSelfCheck() {
  const { t } = useLanguage();
  const [ans, setAns] = useState<(boolean | null)[]>(() => selfCheck.map(() => null));
  const answered = ans.filter((a) => a !== null).length;
  const yes = ans.filter((a) => a === true).length;
  const verdict =
    answered < selfCheck.length
      ? { title: t("{n} of {total} answered").replace("{n}", String(answered)).replace("{total}", String(selfCheck.length)), text: "Answer honestly. There are no wrong answers, only better timing." }
      : yes >= 4
        ? { title: "You sound ready", text: "If you answered these honestly and still want to go ahead, apply." }
        : { title: "Maybe a later batch", text: "Look at the questions you answered \"not yet\". Fix those first, or apply and mention them, and we'll tell you honestly." };

  return (
    <section aria-label={t("Five questions to ask yourself before applying")} className="pt-24">
      <SectionHeading kicker="Before you apply" title="Five Questions to Ask Yourself" />
      <div className="gutter grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
        <ol className="space-y-2">
          {selfCheck.map((s, i) => (
            <li key={s.q} className="rounded-2xl bg-ink-2 p-5 ring-1 ring-veil/10">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex gap-3">
                  <span className="font-display text-2xl leading-none text-crimson-2">{i + 1}</span>
                  <span className="text-base font-semibold text-bone">{t(s.q)}</span>
                </p>
                <div role="group" aria-label={t("Answer to question {n}").replace("{n}", String(i + 1))} className="flex shrink-0 gap-2">
                  {[
                    ["Yes", true],
                    ["Not yet", false],
                  ].map(([l, v]) => (
                    <button
                      key={String(l)}
                      type="button"
                      aria-pressed={ans[i] === v}
                      onClick={() => setAns((a) => a.map((x, k) => (k === i ? (v as boolean) : x)))}
                      className={`min-h-10 rounded-full px-4 text-sm font-semibold ring-1 transition-colors ${ans[i] === v ? (v ? "bg-crimson text-white ring-crimson" : "bg-veil/15 text-bone ring-veil/30") : "text-mist ring-veil/20 hover:text-bone"}`}
                    >
                      {t(String(l))}
                    </button>
                  ))}
                </div>
              </div>
              {ans[i] === false && <p className="mt-3 pl-8 text-sm leading-relaxed text-mist">{t(s.hint)}</p>}
            </li>
          ))}
        </ol>
        <div aria-live="polite" className="relative self-start overflow-hidden rounded-2xl p-7 ring-1 ring-white/10 lg:sticky lg:top-28">
          <PosterBackdrop palette={answered === selfCheck.length && yes >= 4 ? crimson : silver} />
          <div className="relative">
            <div className="flex gap-1.5">
              {ans.map((a, k) => (
                <span key={k} className={`h-1.5 flex-1 rounded-full ${a === true ? "bg-[#ff3d5a]" : a === false ? "bg-white/40" : "bg-white/10"}`} />
              ))}
            </div>
            <p className="mt-5 font-display text-4xl leading-none tracking-wide text-paper">{t(verdict.title)}</p>
            <p className="mt-3 text-sm leading-relaxed text-haze">{t(verdict.text)}</p>
            {answered === selfCheck.length && (
              <Link href={applyHref} className="mt-5 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-paper px-5 text-sm font-semibold text-[#0b0a0d] hover:bg-white">
                {t("Apply for the next batch")} <ArrowRight className="size-4" aria-hidden />
              </Link>
            )}
            {answered > 0 && (
              <button type="button" onClick={() => setAns(selfCheck.map(() => null))} className="mt-4 block text-xs font-semibold text-haze underline underline-offset-4 hover:text-paper">
                {t("Start again")}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 8. Who it is for, beside how to apply. */
export function MTFitApply() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section id="fit" aria-label={t("Who the program is for and how to apply")} className="scroll-mt-28 pt-24">
      <SectionHeading kicker="Is this right for me?" title="This Program Is for You If" />
      <div className="gutter grid grid-cols-1 gap-4 lg:grid-cols-2">
        <motion.div {...rise()} className="relative overflow-hidden rounded-2xl p-6 ring-1 ring-white/10 sm:p-8">
          <PosterBackdrop palette={crimson} />
          <ul className="relative space-y-4">
            {fitFor.map((f, i) => (
              <motion.li
                key={f}
                className="flex gap-3 text-base leading-relaxed text-paper"
                initial={{ opacity: 0, x: reduced ? 0 : -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: reduced ? 0 : 0.2 + i * 0.1, ease: EASE }}
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-crimson">
                  <Check className="size-4" aria-hidden />
                </span>
                {t(f)}
              </motion.li>
            ))}
          </ul>
        </motion.div>
        <motion.div {...rise(0.12)} className="rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 sm:p-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-crimson-2">{t("How to apply")}</p>
          <ol className="relative mt-5 space-y-5 border-l-2 border-crimson-2/30 pl-6">
            {applySteps.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="absolute -left-[2.15rem] grid size-7 place-items-center rounded-full bg-crimson text-xs font-bold text-white ring-4 ring-ink-2">{i + 1}</span>
                <p className="text-lg font-semibold text-bone">{t(s.title)}</p>
                <p className="mt-1 text-sm leading-relaxed text-mist">{t(s.text)}</p>
              </li>
            ))}
          </ol>
          <Link href={applyHref} className="sb-slide-btn mt-7 inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-bold tracking-[0.1em] text-white">
            {t("APPLY NOW")} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* 9. Getting the most out of six months: a top-5 rail in the style of the home page's How I Help. */
export function MTMostOut() {
  const { t } = useLanguage();
  const palettes = [crimson, gold, ember, rose, silver];
  return (
    <section aria-label={t("Getting the most out of six months")} className="pt-24">
      <SectionHeading kicker="Top 5 · from the program" title="Getting the Most Out of Six Months" />
      <ol className="rail gutter mb-6 flex snap-x snap-mandatory gap-2 overflow-x-auto">
        {mostOut.map((c, i) => (
          <motion.li
            key={c.title}
            className="group relative flex h-[320px] shrink-0 snap-start items-end sm:h-[400px]"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "0px -5% 0px 0px" }}
            transition={{ duration: 0.7, delay: i * 0.06, ease: EASE }}
          >
            <span aria-hidden className="text-outline -mr-6 select-none font-display leading-[0.78] transition duration-500 group-hover:[-webkit-text-stroke-color:rgba(255,61,90,0.85)] sm:-mr-8" style={{ fontSize: "clamp(13rem, 29vw, 22rem)" }}>
              {i + 1}
            </span>
            <div className="relative z-10 h-[85%] w-[210px] overflow-hidden rounded-lg shadow-[-12px_0_30px_rgba(0,0,0,0.7)] ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-white/30 sm:w-[250px]">
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                <PosterBackdrop palette={palettes[i]} />
              </div>
              <div className="absolute inset-0 flex flex-col justify-end p-4">
                <p className="font-display text-[1.6rem] leading-[0.92] tracking-wide text-paper sm:text-[2rem]">{t(c.title)}</p>
                <p className="mt-2 text-sm leading-snug text-haze">{t(c.text)}</p>
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

/* 10. What people say (home "What Learners Say" cards), and Sagar's own line. */
export function MTVoices() {
  const { t } = useLanguage();
  const rail = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();
  return (
    <section aria-label={t("What people say")} className="pt-24">
      <SectionHeading kicker="Rated by learners" title="What People Say About Learning With Sagar" />
      <div className="group/rail relative pl-14">
        <RailButtons rail={rail} />
        <div ref={rail} className="rail gutter flex snap-x snap-mandatory gap-4 overflow-x-auto py-8 sm:gap-5">
          {voices.map((r, i) => (
            <motion.article
              key={r.name}
              className="w-[82vw] shrink-0 snap-start sm:w-[54vw] md:w-[42vw] lg:w-[34vw]"
              initial={{ opacity: 0, y: reduced ? 0 : 30, filter: reduced ? "blur(0px)" : "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-6% 0px" }}
              transition={{ duration: 0.8, delay: reduced ? 0 : i * 0.1, ease: EASE }}
            >
              <Tilt max={5} className="group h-full rounded-xl">
                <div className="glass flex h-full flex-col rounded-xl p-6 transition duration-500 group-hover:border-crimson-2/50">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-crimson-2" aria-label={t("Rated 5 out of 5")}>
                      {Array.from({ length: 5 }, (_, k) => (
                        <svg key={k} viewBox="0 0 20 20" className="h-4 w-4 fill-current" aria-hidden>
                          <path d="M10 1.5l2.6 5.3 5.9.9-4.25 4.1 1 5.85L10 14.9l-5.25 2.75 1-5.85L1.5 7.7l5.9-.9z" />
                        </svg>
                      ))}
                    </div>
                    <span aria-hidden className="font-serif text-6xl italic leading-none text-crimson-2/40">
                      &ldquo;
                    </span>
                  </div>
                  <p className="mt-2 flex-1 text-base leading-relaxed text-bone/85">{t(r.quote)}</p>
                  <div className="mt-6 flex items-center gap-3 border-t border-veil/10 pt-5">
                    <Image src={r.avatar} alt={photoAlt(r.avatar)} width={44} height={44} className="h-11 w-11 rounded-full object-cover ring-2 ring-crimson-2/40" />
                    <div>
                      <p className="text-base font-semibold text-bone">{t(r.name)}</p>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-mist">{t(r.business)}</p>
                    </div>
                  </div>
                </div>
              </Tilt>
            </motion.article>
          ))}
          <motion.figure
            className="relative w-[82vw] shrink-0 snap-start overflow-hidden rounded-xl p-7 ring-1 ring-white/10 sm:w-[54vw] md:w-[42vw] lg:w-[34vw]"
            initial={{ opacity: 0, y: reduced ? 0 : 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-6% 0px" }}
            transition={{ duration: 0.8, delay: reduced ? 0 : 0.2, ease: EASE }}
          >
            <PosterBackdrop palette={crimson} />
            <div className="relative flex h-full flex-col">
              <span aria-hidden className="font-serif text-7xl leading-[0.5] text-[#ff3d5a]">
                &ldquo;
              </span>
              <blockquote className="mt-6 font-serif text-2xl italic leading-snug text-paper">{t(sagarQuote)}</blockquote>
              <figcaption className="mt-auto pt-6 text-sm font-semibold uppercase tracking-[0.2em] text-haze">{t("Sagar Babar")}</figcaption>
            </div>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}

/* The site's standard FAQ. */
export function MTFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions owners ask before applying")} className="pt-24">
      <Faq items={mtFaqs} kicker="Honest answers" title="Questions Owners Ask Before Applying" intro="Answers to what owners ask most before they apply." />
    </section>
  );
}

