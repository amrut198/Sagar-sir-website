"use client";

import Breadcrumb from "@/components/shared/Breadcrumb";
import { photoAlt } from "@/lib/photo-alt";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  LayoutGrid,
} from "lucide-react";
import { courses, crimson, ember, gold } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import {
  EASE,
  Magnetic,
  SectionHeading,
  Tilt,
  useReducedMotionPref,
} from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { CheckArt, MissingArt, TooLongArt, testIcons } from "./BCVisuals";
import { useLanguage } from "@/app/i18n";
import { ACCESS_URL } from "./business-1";
import {
  bakeryReading,
  bcAfterPay,
  bcEnrolUrl,
  bcFaqs,
  bcHero,
  bcProblem,
  bcQuote,
  bcTeacher,
  blocks,
  checks,
  cheapTests,
  moments,
  threeBusinesses,
  versus,
} from "./business-canvas";

const course = courses.find((c) => c.id === "business-canvas")!;

/* The standard canvas layout on a ten-column grid: partners, activities and resources, value, relationships and channels, segments; costs and revenue below. */
const AREAS = `"par par act act val val rel rel seg seg" "par par res res val val cha cha seg seg" "cos cos cos cos cos rev rev rev rev rev"`;

function useRise() {
  const reduced = useReducedMotionPref();
  return {
    reduced,
    rise: (delay = 0) => ({
      initial: { opacity: 0, y: reduced ? 0 : 24 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-6% 0px" },
      transition: { duration: 0.8, delay: reduced ? 0 : delay, ease: EASE },
    }),
  };
}

/* 1. Hero: the promise on the left; on the right an empty canvas that fills in, block by block, in reading order. */
export function BCHero() {
  const reduced = useReducedMotionPref();
  const { lang } = useLanguage();
  const load = (d: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: d, ease: EASE },
  });

  return (
    <section
      aria-labelledby="bc-title"
      className="relative isolate overflow-hidden pb-16 pt-28 lg:pt-36"
    >
      <div
        aria-hidden
        className="absolute -right-40 top-10 -z-10 hidden size-[42rem] rounded-full bg-[radial-gradient(closest-side,rgba(229,19,43,0.16),transparent)] lg:block light:opacity-50"
      />
      <div className="gutter grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14">
        <div className="min-w-0">
          <Breadcrumb parent={{ name: "Courses", path: "/courses" }} here="Business Canvas" />
          <motion.span
            {...load(0)}
            className="inline-flex items-center gap-2 rounded-full border border-crimson-2/30 bg-crimson-2/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-crimson-2"
          >
            <LayoutGrid className="size-3.5" aria-hidden /> Business canvas
            course
          </motion.span>
          <motion.p
            {...load(0.06)}
            lang={lang}
            className="mt-5 font-serif text-xl italic text-mist"
          >
            {lang === "mr" ? bcHero.kickerMr : bcHero.kickerEn}
          </motion.p>
          <motion.h1
            {...load(0.12)}
            id="bc-title"
            className="mt-3 font-display text-[clamp(2.8rem,6vw,5.6rem)] leading-[0.88] tracking-wide text-bone"
          >
            {bcHero.title}{" "}
            <span className="font-serif text-[0.62em] normal-case italic leading-[1.05] tracking-normal text-crimson-2">
              {bcHero.accent}
            </span>
          </motion.h1>
          <motion.p
            {...load(0.2)}
            className="mt-6 max-w-2xl text-base leading-relaxed text-bone/80 sm:text-lg"
          >
            {bcHero.sub}
          </motion.p>
          <motion.div
            {...load(0.28)}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4"
          >
            <Magnetic>
              <a
                href={bcEnrolUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sb-slide-btn shine-sweep group inline-flex min-h-12 items-center gap-2 overflow-hidden rounded-full px-7 text-sm font-bold tracking-[0.12em] text-white lg:shadow-[0_0_40px_rgba(229,19,43,0.4)]"
              >
                ▶ START FOR {course.price}
                <span
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </Magnetic>
            <a
              href="#nine-blocks"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 hover:text-crimson-2"
            >
              See the nine blocks <ArrowDown className="size-4" aria-hidden />
            </a>
          </motion.div>
          <motion.dl
            {...load(0.36)}
            className="mt-10 flex flex-wrap gap-x-10 gap-y-4"
          >
            {[
              ["9", "Blocks"],
              ["1", "Page"],
              [course.price, "One-time payment"],
            ].map(([n, l]) => (
              <div key={l} className="flex flex-col-reverse">
                <dt className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-smoke">
                  {l}
                  {l === "One-time payment" && course.mrp && (
                    <s className="ml-2">{course.mrp}</s>
                  )}
                </dt>
                <dd className="font-display text-4xl leading-none tracking-wide text-bone">
                  {n}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: EASE }}
        >
          <Tilt max={4} className="rounded-3xl">
            <div className="rounded-3xl bg-[#0b0a0d] p-3 ring-1 ring-white/15 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)] sm:p-4">
              <div className="mb-3 flex items-center justify-between px-1">
                <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-haze">
                  Your business, one page
                </span>
                <span className="font-display text-lg leading-none text-crimson-2">
                  9 / 9
                </span>
              </div>
              <div
                className="grid aspect-[10/7] grid-cols-10 grid-rows-[1fr_1fr_0.8fr] gap-1.5"
                style={{ gridTemplateAreas: AREAS }}
              >
                {blocks.map((b, i) => (
                  <motion.div
                    key={b.key}
                    style={{ gridArea: b.area }}
                    className="flex min-w-0 flex-col justify-between overflow-hidden rounded-lg bg-white/[0.05] p-2 ring-1 ring-white/10 sm:p-2.5"
                    initial={{ opacity: 0, scale: reduced ? 1 : 0.85 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      backgroundColor: [
                        "rgba(229,19,43,0.55)",
                        "rgba(255,255,255,0.05)",
                      ],
                    }}
                    transition={{
                      duration: 0.5,
                      delay: reduced ? 0 : 0.7 + i * 0.18,
                      ease: EASE,
                      backgroundColor: {
                        duration: 1.2,
                        delay: reduced ? 0 : 0.7 + i * 0.18,
                      },
                    }}
                  >
                    <span className="font-display text-xl leading-none text-crimson-2 sm:text-2xl">
                      {b.n}
                    </span>
                    <span className="hidden text-[10px] font-semibold leading-tight text-paper/85 sm:block md:text-[11px]">
                      {b.title}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </Tilt>
          <p className="mt-3 text-center text-xs text-smoke">
            The nine blocks of the Business Model Canvas, in the order the
            course fills them
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* 2. Why this tool: the argument on the left; Sagar's portrait with three facts on the right. */
export function BCTeacher() {
  const { reduced, rise } = useRise();
  return (
    <section aria-label="Why this tool" className="pt-20">
      <SectionHeading kicker={bcTeacher.kicker} title={bcTeacher.title} />
      <div className="gutter grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-14">
        <div>
          {bcTeacher.body.map((p, i) => (
            <motion.p
              key={i}
              {...rise(i * 0.08)}
              className={
                i === 0
                  ? "font-serif text-[clamp(1.5rem,2.4vw,2.1rem)] italic leading-snug text-bone"
                  : "mt-6 max-w-2xl text-lg leading-relaxed text-mist"
              }
            >
              {p}
            </motion.p>
          ))}
          <motion.dl
            {...rise(0.16)}
            className="mt-10 grid grid-cols-3 divide-x divide-veil/15 rounded-2xl bg-ink-2 ring-1 ring-veil/10"
          >
            {bcTeacher.stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col-reverse px-4 py-5 sm:px-6"
              >
                <dt className="mt-2 text-xs leading-snug text-mist sm:text-sm">
                  {s.label}
                </dt>
                <dd className="font-display text-4xl leading-none text-bone sm:text-5xl">
                  {s.n}
                  {s.unit && (
                    <span className="ml-1 text-xl text-crimson-2">
                      {s.unit}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
        <motion.figure
          className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/10"
          initial={{
            clipPath: reduced
              ? "inset(0% 0% 0% 0% round 16px)"
              : "inset(0% 100% 0% 0% round 16px)",
          }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0% round 16px)" }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.1, ease: EASE }}
        >
          <Image
            src="/images/sagar-blazer.webp"
            alt="Sagar Babar in a navy blazer and white shirt"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            quality={90}
            className="object-cover object-top"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent"
          />
          <figcaption className="absolute inset-x-0 bottom-0 p-6">
            <p className="font-display text-3xl leading-none tracking-wide text-paper">
              Sagar Babar
            </p>
            <p className="mt-2 text-sm leading-relaxed text-haze">
              {bcTeacher.bio}
            </p>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}

/* 3. The problem: two failing extremes meet one bar, the canvas, which answers five questions. */
export function BCProblem() {
  const { reduced, rise } = useRise();
  return (
    <section aria-label="The problem" className="pt-24">
      <SectionHeading kicker="The problem" title={bcProblem.title} />
      <div className="gutter">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {bcProblem.sides.map((s, i) => (
            <motion.div
              key={s.label}
              {...rise(i * 0.1)}
              className="rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 sm:p-8"
            >
              <p className="font-display text-[clamp(2.6rem,5vw,4rem)] leading-none tracking-wide text-bone/35">
                {s.label}
              </p>
              <p className="mt-3 max-w-md text-base leading-relaxed text-mist">
                {s.text}
              </p>
              {i === 0 ? <TooLongArt /> : <MissingArt />}
            </motion.div>
          ))}
        </div>
        <motion.div
          className="relative mt-3 overflow-hidden rounded-2xl p-6 ring-1 ring-crimson-2/30 sm:p-8"
          initial={{ opacity: 0, y: reduced ? 0 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-8% 0px" }}
          transition={{ duration: 0.8, delay: reduced ? 0 : 0.2, ease: EASE }}
        >
          <PosterBackdrop palette={crimson} className="opacity-90" />
          <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-10">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-white/75">
                What you need
              </p>
              <p className="mt-3 font-display text-[clamp(2.4rem,4.4vw,3.6rem)] leading-[0.92] tracking-wide text-paper">
                One evening. One page.
              </p>
              <p className="mt-3 text-base leading-relaxed text-haze">
                {bcProblem.need}
              </p>
            </div>
            <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {bcProblem.shows.map((q, i) => (
                <motion.li
                  key={q}
                  className="flex items-start gap-3 rounded-xl bg-black/35 p-4 ring-1 ring-white/10"
                  initial={{ opacity: 0, x: reduced ? 0 : 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: reduced ? 0 : 0.35 + i * 0.08,
                    ease: EASE,
                  }}
                >
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-[#ff3d5a]"
                    aria-hidden
                  />
                  <span className="text-sm leading-relaxed text-paper/90">
                    {q.charAt(0).toUpperCase() + q.slice(1)}
                  </span>
                </motion.li>
              ))}
            </ol>
          </div>
        </motion.div>
        <motion.p
          {...rise(0.1)}
          className="mt-6 text-center font-serif text-xl italic text-bone"
        >
          {bcProblem.close}
        </motion.p>
      </div>
    </section>
  );
}

/* 5. Reading the page: the bakery's reading as a pull quote, then the three checks. */
export function BCChecks() {
  const { rise } = useRise();
  return (
    <section aria-label="Reading a finished canvas" className="pt-24">
      <SectionHeading
        kicker="Filling is the easy part"
        title="Three Checks to Run on Any Finished Canvas"
      />
      <div className="gutter">
        <motion.figure {...rise()} className="max-w-4xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-smoke">
            Reading the bakery canvas as a whole
          </p>
          <blockquote className="mt-3 font-serif text-[clamp(1.4rem,2.4vw,2rem)] italic leading-snug text-bone">
            {bakeryReading}
          </blockquote>
        </motion.figure>
        <ol className="mt-12 grid grid-cols-1 border-t border-veil/15 md:grid-cols-3">
          {checks.map((c, i) => (
            <motion.li
              key={c.title}
              {...rise(i * 0.1)}
              className="relative border-b border-veil/15 py-8 md:border-b-0 md:pr-8 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:pl-8"
            >
              <CheckArt i={i} />
              <h3 className="mt-5 flex items-baseline gap-3 font-display text-3xl leading-none tracking-wide text-bone">
                <span className="text-xl text-crimson-2">{i + 1}</span>
                {c.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-mist">
                {c.text}
              </p>
            </motion.li>
          ))}
        </ol>
        <motion.p {...rise(0.1)} className="mt-6 text-base text-mist">
          The course spends time on reading the canvas this way, because filling
          the boxes is the easy part.
        </motion.p>
      </div>
    </section>
  );
}

/* 6. The same block in three businesses: three posters, each ending in what the canvas revealed. */
export function BCThree() {
  const { reduced } = useRise();
  const palettes = [crimson, gold, ember];
  return (
    <section aria-label="The same block in three businesses" className="pt-24">
      <SectionHeading
        kicker="Same canvas, different answers"
        title="The Same Block, Three Different Businesses"
        aside={
          <p className="max-w-3xl text-base leading-relaxed text-mist">
            How the value proposition and channels blocks might read for three
            local businesses. All three are illustrations written for this page.
          </p>
        }
      />
      <ul className="gutter grid grid-cols-1 gap-4 lg:grid-cols-3">
        {threeBusinesses.map((x, i) => (
          <motion.li
            key={x.name}
            className="relative flex flex-col overflow-hidden rounded-2xl ring-1 ring-white/10"
            initial={{ opacity: 0, y: reduced ? 0 : 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{
              duration: 0.8,
              delay: reduced ? 0 : i * 0.12,
              ease: EASE,
            }}
          >
            <PosterBackdrop palette={palettes[i]} />
            <div className="relative flex flex-1 flex-col p-6 sm:p-7">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-haze">
                {x.place}
              </p>
              <h3 className="mt-2 font-display text-[2.4rem] leading-[0.95] tracking-wide text-paper">
                {x.name}
              </h3>
              <dl className="mt-6 space-y-4">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.2em] text-paper/60">
                    Value proposition
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-paper/90">
                    {x.value}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-[0.2em] text-paper/60">
                    Channels
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-paper/90">
                    {x.channels}
                  </dd>
                </div>
              </dl>
            </div>
            <div className="relative mt-auto bg-black/55 p-6 ring-1 ring-white/10 sm:px-7">
              <p
                className="text-xs font-bold uppercase tracking-[0.2em]"
                style={{ color: palettes[i].accent }}
              >
                What the canvas reveals
              </p>
              <p className="mt-2 text-sm leading-relaxed text-paper">
                {x.reveals}
              </p>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

function TestIcon({ i }: { i: number }) {
  const Icon = testIcons[i];
  return (
    <span className="grid size-11 shrink-0 translate-y-1 place-items-center rounded-xl bg-crimson-2/10 text-crimson-2 ring-1 ring-crimson-2/25 transition-colors group-hover:bg-crimson group-hover:text-white">
      <Icon className="size-5" aria-hidden />
    </span>
  );
}

/* 7. Cheap tests: one row per block, the test reading across. */
export function BCTests() {
  const { reduced } = useRise();
  return (
    <section aria-label="How to test a block cheaply" className="pt-24">
      <SectionHeading
        kicker="Before you spend"
        title="How to Test a Block Cheaply"
        aside={
          <p className="max-w-3xl text-base leading-relaxed text-mist">
            The canvas is a set of guesses until you check them. Each test costs
            little and can save a large mistake.
          </p>
        }
      />
      <ol className="gutter">
        {cheapTests.map((t, i) => (
          <motion.li
            key={t.block}
            className="group relative grid grid-cols-1 gap-2 border-t border-veil/15 py-6 last:border-b md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:items-baseline md:gap-10"
            initial={{ opacity: 0, x: reduced ? 0 : -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-6% 0px" }}
            transition={{
              duration: 0.6,
              delay: reduced ? 0 : i * 0.07,
              ease: EASE,
            }}
          >
            <span
              aria-hidden
              className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-crimson-2 transition-transform duration-500 group-hover:scale-x-100"
            />
            <h3 className="flex items-center gap-4 font-display text-[clamp(1.9rem,3vw,2.6rem)] leading-none tracking-wide text-bone">
              <TestIcon i={i} />
              {t.block}
            </h3>
            <p className="text-base leading-relaxed text-bone/85 md:text-lg">
              {t.test}
            </p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

/* 8. Canvas or project report: two columns facing each other, the row names between them. */
export function BCVersus() {
  const { rise } = useRise();
  return (
    <section aria-label="Canvas or project report" className="pt-24">
      <SectionHeading
        kicker="Canvas or project report"
        title="You Will Probably Need Both"
      />
      <div className="gutter">
        <motion.div
          {...rise()}
          className="overflow-hidden rounded-2xl ring-1 ring-veil/10"
        >
          <div className="grid grid-cols-2 md:grid-cols-[minmax(0,1fr)_8rem_minmax(0,1fr)]">
            <p className="bg-crimson p-5 font-display text-2xl leading-none tracking-wide text-white sm:p-6 sm:text-3xl">
              Business Model Canvas
            </p>
            <p className="hidden items-center justify-center bg-ink-3 font-display text-3xl text-smoke md:flex">
              VS
            </p>
            <p className="bg-ink-2 p-5 font-display text-2xl leading-none tracking-wide text-bone/70 sm:p-6 sm:text-3xl">
              Bank or scheme project report
            </p>
          </div>
          {versus.rows.map((r) => (
            <div
              key={r.k}
              className="grid grid-cols-2 border-t border-veil/10 md:grid-cols-[minmax(0,1fr)_8rem_minmax(0,1fr)]"
            >
              <p className="col-span-2 bg-veil/[0.03] px-5 pt-4 text-[11px] font-bold uppercase tracking-[0.2em] text-smoke md:hidden">
                {r.k}
              </p>
              <p className="bg-crimson-2/[0.06] p-5 text-base font-semibold text-bone sm:p-6">
                {r.canvas}
              </p>
              <p className="hidden items-center justify-center bg-ink-3/60 text-[11px] font-bold uppercase tracking-[0.2em] text-smoke md:flex">
                {r.k}
              </p>
              <p className="p-5 text-base text-mist sm:p-6">{r.report}</p>
            </div>
          ))}
        </motion.div>
        <motion.p
          {...rise(0.1)}
          className="mt-6 max-w-3xl text-base leading-relaxed text-mist"
        >
          {versus.note}
        </motion.p>
      </div>
    </section>
  );
}

/* 10. When people reach for the canvas, with a learner's words beside it. */
export function BCMoments() {
  const { rise } = useRise();
  return (
    <section aria-label="When people reach for the canvas" className="pt-24">
      <SectionHeading
        kicker="Where it fits"
        title="When People Reach for the Canvas"
      />
      <div className="gutter grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
        <ol className="divide-y divide-veil/15 border-y border-veil/15">
          {moments.map((m, i) => (
            <motion.li
              key={m.title}
              {...rise(i * 0.08)}
              className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 py-6"
            >
              <span className="font-display text-3xl leading-none text-crimson-2">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="block text-lg font-semibold text-bone">
                  {m.title}
                </span>
                <span className="mt-1 block text-base leading-relaxed text-mist">
                  {m.text}
                </span>
              </span>
            </motion.li>
          ))}
        </ol>
        <motion.figure
          {...rise(0.15)}
          className="relative self-start overflow-hidden rounded-2xl p-7 ring-1 ring-white/10 sm:p-8"
        >
          <PosterBackdrop palette={crimson} />
          <div className="relative">
            <span
              aria-hidden
              className="block font-serif text-7xl leading-[0.5] text-[#ff3d5a]"
            >
              &ldquo;
            </span>
            <blockquote className="mt-5 font-serif text-xl italic leading-snug text-paper">
              {bcQuote.quote}
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <Image
                src={bcQuote.avatar}
                alt={photoAlt(bcQuote.avatar)}
                width={48}
                height={48}
                className="size-12 rounded-full object-cover ring-2 ring-white/20"
              />
              <span>
                <span className="block text-base font-semibold text-paper">
                  {bcQuote.name}
                </span>
                <span className="block text-sm text-haze">
                  {bcQuote.business}
                </span>
              </span>
            </figcaption>
          </div>
        </motion.figure>
      </div>
    </section>
  );
}

/* 11. After you pay: three steps along one line. */
export function BCAfterPay() {
  const { rise } = useRise();
  return (
    <section aria-label="After you pay" className="pt-24">
      <SectionHeading
        kicker="After you pay"
        title="Three Steps to Your Canvas Sheet"
      />
      <ol className="gutter grid grid-cols-1 gap-3 md:grid-cols-3">
        {bcAfterPay.map((s, i) => (
          <motion.li
            key={s.title}
            {...rise(i * 0.12)}
            className="relative rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 sm:p-7"
          >
            <span className="font-display text-6xl leading-none text-crimson-2">
              {i + 1}
            </span>
            <p className="mt-4 text-lg font-semibold text-bone">{s.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-mist">{s.text}</p>
            {s.access && (
              <a
                href={ACCESS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-crimson-2 underline underline-offset-4"
              >
                Access your courses{" "}
                <ArrowRight className="size-4" aria-hidden />
              </a>
            )}
            {i < bcAfterPay.length - 1 && (
              <span
                aria-hidden
                className="absolute -right-3 top-1/2 z-10 hidden size-6 -translate-y-1/2 place-items-center rounded-full bg-crimson text-white md:grid"
              >
                <ArrowRight className="size-3.5" />
              </span>
            )}
          </motion.li>
        ))}
      </ol>
      <p className="gutter mt-5 text-sm text-mist">
        Want the full business, not just the plan?{" "}
        <Link
          href="/courses/business-1.0"
          className="font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 hover:text-crimson-2"
        >
          See Business 1.0
        </Link>
      </p>
    </section>
  );
}

/* The site's standard FAQ. */
export function BCFaq() {
  return (
    <section aria-label="Course questions" className="pt-24">
      <Faq
        items={bcFaqs}
        kicker="Before you enrol"
        title="Course Questions"
        intro="Answers to what people ask most before they buy Business Canvas."
      />
    </section>
  );
}
