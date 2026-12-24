"use client";

import { useState } from "react";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight, Ban, BookOpen, CalendarClock, Check, Mail, MessageCircle, PlayCircle, Repeat, X } from "lucide-react";
import { crimson } from "@/components/home/sections/data";
import { CourseArt, PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { EASE, SectionHeading, Tilt, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { socialLinks } from "@/lib/navigation";
import { useLanguage } from "@/app/i18n";
import { course, useRise } from "./WC";
import PosterRail from "./PosterRail";
import { budget, budgetNote, fiveQuestions, limits, mentorSigns, mentorship, tips, wcFaqs, wcMistakes } from "./which-course";

const youtube = socialLinks.find((s) => s.label === "YouTube")!.href;

/* 5. Every course by budget, as the home page's "Our Courses": big poster cards on a pinned sideways track. */
function BudgetCard({ i }: { i: number }) {
  const { t } = useLanguage();
  const b = budget[i];
  const c = course(b.pick)!;
  const best = b.pick === "business-1";
  return (
    <motion.article
      className="w-[84vw] shrink-0 snap-start sm:w-[62vw] lg:w-[46vw] xl:w-[42vw]"
      initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px -10% 0px 0px" }}
      transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
    >
      <Tilt max={5} className="group rounded-2xl">
        <Link
          href={c.href}
          draggable={false}
          data-cursor="view"
          aria-label={`${t(c.title)}, ${c.price}: ${t("View course")}`}
          className="relative block aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/10 transition duration-500 group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] group-hover:ring-white/25 sm:aspect-[16/12] lg:aspect-auto lg:h-[66vh]"
        >
          <div className="absolute inset-0 overflow-hidden rounded-2xl">
            <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]">
              <CourseArt course={c} />
            </div>
          </div>
          <div className="absolute left-5 top-5 flex items-center gap-2 sm:left-7 sm:top-7">
            <span className="font-display text-xl leading-none text-crimson-2">S</span>
            <span className="text-[10px] font-bold tracking-[0.34em] text-paper/80">{t("ORIGINAL")}</span>
          </div>
          <span className="absolute right-5 top-5 rounded border border-white/30 px-1.5 py-px text-[10px] font-bold text-paper sm:right-7 sm:top-7">{String(i + 1).padStart(2, "0")}</span>

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 [transform:translateZ(40px)]">
            <p className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-haze">
              {t("Budget")} {c.price}
              {best && <span className="rounded-full bg-crimson px-2.5 py-0.5 text-[10px] tracking-[0.14em] text-white">{t("Best first buy")}</span>}
            </p>
            <h3 className="font-display text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.88] tracking-wide text-paper">{t(c.title)}</h3>
            <p className="mt-3 max-w-md text-base leading-relaxed text-paper/75">{t(b.get)}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="flex min-h-11 items-center gap-2 rounded-md bg-paper px-5 text-sm font-bold text-[#0b0a0d] transition group-hover:bg-white">▶ {t("View course")}</span>
              <span className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-paper">{c.price}</span>
                {c.mrp && <s className="text-sm text-haze">{c.mrp}</s>}
              </span>
            </div>
          </div>
        </Link>
      </Tilt>
    </motion.article>
  );
}

export function WCBudget() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Course comparison by budget")}>
      <PosterRail
        kicker={`${budget.length} courses, by budget`}
        title="Every Course, Price by Price"
        intro={budgetNote}
        label="course"
        slides={budget.map((b, i) => (
          <BudgetCard key={b.pick} i={i} />
        ))}
        outro={
          <a
            href="#finder"
            data-cursor="link"
            className="group flex aspect-[3/4] w-[70vw] shrink-0 snap-start flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-veil/15 p-6 text-center transition hover:border-crimson-2/60 sm:w-[44vw] lg:aspect-auto lg:h-[66vh] lg:w-[24vw]"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-veil/25 text-2xl text-bone transition group-hover:scale-110 group-hover:border-crimson-2 group-hover:text-crimson-2">↑</span>
            <span className="font-display text-3xl tracking-wide text-bone">{t("Still unsure?")}</span>
            <span className="text-sm text-mist">{t("Use the course finder at the top of this page.")}</span>
          </a>
        }
      />
    </section>
  );
}

