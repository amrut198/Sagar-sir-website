"use client";

import { useRef, useState } from "react";
import Link from "@/components/shared/SiteLink";
import { AnimatePresence, motion, useInView } from "motion/react";
import { AlertCircle, ArrowRight, Briefcase, CalendarCheck, Eye, MessagesSquare, Factory, IndianRupee, MapPin, Check, Clock, Handshake, MessageSquare, Phone, Rocket, ShieldCheck, Sparkles, ThumbsUp, User, UserPlus, X } from "lucide-react";
import { crimson, ember, gold, rose } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useLanguage } from "@/app/i18n";
import { ACCESS_URL } from "./business-1";
import { ProfileCard, useRise } from "./LG";
import { checklist, fits, headline, icp, leadPath, lgAfterPay, lgFaqs, lgQuote, lgStudy, measures, mistakes, postingPlan, routine } from "./linkedin-growth";

const icpIcons = { Role: User, Industry: Factory, City: MapPin, Size: IndianRupee, Pain: AlertCircle };

/* 5. Two worked examples: a headline you can flip between before and after, and an ICP paragraph with its parts labelled. */
export function LGExamples() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  const [after, setAfter] = useState(true);

  return (
    <section aria-label={t("Worked examples")} className="pt-24">
      <SectionHeading kicker="Module 1, in practice" title="A Headline and an ICP, Before You Post Anything" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Both are illustrations written for this page, not real profiles.")}</p>} />
      <div className="gutter grid grid-cols-1 gap-4 lg:grid-cols-2">
        <motion.div {...rise()} className="flex flex-col rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 sm:p-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-crimson-2">{t("Example 1 · The headline")}</p>
          <p className="mt-2 text-sm text-mist">{t(headline.who)}</p>
          <div role="group" aria-label={t("Headline version")} className="isolate mt-5 inline-flex w-fit rounded-full bg-ink p-1 ring-1 ring-veil/15">
            {[
              ["Before", false],
              ["After", true],
            ].map(([l, v]) => (
              <button
                key={String(l)}
                type="button"
                aria-pressed={after === v}
                onClick={() => setAfter(v as boolean)}
                className={`relative min-h-10 rounded-full px-5 text-sm font-bold transition-colors ${after === v ? "text-white" : "text-mist hover:text-bone"}`}
              >
                {after === v && <motion.span layoutId="lg-headline-pill" className="absolute inset-0 -z-10 rounded-full bg-crimson" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                {t(String(l))}
              </button>
            ))}
          </div>
          <div className="mt-5" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={after ? "a" : "b"} initial={{ opacity: 0, y: reduced ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                <ProfileCard tone={after ? "after" : "before"} text={after ? headline.after : headline.before} />
              </motion.div>
            </AnimatePresence>
          </div>
          {after ? (
            <ul className="mt-4 flex flex-wrap gap-2">
              {headline.marks.map((m) => (
                <li key={m.label} className="rounded-full bg-crimson-2/10 px-3 py-1 text-xs font-semibold text-crimson-2 ring-1 ring-crimson-2/30">
                  {t(m.label)}
                </li>
              ))}
              <li className="rounded-full bg-crimson-2/10 px-3 py-1 text-xs font-semibold text-crimson-2 ring-1 ring-crimson-2/30">{t("Where: Pune")}</li>
            </ul>
          ) : (
            <p className="mt-4 text-sm text-mist">{t("Who is it for? What problem does it solve? Where? A visitor can't tell.")}</p>
          )}
          <p className="mt-auto pt-6 text-base leading-relaxed text-bone/85">{t(headline.note)}</p>
        </motion.div>

        <motion.div {...rise(0.1)} className="flex flex-col rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 sm:p-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-crimson-2">{t("Example 2 · The ICP in one paragraph")}</p>
          <p className="mt-2 text-sm text-mist">{t(icp.who)}</p>
          <ol className="mt-6 space-y-2">
            {icp.parts
              .filter((p) => p.label)
              .map((p, k) => {
                const Icon = icpIcons[p.label as keyof typeof icpIcons];
                return (
                  <motion.li
                    key={p.label}
                    className="grid grid-cols-[2.5rem_minmax(0,1fr)_1.5rem] items-center gap-3 rounded-xl bg-ink p-3 ring-1 ring-veil/10"
                    initial={{ opacity: 0, x: reduced ? 0 : -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{ duration: 0.45, delay: reduced ? 0 : 0.15 + k * 0.18, ease: EASE }}
                  >
                    <span className="grid size-10 place-items-center rounded-lg bg-crimson-2/10 text-crimson-2">
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">{t(p.label!)}</span>
                      <span className="block text-sm font-semibold leading-snug text-bone">{t(p.text).charAt(0).toUpperCase() + t(p.text).slice(1)}</span>
                    </span>
                    <motion.span
                      className="grid size-6 place-items-center rounded-full bg-crimson text-white"
                      initial={{ scale: reduced ? 1 : 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "-10% 0px" }}
                      transition={{ duration: 0.3, delay: reduced ? 0 : 0.4 + k * 0.18, ease: EASE }}
                    >
                      <Check className="size-3.5" aria-hidden />
                    </motion.span>
                  </motion.li>
                );
              })}
          </ol>
          <motion.blockquote
            className="mt-5 rounded-xl bg-crimson-2/[0.06] p-5 font-serif text-lg italic leading-relaxed text-bone ring-1 ring-crimson-2/20"
            initial={{ opacity: 0, y: reduced ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: reduced ? 0 : 1.2, ease: EASE }}
          >
            <span className="mb-2 block font-sans text-[10px] font-bold not-italic uppercase tracking-[0.2em] text-smoke">{t("Put together")}</span>
            &ldquo;
            {icp.parts.map((p, i) =>
              p.label ? (
                <span key={i} className="font-semibold text-crimson-2">
                  {t(p.text)}
                </span>
              ) : (
                <span key={i}>{t(p.text)}</span>
              ),
            )}
            &rdquo;
          </motion.blockquote>
          <p className="mt-auto pt-6 text-base leading-relaxed text-bone/85">{t(icp.note)}</p>
        </motion.div>
      </div>
    </section>
  );
}

/* 6. A four-week posting plan as a calendar: two slots a week, Tuesday and Friday. */
export function LGPostingPlan() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  return (
    <section aria-label={t("A four-week posting plan")} className="pt-24">
      <SectionHeading kicker="Module 2, in practice" title="A Four-Week Posting Plan for a Busy Owner" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Two posts a week, each written in about 20 minutes. Module 2 goes into formats and how to measure which of these your buyers respond to.")}</p>} />
      <div className="gutter">
        <div className="hidden grid-cols-[7rem_repeat(2,minmax(0,1fr))] gap-3 pb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-smoke md:grid">
          <span />
          <span>{t("Tuesday")}</span>
          <span>{t("Friday")}</span>
        </div>
        <ol className="space-y-3">
          {postingPlan.map((w, i) => (
            <li key={w.week} className="grid grid-cols-1 gap-2 md:grid-cols-[7rem_repeat(2,minmax(0,1fr))] md:gap-3">
              <span className="flex items-center font-display text-2xl leading-none text-bone md:text-3xl">{t(`Week ${w.week}`)}</span>
              {[
                ["Tue", w.tue],
                ["Fri", w.fri],
              ].map(([d, plan], k) => (
                <motion.div
                  key={d}
                  className="flex items-start gap-3 rounded-xl bg-ink-2 p-4 ring-1 ring-veil/10 transition-colors hover:ring-crimson-2/40"
                  initial={{ opacity: 0, scale: reduced ? 1 : 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-6% 0px" }}
                  transition={{ duration: 0.45, delay: reduced ? 0 : i * 0.1 + k * 0.08, ease: EASE }}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-crimson text-[11px] font-bold uppercase text-white">{t(d)}</span>
                  <span className="text-sm leading-relaxed text-bone/90">{t(plan)}</span>
                </motion.div>
              ))}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 7. From comment to meeting: five steps along one line, with the shortcut most people take struck out. */
export function LGLeadPath() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const icons = [ThumbsUp, MessageSquare, UserPlus, Handshake, Phone];
  return (
    <section aria-label={t("From comment to meeting")} className="pt-24">
      <SectionHeading kicker="A simple lead path" title="From Comment to Meeting" />
      <div className="gutter">
        <ol className="relative grid grid-cols-1 gap-6 md:grid-cols-5 md:gap-4">
          <motion.span
            aria-hidden
            className="absolute left-6 right-6 top-6 hidden h-0.5 origin-left bg-gradient-to-r from-crimson-2/30 via-crimson-2 to-crimson-2 md:block"
            initial={{ scaleX: reduced ? 1 : 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1.6, ease: EASE }}
          />
          {leadPath.map((s, i) => {
            const Icon = icons[i];
            const last = i === leadPath.length - 1;
            return (
              <motion.li
                key={s.title}
                className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-4 md:block"
                initial={{ opacity: 0, y: reduced ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-6% 0px" }}
                transition={{ duration: 0.5, delay: reduced ? 0 : 0.2 + i * 0.25, ease: EASE }}
              >
                <span className={`relative z-10 grid size-12 place-items-center rounded-full ring-4 ring-ink ${last ? "bg-crimson text-white" : "bg-ink-2 text-crimson-2 ring-offset-0"}`}>
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="md:mt-4 md:block">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-smoke">{t("Step")} {i + 1}</span>
                  <span className="mt-1 block text-lg font-semibold text-bone">{t(s.title)}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-mist">{t(s.text)}</span>
                </span>
              </motion.li>
            );
          })}
        </ol>
        <motion.div
          className="mt-10 flex flex-wrap items-center gap-3 rounded-2xl bg-crimson-2/[0.07] px-5 py-4 ring-1 ring-crimson-2/25"
          initial={{ opacity: 0, y: reduced ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: reduced ? 0 : 1.4, ease: EASE }}
        >
          <span className="text-sm text-mist">{t("Most people skip from step 1 straight to")}</span>
          <span className="rounded-full bg-ink-2 px-3 py-1 text-sm font-semibold text-bone/60 line-through decoration-crimson-2 decoration-2">&ldquo;{t("Please see my brochure")}&rdquo;</span>
          <span className="text-sm font-semibold text-bone">{t("The course teaches the steps in between.")}</span>
        </motion.div>
      </div>
    </section>
  );
}

/* 8. The weekly routine as a week strip: each day's block is as tall as the minutes it takes. */
export function LGRoutine() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const barsRef = useRef<HTMLOListElement>(null);
  const barsOn = useInView(barsRef, { once: true, margin: "-10% 0px" });
  return (
    <section aria-label={t("A weekly LinkedIn routine")} className="pt-24">
      <SectionHeading kicker="Without living on the app" title="A Weekly LinkedIn Routine" />
      <div className="gutter grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-10">
        <ol ref={barsRef} className="grid grid-cols-5 items-end gap-2 sm:gap-3">
          {routine.map((r, i) => (
            <li key={r.day} className="flex flex-col items-center">
              <span className={`mb-2 text-sm font-bold ${r.min ? "text-crimson-2" : "text-smoke"}`}>{r.min ? `${r.min} ${t("min")}` : t("Off")}</span>
              <div className="flex h-56 w-full items-end overflow-hidden rounded-xl bg-veil/[0.05] ring-1 ring-veil/10">
                <motion.span
                  className="block w-full origin-bottom rounded-xl bg-crimson"
                  style={{ height: `${(r.min / 20) * 100}%` }}
                  initial={{ scaleY: reduced ? 1 : 0 }}
                  animate={barsOn ? { scaleY: 1 } : undefined}
                  transition={{ duration: 0.7, delay: reduced ? 0 : i * 0.12, ease: EASE }}
                />
              </div>
              <span className="mt-2 font-display text-2xl leading-none text-bone">{t(r.day)}</span>
            </li>
          ))}
        </ol>
        <ul className="space-y-3">
          {routine
            .filter((r) => r.min)
            .map((r) => (
              <li key={r.day} className="flex gap-3 rounded-xl bg-ink-2 p-4 ring-1 ring-veil/10">
                <span className="flex h-fit items-center gap-1 rounded-md bg-crimson-2/10 px-2 py-1 text-xs font-bold text-crimson-2">
                  <Clock className="size-3.5" aria-hidden /> {t(r.day)}
                </span>
                <span className="text-sm leading-relaxed text-bone/90">{t(r.text)}</span>
              </li>
            ))}
          <li className="flex gap-3 rounded-xl bg-crimson p-4 text-white">
            <Sparkles className="size-4 shrink-0" aria-hidden />
            <span className="text-sm leading-relaxed">{t("Last Friday of the month: look at analytics and drop the post type that never works.")}</span>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* 9. Common mistakes, each struck through as it comes into view. */
export function LGMistakes() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  return (
    <section aria-label={t("Common mistakes")} className="pt-24">
      <SectionHeading kicker="Avoid these" title="Mistakes Business Owners Make on LinkedIn" />
      <ul className="gutter grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {mistakes.map((m, i) => (
          <motion.li
            key={m.title}
            className="group rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 transition-colors hover:ring-crimson-2/40"
            initial={{ opacity: 0, y: reduced ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-6% 0px" }}
            transition={{ duration: 0.55, delay: reduced ? 0 : (i % 3) * 0.1, ease: EASE }}
          >
            <span className="grid size-10 place-items-center rounded-full bg-crimson-2/10 text-crimson-2 ring-1 ring-crimson-2/30 transition-colors group-hover:bg-crimson group-hover:text-white">
              <X className="size-5" aria-hidden />
            </span>
            <h3 className="relative mt-5 w-fit text-lg font-semibold leading-snug text-bone">
              {t(m.title)}
              <motion.span
                aria-hidden
                className="absolute left-0 right-0 top-[0.7em] h-0.5 origin-left bg-crimson-2/70"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: reduced ? 0 : 1 }}
                viewport={{ once: true, margin: "-20% 0px" }}
                transition={{ duration: 0.5, delay: 0.5 + (i % 3) * 0.1, ease: EASE }}
              />
            </h3>
            <p className="mt-3 text-base leading-relaxed text-mist">{t(m.text)}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

/* 10. The profile checklist, working: tick items off and watch the ring fill. Nothing is saved. */
export function LGChecklist() {
  const { t } = useLanguage();
  const [done, setDone] = useState<boolean[]>(() => checklist.map(() => false));
  const count = done.filter(Boolean).length;
  const r = 52;
  const c = Math.round(2 * Math.PI * r * 10) / 10;

  return (
    <section aria-label={t("Profile checklist")} className="pt-24">
      <SectionHeading kicker="Use it today" title="A Profile Checklist You Can Tick Off Now" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Open your profile in another tab and tick each one you already have.")}</p>} />
      <div className="gutter grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-10">
        <div className="relative self-start overflow-hidden rounded-2xl p-8 ring-1 ring-white/10 lg:sticky lg:top-28">
          <PosterBackdrop palette={crimson} />
          <div className="relative flex flex-col items-center text-center">
            <div className="relative mb-5 grid size-40 place-items-center">
              <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90" aria-hidden>
                <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="10" />
                <motion.circle cx="60" cy="60" r={r} fill="none" stroke="#ff3d5a" strokeWidth="10" strokeLinecap="round" strokeDasharray={c} initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c * (1 - count / 10) }} transition={{ duration: 0.5, ease: EASE }} />
              </svg>
              <p className="relative font-display text-5xl leading-none text-paper" aria-live="polite">
                {count}
                <span className="text-2xl text-haze">/10</span>
              </p>
            </div>
            <p className="font-display text-3xl leading-none tracking-wide text-paper">{t(count === 10 ? "Profile ready" : count >= 6 ? "Nearly there" : "Your profile score")}</p>
            <p className="mt-2 text-sm text-haze">{t(count === 10 ? "Now the rhythm matters more than the profile." : "Each tick is one less reason for a buyer to leave.")}</p>
            {count > 0 && (
              <button type="button" onClick={() => setDone(checklist.map(() => false))} className="mt-4 min-h-10 rounded-full border border-white/25 px-4 text-xs font-semibold text-paper hover:bg-white/10">
                {t("Reset")}
              </button>
            )}
          </div>
        </div>
        <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {checklist.map((item, i) => (
            <li key={item}>
              <button
                type="button"
                role="checkbox"
                aria-checked={done[i]}
                onClick={() => setDone((d) => d.map((v, k) => (k === i ? !v : v)))}
                className={`flex min-h-full w-full items-start gap-3 rounded-xl p-4 text-left ring-1 transition-colors ${done[i] ? "bg-crimson-2/10 ring-crimson-2/40" : "bg-ink-2 ring-veil/10 hover:ring-veil/30"}`}
              >
                <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-md transition-colors ${done[i] ? "bg-crimson text-white" : "ring-1 ring-veil/30"}`}>{done[i] && <Check className="size-4" />}</span>
                <span className={`text-sm leading-relaxed ${done[i] ? "text-bone" : "text-bone/85"}`}>
                  <span className="mr-1.5 font-bold text-crimson-2">{i + 1}.</span>
                  {t(item)}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 11. What to measure: four poster cards in the style of the home page credentials; the last one is the number that matters. */
const measureCards = [
  { icon: Eye, palette: rose },
  { icon: MessageSquare, palette: gold },
  { icon: MessagesSquare, palette: ember },
  { icon: CalendarCheck, palette: crimson },
];

export function LGMeasure() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  return (
    <section aria-label={t("What to measure each month")} className="pt-24">
      <SectionHeading kicker="Module 3, in practice" title="What to Measure Each Month" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Module 3 shows where to find these numbers and how to decide what to change.")}</p>} />
      <ol className="gutter grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {measures.map((m, i) => {
          const { icon: Icon, palette } = measureCards[i];
          const last = i === measures.length - 1;
          return (
            <motion.li
              key={m.title}
              className="group"
              initial={{ opacity: 0, y: reduced ? 0 : 40, filter: reduced ? "blur(0px)" : "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-5% 0px" }}
              transition={{ duration: 0.6, delay: reduced ? 0 : i * 0.1, ease: EASE }}
            >
              <div
                className={`relative flex min-h-[19rem] flex-col justify-end overflow-hidden rounded-xl p-5 ring-1 transition duration-500 lg:group-hover:-translate-y-2 lg:group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,61,90,0.6)] ${
                  last ? "ring-crimson" : "ring-white/10"
                }`}
              >
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                  <PosterBackdrop palette={palette}>
                    <Icon aria-hidden className="absolute -right-6 -top-6 size-44 text-white/[0.07]" strokeWidth={1.25} />
                  </PosterBackdrop>
                </div>
                <span className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full border border-white/40 bg-black/40 text-paper backdrop-blur transition duration-500 group-hover:scale-110 group-hover:border-paper group-hover:bg-paper group-hover:text-[#0b0a0d]">
                  <Icon className="size-4" aria-hidden />
                </span>
                {last && (
                  <span className="absolute left-4 top-4 rounded-full bg-crimson px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">{t("The number that matters")}</span>
                )}
                <div className="relative">
                  <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.3em] text-[#ff3d5a]">{t("Number")} {String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-display text-3xl leading-[0.95] tracking-wide text-paper transition-transform duration-500 group-hover:-translate-y-1">{t(m.title)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-haze">{t(m.text)}</p>
                </div>
              </div>
              <div className="mt-2 h-[3px] w-full overflow-hidden rounded bg-veil/15">
                <motion.div
                  className="h-full origin-left bg-crimson"
                  initial={{ scaleX: reduced ? 1 : 0.04 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, delay: reduced ? 0 : 0.3 + i * 0.12, ease: EASE }}
                />
              </div>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}

/* 12. Two weeks of study as two cards with task lists. */
export function LGStudy() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("How to study this course in two weeks")} className="pt-24">
      <SectionHeading kicker="A suggested pace" title="How to Study This Course in Two Weeks" />
      <ol className="gutter grid grid-cols-1 gap-4 md:grid-cols-2">
        {lgStudy.map((w, i) => (
          <motion.li key={w.label} {...rise(i * 0.12, 36)} className="rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 sm:p-8">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-display text-5xl leading-none text-bone">{t(w.label)}</span>
              <span className="rounded-full bg-crimson px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-white">{t(w.modules)}</span>
            </div>
            <ul className="mt-6 space-y-3">
              {w.tasks.map((task) => (
                <li key={task} className="flex gap-3 text-base leading-relaxed text-bone/90">
                  <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-crimson-2/15 text-crimson-2">
                    <Check className="size-3.5" aria-hidden />
                  </span>
                  {t(task)}
                </li>
              ))}
            </ul>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

/* 13. Who it fits, a learner's words and the 7-day promise. */
export function LGFits() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const icons = [Briefcase, User, Rocket];
  return (
    <section aria-label={t("Who this course fits")} className="pt-24">
      <SectionHeading kicker="This course fits you if" title="You Sell to Businesses, Not Walk-ins" />
      <div className="gutter">
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {fits.map((f, i) => {
            const Icon = icons[i];
            return (
              <motion.li key={f.who} {...rise(i * 0.1)} className="rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10">
                <span className="grid size-11 place-items-center rounded-xl bg-crimson text-white">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-3xl leading-none tracking-wide text-bone">{t(f.who)}</h3>
                <p className="mt-2 text-base leading-relaxed text-mist">{t(f.text)}</p>
              </motion.li>
            );
          })}
        </ul>
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
          <motion.figure {...rise(0.1)} className="rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 sm:p-8">
            <span aria-hidden className="block font-serif text-7xl leading-[0.5] text-crimson-2">
              &ldquo;
            </span>
            <blockquote className="mt-5 font-serif text-[clamp(1.3rem,2.2vw,1.8rem)] italic leading-snug text-bone">{t(lgQuote.quote)}</blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-crimson to-[#5e0b1b] font-display text-xl text-paper">{t(lgQuote.name).charAt(0)}</span>
              <span>
                <span className="block text-base font-semibold text-bone">{t(lgQuote.name)}</span>
                <span className="block text-sm text-mist">{t(lgQuote.business)}</span>
              </span>
            </figcaption>
          </motion.figure>
          <motion.div {...rise(0.2)} className="relative overflow-hidden rounded-2xl p-6 ring-1 ring-white/10 sm:p-8">
            <PosterBackdrop palette={crimson} />
            <div className="relative">
              <ShieldCheck className="size-10 text-[#ff3d5a]" aria-hidden />
              <p className="mt-4 font-display text-4xl leading-none tracking-wide text-paper">{t("My 7-day promise")}</p>
              <p className="mt-3 text-sm leading-relaxed text-haze">
                {t("Buy it only if it fits the way you sell. If, after starting, you feel it is not right for you, write to contact@sagarbabar.com with your order details within 7 days of purchase.")}
              </p>
              <Link href="/refund-policy" className="mt-5 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-paper px-4 text-sm font-semibold text-[#0b0a0d] hover:bg-white">
                {t("Refund policy")} <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* 15. After you pay: four steps; the last is the money-back promise. */
export function LGAfterPay() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("After you pay")} className="pt-24">
      <SectionHeading kicker="After you pay" title="Four Steps to Module 1" />
      <ol className="gutter grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {lgAfterPay.map((s, i) => (
          <motion.li key={s.title} {...rise(i * 0.1)} className={`rounded-2xl p-6 ring-1 ${s.refund ? "bg-crimson-2/[0.08] ring-crimson-2/30" : "bg-ink-2 ring-veil/10"}`}>
            <span className="font-display text-5xl leading-none text-crimson-2">{String(i + 1).padStart(2, "0")}</span>
            <p className="mt-4 text-lg font-semibold text-bone">{t(s.title)}</p>
            <p className="mt-1 text-sm leading-relaxed text-mist">{t(s.text)}</p>
            {s.access && (
              <a href={ACCESS_URL} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-crimson-2 underline underline-offset-4">
                {t("Access your courses")} <ArrowRight className="size-4" aria-hidden />
              </a>
            )}
            {s.refund && (
              <Link href="/refund-policy" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-crimson-2 underline underline-offset-4">
                {t("Refund policy")} <ArrowRight className="size-4" aria-hidden />
              </Link>
            )}
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

/* The site's standard FAQ. */
export function LGFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Course questions")} className="pt-24">
      <Faq items={lgFaqs} kicker="Before you join" title="Course Questions" intro="Answers to what people ask most before they buy the LinkedIn Playbook." />
    </section>
  );
}
