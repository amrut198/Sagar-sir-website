"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "@/components/shared/SiteLink";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowRightCircle, Plus, ShieldAlert, ThumbsDown, ThumbsUp, X } from "lucide-react";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { CONTACT_EMAIL } from "@/lib/site-config";
import { ACCESS_URL, afterSteps, fixes, include, routes, safety } from "./data";

function useRise() {
  const reduced = useReducedMotionPref();
  return {
    reduced,
    rise: (delay = 0) => ({
      initial: { opacity: 0, y: reduced ? 0 : 22 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-6% 0px" },
      transition: { duration: 0.7, delay: reduced ? 0 : delay, ease: EASE },
    }),
  };
}

/* Which subject line to use for each kind of question. */
export function QuestionRoutes() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Where your question goes")} className="pt-16">
      <SectionHeading
        kicker="Where your question goes"
        title="Pick the Row That Matches"
        aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("The subject line decides who reads your message first. Copy the one that fits.")}</p>}
      />
      <div className="gutter">
        <ul className="overflow-hidden rounded-2xl ring-1 ring-veil/10">
          {routes.map((r, i) => (
            <motion.li
              key={r.question}
              {...rise(Math.min(i, 6) * 0.04)}
              className="grid gap-x-6 gap-y-2 border-t border-veil/10 bg-ink-2 px-5 py-4 first:border-t-0 sm:grid-cols-[minmax(0,5fr)_minmax(0,2fr)_minmax(0,5fr)] sm:items-center sm:px-7"
            >
              <span className="text-base font-semibold text-bone">{t(r.question)}</span>
              <span className="text-sm text-mist">
                {r.href ? (
                  <Link href={r.href} className="inline-flex items-center gap-1 font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 hover:text-crimson-2">
                    {t(r.place)} <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                ) : (
                  t(r.place)
                )}
              </span>
              <code className="w-fit rounded-lg bg-crimson-2/[0.08] px-3 py-1.5 font-sans text-sm text-crimson-2 ring-1 ring-crimson-2/20">{t(r.subject)}</code>
            </motion.li>
          ))}
        </ul>
        <motion.p {...rise()} className="mt-6 max-w-3xl text-base leading-relaxed text-mist">
          {t("If two rows fit, choose the one that matches what you need first. A college that wants a workshop and a speaking slot should start with “Institution”, because the program discussion decides the rest.")}
        </motion.p>
        <motion.div {...rise(0.05)} className="mt-6 rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 sm:p-7">
          <p className="text-lg font-semibold text-bone">{t("A note for colleges and training institutes")}</p>
          <p className="mt-2 max-w-[75ch] text-base leading-relaxed text-mist">
            {t("Institution Programs are structured entrepreneurship programs based on the Sagar Babar course. If you are a principal, a placement officer or an incubation centre head, tell us how many students you expect, which year they are in, and whether the program is for credit or for interest.")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* Checklists by message type, plus the same email written badly and well. */
export function WhatToInclude() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const list = include[active];

  const onKey = (e: KeyboardEvent) => {
    const n = include.length;
    const map: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: n - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    const v = (map[e.key] + n) % n;
    setActive(v);
    tabs.current[v]?.focus();
  };

  return (
    <section aria-label={t("What to include in your message")} className="pt-16">
      <SectionHeading
        kicker="Get a fast answer"
        title="What to Put in Your First Message"
        aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Most delays happen because the first message is missing one detail.")}</p>}
      />
      <div className="gutter grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-10">
        <motion.div {...rise()}>
          <div role="tablist" aria-label={t("Type of message")} onKeyDown={onKey} className="rail -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-1 lg:mx-0 lg:px-0">
            {include.map((x, i) => {
              const on = i === active;
              return (
                <button
                  key={x.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`include-tab-${x.id}`}
                  aria-selected={on}
                  aria-controls="include-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`min-h-11 shrink-0 rounded-full px-5 text-sm font-semibold transition-colors ${
                    on ? "bg-crimson text-white" : "border border-veil/20 text-bone/80 hover:border-veil/40 hover:text-bone"
                  }`}
                >
                  {t(x.label)}
                </button>
              );
            })}
          </div>
          <div id="include-panel" role="tabpanel" aria-labelledby={`include-tab-${list.id}`} className="mt-5 rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 sm:p-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={list.id}
                initial={{ opacity: 0, y: reduced ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <ol className="space-y-3">
                  {list.items.map((it, i) => (
                    <li key={it} className="flex gap-4 text-base leading-relaxed text-bone/85">
                      <span className="w-6 shrink-0 font-display text-2xl leading-none text-crimson-2">{i + 1}</span>
                      {t(it)}
                    </li>
                  ))}
                </ol>
                {list.note && <p className="mt-5 border-t border-veil/10 pt-4 text-sm leading-relaxed text-mist">{t(list.note)}</p>}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        <motion.div {...rise(0.1)} className="flex flex-col gap-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-smoke">{t("Example: one email, two versions")}</p>
          <div className="rounded-2xl bg-ink-2 p-5 ring-1 ring-veil/10">
            <p className="flex items-center gap-2 text-sm font-semibold text-mist">
              <ThumbsDown className="size-4 text-smoke" aria-hidden /> {t("Slow: the team has to write back")}
            </p>
            <p className="mt-3 font-serif text-xl italic text-bone/80">&ldquo;{t("Course not opening, please help.")}&rdquo;</p>
            <p className="mt-2 text-sm text-smoke">{t("Adds a day or two while the team asks which course, which email and when you paid.")}</p>
          </div>
          <div className="rounded-2xl bg-crimson-2/[0.06] p-5 ring-1 ring-crimson-2/30">
            <p className="flex items-center gap-2 text-sm font-semibold text-crimson-2">
              <ThumbsUp className="size-4" aria-hidden /> {t("Fast: fixed in one step")}
            </p>
            <p className="mt-3 text-sm font-semibold text-bone">Course support: Business 1.0</p>
            <p className="mt-1 text-base leading-relaxed text-bone/85">
              {t("Paid ₹999 on 5 March using rahul@example.com and 98XXXXXX10. UTR 4123XXXX. After login I see ‘no active courses’.")}
            </p>
          </div>
          <p className="text-sm leading-relaxed text-mist">{t("The second email takes one extra minute to write and usually saves a few days.")}</p>
        </motion.div>
      </div>
    </section>
  );
}

/* Common course-access problems as an accordion. */
export function FixProblems() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section aria-label={t("Fix common course problems")} className="pt-16">
      <SectionHeading
        kicker="Before you write about course access"
        title="Fix Common Course Problems Yourself"
        aside={
          <p className="max-w-3xl text-base leading-relaxed text-mist">
            {t("All courses are delivered on course.sagarbabar.com. Your purchase is linked to the email address and phone number used at checkout. Most access problems come from logging in with a different email.")}
          </p>
        }
      />
      <div className="gutter grid gap-6 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-10">
        <ul className="space-y-3">
          {fixes.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.li
                key={f.q}
                {...rise(Math.min(i, 5) * 0.04)}
                className={`overflow-hidden rounded-2xl ring-1 transition-colors ${isOpen ? "bg-veil/[0.05] ring-crimson-2/40" : "bg-veil/[0.02] ring-veil/10 hover:ring-veil/20"}`}
              >
                <h3>
                  <button
                    type="button"
                    id={`fix-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`fix-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6"
                  >
                    <span className={`font-display text-2xl leading-none ${isOpen ? "text-crimson-2" : "text-smoke"}`}>{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 text-base font-semibold text-bone sm:text-lg">&ldquo;{t(f.q)}&rdquo;</span>
                    <motion.span
                      aria-hidden
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: reduced ? 0 : 0.3, ease: EASE }}
                      className={`grid size-9 shrink-0 place-items-center rounded-full border ${isOpen ? "border-crimson-2 bg-crimson-2 text-white" : "border-veil/20 text-bone"}`}
                    >
                      <Plus className="size-4" />
                    </motion.span>
                  </button>
                </h3>
                <motion.div
                  id={`fix-${i}`}
                  role="region"
                  aria-labelledby={`fix-q-${i}`}
                  inert={!isOpen}
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: reduced ? 0 : 0.35, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl px-5 pb-5 text-base leading-relaxed text-bone/75 sm:pl-[4.5rem] sm:pr-6">{t(f.a)}</p>
                </motion.div>
              </motion.li>
            );
          })}
        </ul>

        <motion.aside {...rise(0.1)} className="h-fit rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 sm:p-7 lg:sticky lg:top-28">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-crimson-2">{t("Direct login")}</p>
          <p className="mt-3 font-display text-3xl leading-none tracking-wide text-bone">{t("Open your courses")}</p>
          <a
            href={ACCESS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-crimson px-6 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep"
          >
            {t("COURSE LOGIN")} <ArrowRightCircle className="size-4" aria-hidden />
          </a>
          <p className="mt-5 text-sm leading-relaxed text-mist">
            {t("If none of these steps work, email the team with the details listed above. That is the fastest route.")}
          </p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-3 inline-block text-sm font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 hover:text-crimson-2">
            {CONTACT_EMAIL}
          </a>
        </motion.aside>
      </div>
    </section>
  );
}

/* How to tell a real message from a fake one. */
export function FakeAccounts() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Stay safe from fake accounts")} className="pt-16">
      <div className="gutter">
        <motion.div {...rise()} className="relative isolate overflow-hidden rounded-3xl p-6 ring-1 ring-crimson-2/30 sm:p-10">
          <div aria-hidden className="absolute inset-0 -z-10 bg-crimson-2/[0.06]" />
          <div className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12">
            <div>
              <span className="grid size-14 place-items-center rounded-2xl bg-crimson text-white">
                <ShieldAlert className="size-7" aria-hidden />
              </span>
              <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.28em] text-crimson-2">{t("Stay safe from fake accounts")}</p>
              <h2 className="mt-3 font-display text-[clamp(2.4rem,4.5vw,3.8rem)] leading-[0.9] tracking-wide text-bone">{t("How to Tell a Real Message From a Fake One")}</h2>
              <p className="mt-4 text-base leading-relaxed text-mist">
                {t("Popular creators get copied. Fake pages and WhatsApp numbers sometimes use a creator's photo to sell “discounted” courses or “guaranteed loan approval”.")}
              </p>
            </div>
            <ul className="grid gap-px overflow-hidden rounded-2xl bg-veil/10">
              {safety.map((s, i) => (
                <motion.li key={s.title} {...rise(0.05 + i * 0.05)} className="flex gap-4 bg-ink p-5">
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-crimson-2/40 text-crimson-2">
                    <X className="size-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  <span>
                    <span className="block text-base font-semibold text-bone">{t(s.title)}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-mist">{t(s.text)}</span>
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
          <p className="mt-8 border-t border-crimson-2/20 pt-5 text-base leading-relaxed text-bone/85">
            {t("Think someone is pretending to be Sagar or his team? Email")}{" "}
            <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Fake account")}`} className="font-semibold text-crimson-2 underline underline-offset-4">
              {CONTACT_EMAIL}
            </a>{" "}
            {t("with “Fake account” in the subject and a screenshot.")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* What happens after you write, as a five-step line. */
export function AfterYouWrite() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section aria-label={t("What happens after you write")} className="pb-20 pt-16">
      <SectionHeading kicker="After you write" title="What Happens Next" />
      <div className="gutter">
        <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-6">
          <motion.span
            aria-hidden
            className="absolute bottom-6 left-[1.4rem] top-6 w-px bg-gradient-to-b from-crimson-2/70 to-veil/15 lg:bottom-auto lg:left-6 lg:right-6 lg:top-[1.4rem] lg:h-px lg:w-auto lg:bg-gradient-to-r"
            initial={{ clipPath: reduced ? "inset(0% 0% 0% 0%)" : "inset(0% 100% 100% 0%)" }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1.4, delay: 0.2, ease: EASE }}
          />
          {afterSteps.map((s, i) => (
            <motion.li key={s.title} {...rise(i * 0.08)} className="relative grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 lg:block">
              <span className="relative grid size-11 place-items-center rounded-full bg-crimson font-display text-xl leading-none text-white ring-4 ring-ink">{i + 1}</span>
              <div className="lg:mt-5">
                <p className="text-lg font-semibold text-bone">{t(s.title)}</p>
                <p className="mt-1.5 text-base leading-relaxed text-mist">{t(s.text)}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