/* 6. Common mistakes when choosing. */
export function WCMistakes() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Common mistakes when choosing")} className="pt-24">
      <SectionHeading kicker="Avoid these" title="Common Mistakes When Choosing" />
      <ul className="gutter grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {wcMistakes.map((m, i) => (
          <motion.li key={m.title} {...rise((i % 3) * 0.1)} className="group rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 transition-colors hover:ring-crimson-2/40">
            <span className="grid size-10 place-items-center rounded-full bg-crimson-2/10 text-crimson-2 ring-1 ring-crimson-2/30 transition-colors group-hover:bg-crimson group-hover:text-white">
              <X className="size-5" aria-hidden />
            </span>
            <h3 className="mt-5 text-lg font-semibold leading-snug text-bone">{t(m.title)}</h3>
            <p className="mt-2 text-base leading-relaxed text-mist">{t(m.text)}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

/* 7. What each course will not do: course poster strip on the left, its limit on the right. */
export function WCLimits() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("What each course will not do")} className="pt-24">
      <SectionHeading kicker="Know the limits" title="What Each Course Will Not Do" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("It is just as useful to know a course's limits as its contents.")}</p>} />
      <div className="gutter">
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {limits.map((l, i) => {
            const c = course(l.pick)!;
            return (
              <motion.li key={l.pick} {...rise((i % 2) * 0.1)} className="grid grid-cols-[6rem_minmax(0,1fr)] overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-veil/10 sm:grid-cols-[8rem_minmax(0,1fr)]">
                <div className="relative grid place-items-center">
                  <PosterBackdrop palette={c.palette} />
                  <Ban className="relative size-8 text-paper/80" aria-hidden />
                </div>
                <div className="p-5">
                  <p className="font-semibold text-bone">{t(c.title)}</p>
                  <p className="mt-1 text-sm leading-relaxed text-mist">{t(l.text.charAt(0).toUpperCase() + l.text.slice(1))}</p>
                </div>
              </motion.li>
            );
          })}
        </ul>
        <motion.p {...rise(0.1)} className="mt-6 font-serif text-xl italic text-bone">
          {t("No course will run your business for you. Each gives you a method and the worksheets to apply it. The applying is your part.")}
        </motion.p>
      </div>
    </section>
  );
}

/* 8. Five questions to ask before buying any course, and five habits to get the most from it, side by side. */
export function WCBeforeAfter() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const tipIcons = [CalendarClock, BookOpen, Check, MessageCircle, Repeat];
  return (
    <section aria-label={t("Before and after you buy")} className="pt-24">
      <SectionHeading kicker="Before and after you buy" title="Ask These First, Then Do These" />
      <div className="gutter grid grid-cols-1 gap-4 lg:grid-cols-2">
        <motion.div {...rise()} className="rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 sm:p-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-crimson-2">{t("Before buying any business course")}</p>
          <p className="mt-1 text-sm text-mist">{t("These apply to Sagar's courses and to anyone else's.")}</p>
          <ol className="mt-5 space-y-4">
            {fiveQuestions.map((q, i) => (
              <li key={q.q} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3">
                <span className="font-display text-3xl leading-none text-crimson-2">{i + 1}</span>
                <span>
                  <span className="block font-semibold text-bone">{t(q.q)}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-mist">{t(q.a)}</span>
                </span>
              </li>
            ))}
          </ol>
          <a href={youtube} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-veil/25 px-5 text-sm font-semibold text-bone transition hover:border-crimson-2 hover:text-crimson-2">
            <PlayCircle className="size-4" aria-hidden /> {t("Watch free videos on YouTube")}
          </a>
        </motion.div>
        <motion.div {...rise(0.12)} className="relative overflow-hidden rounded-2xl p-6 ring-1 ring-white/10 sm:p-8">
          <PosterBackdrop palette={crimson} />
          <div className="relative">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#ff6b80]">{t("Getting the most from it")}</p>
            <p className="mt-1 text-sm text-haze">{t("Whichever course you choose.")}</p>
            <ul className="mt-5 space-y-3">
              {tips.map((tip, i) => {
                const Icon = tipIcons[i];
                return (
                  <li key={tip.title} className="flex gap-3 rounded-xl bg-black/35 p-4 ring-1 ring-white/10">
                    <Icon className="mt-0.5 size-5 shrink-0 text-[#ff3d5a]" aria-hidden />
                    <span>
                      <span className="block font-semibold text-paper">{t(tip.title)}</span>
                      <span className="block text-sm leading-relaxed text-haze">{t(tip.text)}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* 9. Signs you need mentorship: tick the ones that are true; two or more and the verdict changes. Nothing is saved. */
export function WCMentorCheck() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const [on, setOn] = useState<boolean[]>(() => mentorSigns.map(() => false));
  const count = on.filter(Boolean).length;
  const mentor = count >= 2;

  return (
    <section aria-label={t("Signs you need mentorship, not a course")} className="pt-24">
      <SectionHeading kicker="Course or mentorship?" title="Signs You Need Mentorship, Not a Course" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Tick the ones that are true for you.")}</p>} />
      <div className="gutter grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {mentorSigns.map((s, i) => (
            <li key={s}>
              <button
                type="button"
                role="checkbox"
                aria-checked={on[i]}
                onClick={() => setOn((v) => v.map((x, k) => (k === i ? !x : x)))}
                className={`flex h-full min-h-20 w-full items-start gap-3 rounded-xl p-4 text-left text-sm leading-relaxed ring-1 transition-colors ${on[i] ? "bg-crimson-2/10 text-bone ring-crimson-2/40" : "bg-ink-2 text-bone/85 ring-veil/10 hover:ring-veil/30"}`}
              >
                <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-md transition-colors ${on[i] ? "bg-crimson text-white" : "ring-1 ring-veil/30"}`}>{on[i] && <Check className="size-4" />}</span>
                {t(s)}
              </button>
            </li>
          ))}
        </ul>
        <div aria-live="polite" className="relative overflow-hidden rounded-2xl p-7 ring-1 ring-white/10">
          <motion.div className="absolute inset-0" animate={{ opacity: mentor ? 1 : 0 }} transition={{ duration: reduced ? 0 : 0.5 }}>
            <PosterBackdrop palette={crimson} />
          </motion.div>
          {!mentor && <div className="absolute inset-0 bg-ink-2" />}
          <div className="relative">
            <p className={`text-[11px] font-bold uppercase tracking-[0.26em] ${mentor ? "text-haze" : "text-smoke"}`}>{t("{n} of 4 true").replace("{n}", String(count))}</p>
            <p className={`mt-2 font-display text-[clamp(2.4rem,4vw,3.2rem)] leading-[0.92] tracking-wide ${mentor ? "text-paper" : "text-bone"}`}>{t(mentor ? "Look at mentorship first" : "A course is a good start")}</p>
            <p className={`mt-3 text-base leading-relaxed ${mentor ? "text-haze" : "text-mist"}`}>
              {t(mentor ? mentorship.line : "Use the course finder above, or the problem list, to pick where to start.")}
            </p>
            {mentor ? (
              <p className="mt-5 flex items-center gap-2 text-sm text-paper">
                <Mail className="size-4" aria-hidden /> {t("Ask at")} <span className="font-semibold">{mentorship.contact}</span>
              </p>
            ) : (
              <a href="#finder" className="mt-5 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-crimson px-5 text-sm font-semibold text-white">
                {t("Open the course finder")} <ArrowRight className="size-4" aria-hidden />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* The site's standard FAQ. */
export function WCFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Quick answers")} className="pt-24">
      <Faq items={wcFaqs} kicker="Quick answers" title="Choosing a Course" intro="Short answers to what people ask while deciding." />
    </section>
  );
}
