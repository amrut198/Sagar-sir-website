"use client";

import Breadcrumb from "@/components/shared/Breadcrumb";
import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowDown, ArrowUpRight, BarChart3, Bell, CalendarDays, Check, Eye, Filter, MessageSquare, ShieldCheck, Timer, UserPlus, Users } from "lucide-react";
import { courses, gold, rose, crimson } from "@/components/home/sections/data";
import { CourseArt, PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { EASE, Magnetic, SectionHeading, Tilt, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useDesktopLayout } from "@/components/home/fx";
import { headline, lgEnrolUrl, lgHero, lgModules, lgProblem, lgWhy, sagarLinkedIn } from "./linkedin-growth";

const course = courses.find((c) => c.id === "linkedin-growth")!;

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

/* A plain profile card (not any platform's real UI): avatar, name line and a headline. */
export function ProfileCard({ text, tone = "after", className = "" }: { text: string; tone?: "before" | "after"; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-[#121016] ring-1 ring-white/12 ${className}`}>
      <div className={`h-12 ${tone === "after" ? "bg-[linear-gradient(120deg,#6e0d1d,#e5132b)]" : "bg-white/[0.06]"}`} />
      <div className="px-4 pb-4">
        <span className={`-mt-6 grid size-12 place-items-center rounded-full font-display text-xl ring-4 ring-[#121016] ${tone === "after" ? "bg-paper text-[#0b0a0d]" : "bg-white/15 text-haze"}`}>
          {tone === "after" ? "HR" : "?"}
        </span>
        <span className="mt-2 block h-2.5 w-28 rounded-full bg-white/25" />
        <p className={`mt-2 text-[13px] leading-snug ${tone === "after" ? "text-paper" : "text-haze"}`}>{text}</p>
      </div>
    </div>
  );
}

/* 1. Hero: the promise on the left; the course poster with a profile card and incoming activity on the right. */
export function LGHero() {
  const reduced = useReducedMotionPref();
  const load = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: d, ease: EASE } });
  const pings = [
    { icon: Eye, text: "A plant owner viewed your profile" },
    { icon: MessageSquare, text: "A purchase head commented on your post" },
    { icon: UserPlus, text: "An HR head accepted your request" },
  ];

  return (
    <section aria-labelledby="lg-title" className="relative isolate overflow-hidden pb-16 pt-28">
      <div className="gutter grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div className="min-w-0">
          <Breadcrumb parent={{ name: "Courses", path: "/courses" }} here="LinkedIn Playbook" />
          <motion.p {...load(0)} className="flex items-center gap-3 text-sm font-semibold text-crimson-2">
            <span className="h-px w-8 shrink-0 bg-crimson-2" /> For owners who sell to businesses
          </motion.p>
          <motion.h1 {...load(0.08)} id="lg-title" className="mt-5 font-display text-[clamp(2.9rem,6.4vw,6rem)] leading-[0.88] tracking-wide text-bone">
            {lgHero.title} <span className="font-serif text-[0.6em] normal-case italic leading-[1] tracking-normal text-crimson-2">{lgHero.accent}</span>
          </motion.h1>
          <motion.p {...load(0.16)} className="mt-4 max-w-2xl text-base leading-relaxed text-bone/80 sm:text-lg">
            {lgHero.sub}
          </motion.p>
          <motion.div {...load(0.24)} className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Magnetic>
              <a
                href={lgEnrolUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sb-slide-btn shine-sweep group inline-flex min-h-12 items-center gap-2 overflow-hidden rounded-full px-7 text-sm font-bold tracking-[0.12em] text-white lg:shadow-[0_0_40px_rgba(229,19,43,0.4)]"
              >
                ▶ JOIN FOR {course.price}
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </Magnetic>
            <a href="#modules" className="inline-flex items-center gap-1.5 text-sm font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 hover:text-crimson-2">
              See the 3 modules <ArrowDown className="size-4" aria-hidden />
            </a>
          </motion.div>
          <motion.dl {...load(0.32)} className="mt-8 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-xl bg-veil/10">
            {[
              ["3", "Modules"],
              [course.price, `One-time, was ${course.mrp}`],
              ["7", "Day money-back"],
            ].map(([n, l]) => (
              <div key={l} className="flex flex-col-reverse bg-ink-2 p-4 sm:p-5">
                <dt className="mt-2 text-[10px] font-bold uppercase leading-snug tracking-[0.2em] text-smoke">{l}</dt>
                <dd className="font-display text-3xl leading-none tracking-wide text-bone sm:text-4xl">{n}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <div aria-hidden className="absolute -inset-12 -z-10 hidden rounded-full bg-[radial-gradient(closest-side,rgba(229,19,43,0.24),transparent)] lg:block light:opacity-40" />
          <motion.div initial={{ opacity: 0, scale: reduced ? 1 : 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.15, ease: EASE }}>
            <Tilt max={4} className="rounded-2xl">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/15">
                <CourseArt course={course} sizes="(max-width: 1024px) 90vw, 32vw" />
                <div className="absolute left-5 top-5 flex items-center gap-2">
                  <span className="font-display text-xl leading-none text-[#ff3d5a]">S</span>
                  <span className="text-[10px] font-bold tracking-[0.34em] text-paper/80">ORIGINAL</span>
                </div>
                <span className="absolute right-5 top-5 flex items-center gap-1.5 rounded-full border border-white/25 bg-black/40 px-3 py-1 text-[11px] font-semibold text-paper backdrop-blur">
                  <ShieldCheck className="size-3.5" aria-hidden /> 7-day money-back
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <motion.div initial={{ opacity: 0, y: reduced ? 0 : 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7, ease: EASE }}>
                    <ProfileCard text={headline.after} />
                  </motion.div>
                </div>
              </div>
            </Tilt>
          </motion.div>
          <ul aria-hidden className="pointer-events-none absolute -right-2 top-16 hidden w-60 space-y-2 lg:-right-4 lg:block xl:-right-16 xl:w-64">
            {pings.map((p, i) => (
              <motion.li
                key={p.text}
                className="flex items-center gap-2.5 rounded-xl bg-[#121016]/95 px-3 py-2.5 text-xs text-paper ring-1 ring-white/12 shadow-[0_16px_32px_-16px_rgba(0,0,0,0.8)]"
                initial={{ opacity: 0, x: reduced ? 0 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: reduced ? 0 : 1.2 + i * 0.5, ease: EASE }}
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-crimson text-white">
                  <p.icon className="size-3.5" />
                </span>
                {p.text}
              </motion.li>
            ))}
          </ul>
          <p className="mt-3 text-center text-xs text-smoke">Illustration: the kind of activity a clear profile and steady posting bring</p>
        </div>
      </div>
    </section>
  );
}

/* 2. Why Sagar: portrait, the roles as a profile-style experience list, and the countries Comsense serves. */
export function LGWhy() {
  const { reduced, rise } = useRise();
  return (
    <section aria-label="Why a business coach teaches LinkedIn">
      <SectionHeading kicker={lgWhy.kicker} title={lgWhy.title} />
      <div className="gutter grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-stretch lg:gap-10">
        <motion.figure
          className="relative min-h-[24rem] overflow-hidden rounded-2xl ring-1 ring-white/10"
          initial={{ clipPath: reduced ? "inset(0% 0% 0% 0% round 16px)" : "inset(100% 0% 0% 0% round 16px)" }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0% round 16px)" }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.1, ease: EASE }}
        >
          <Image src="/images/sagar-about.webp" alt="Sagar Babar smiling with his arms folded, in a light blue blazer" fill sizes="(max-width: 1024px) 100vw, 40vw" quality={90} className="object-cover object-top" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
          <figcaption className="absolute inset-x-0 bottom-0 p-6">
            <p className="font-display text-3xl leading-none tracking-wide text-paper">Sagar Babar</p>
            <a
              href={sagarLinkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-paper px-4 text-sm font-semibold text-[#0b0a0d] transition hover:bg-white"
            >
              See how he uses his profile <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </figcaption>
        </motion.figure>

        <div className="flex flex-col rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 sm:p-8">
          <motion.p {...rise()} className="font-serif text-[clamp(1.3rem,2.2vw,1.8rem)] italic leading-snug text-bone">
            {lgWhy.intro}
          </motion.p>
          <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.26em] text-smoke">Experience</p>
          <ol className="mt-4 space-y-0">
            {lgWhy.roles.map((r, i) => (
              <motion.li key={r.org} {...rise(0.1 + i * 0.1, 14)} className="relative flex gap-4 pb-5 last:pb-0">
                {i < lgWhy.roles.length - 1 && <span aria-hidden className="absolute bottom-0 left-[1.2rem] top-11 w-px bg-veil/15" />}
                <span className={`grid size-10 shrink-0 place-items-center rounded-lg font-display text-lg ${i === 0 ? "bg-crimson text-white" : "bg-veil/10 text-crimson-2"}`}>{r.org.charAt(0)}</span>
                <span className="pt-0.5">
                  <span className="block text-base font-semibold text-bone">{r.role}</span>
                  <span className="block text-sm text-mist">{r.org}</span>
                </span>
              </motion.li>
            ))}
          </ol>
          <div className="mt-auto pt-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-smoke">Comsense clients across</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {lgWhy.countries.map((c, i) => (
                <motion.li
                  key={c}
                  className="rounded-full border border-veil/20 px-3 py-1.5 text-sm text-bone"
                  initial={{ opacity: 0, scale: reduced ? 1 : 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: reduced ? 0 : 0.4 + i * 0.08, ease: EASE }}
                >
                  {c}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 3. The problem: three reasons, each with a small picture of what it looks like. */
function ReasonArt({ i }: { i: number }) {
  const reduced = useReducedMotionPref();
  const v = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 8 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.4, delay: reduced ? 0 : d, ease: EASE } });
  if (i === 0)
    return (
      <div aria-hidden className="relative">
        <ProfileCard tone="before" text={headline.before} />
        <motion.span {...v(0.5)} className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-bold text-paper">
          <Timer className="size-3" /> 5 sec: still unclear
        </motion.span>
      </div>
    );
  if (i === 1)
    return (
      <div aria-hidden className="rounded-2xl bg-[#121016] p-4 ring-1 ring-white/12">
        <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-haze">
          <CalendarDays className="size-3.5" /> Posts this quarter
        </p>
        <div className="mt-3 grid grid-cols-13 gap-1">
          {Array.from({ length: 39 }, (_, k) => (
            <motion.span key={k} {...v(k * 0.01)} className={`aspect-square rounded-[3px] ${[4, 31].includes(k) ? "bg-crimson" : "bg-white/[0.07]"}`} />
          ))}
        </div>
        <p className="mt-3 text-[11px] text-haze">2 posts in 13 weeks</p>
      </div>
    );
  return (
    <div aria-hidden className="space-y-2 rounded-2xl bg-[#121016] p-4 ring-1 ring-white/12">
      {["Nice post!", "Interesting, we face this too", "Can you share more?"].map((c, k) => (
        <motion.div key={c} {...v(0.15 * k)} className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.05] px-3 py-2">
          <span className="text-xs text-paper/85">{c}</span>
          <span className="shrink-0 text-[10px] font-semibold text-[#ff6b80]">No reply</span>
        </motion.div>
      ))}
    </div>
  );
}

export function LGProblem() {
  const { rise } = useRise();
  return (
    <section aria-label="The problem" className="pt-24">
      <SectionHeading kicker="The problem" title={lgProblem.title} aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{lgProblem.intro}</p>} />
      <ol className="gutter grid grid-cols-1 gap-4 md:grid-cols-3">
        {lgProblem.reasons.map((r, i) => (
          <motion.li key={r.title} {...rise(i * 0.12, 40)} className="flex flex-col rounded-2xl bg-ink-2 p-5 ring-1 ring-veil/10 sm:p-6">
            <ReasonArt i={i} />
            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.24em] text-crimson-2">Reason {i + 1}</p>
            <h3 className="mt-2 font-display text-[1.9rem] leading-[0.95] tracking-wide text-bone">{r.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-mist">{r.text}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

/* 4. The three modules as stacking cards, as on the courses page. Each card has a picture of what the module builds. */
function ModuleArt({ n }: { n: number }) {
  const reduced = useReducedMotionPref();
  const v = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 10 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.45, delay: reduced ? 0 : d, ease: EASE } });
  if (n === 1)
    return (
      <div className="w-full max-w-xs space-y-3">
        <motion.div {...v(0.2)}>
          <ProfileCard text={headline.after} />
        </motion.div>
        <motion.div {...v(0.45)} className="flex flex-wrap gap-1.5">
          {["Role", "Industry", "Company size", "City"].map((t) => (
            <span key={t} className="rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-semibold text-paper ring-1 ring-white/15">
              {t}
            </span>
          ))}
        </motion.div>
      </div>
    );
  if (n === 2)
    return (
      <div className="w-full max-w-xs rounded-2xl bg-black/50 p-4 ring-1 ring-white/15">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-haze">Your posting rhythm</p>
        <div className="mt-3 grid grid-cols-7 gap-1.5">
          {Array.from({ length: 28 }, (_, k) => {
            const on = k % 7 === 1 || k % 7 === 4;
            return <motion.span key={k} {...v(0.1 + k * 0.015)} className={`aspect-square rounded-[4px] ${on ? "bg-crimson" : "bg-white/[0.08]"}`} />;
          })}
        </div>
        <p className="mt-3 flex items-center gap-1.5 text-[11px] text-paper/80">
          <Bell className="size-3.5 text-[#ff6b80]" /> Tuesday and Friday, every week
        </p>
      </div>
    );
  return (
    <div className="w-full max-w-xs space-y-3">
      <motion.div {...v(0.15)} className="rounded-2xl bg-black/50 p-4 ring-1 ring-white/15">
        <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-haze">
          <Filter className="size-3.5" /> Search filters
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {["Purchase head", "Pharma", "Pune", "50 to 300 staff"].map((t) => (
            <span key={t} className="rounded-full bg-crimson/80 px-2.5 py-1 text-[11px] font-semibold text-white">
              {t}
            </span>
          ))}
        </div>
      </motion.div>
      <motion.div {...v(0.4)} className="rounded-2xl bg-black/50 p-4 ring-1 ring-white/15">
        <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-haze">
          <BarChart3 className="size-3.5" /> What is working
        </p>
        <div className="mt-3 flex h-16 items-end gap-2">
          {[30, 45, 25, 70, 55, 90].map((h, k) => (
            <motion.span
              key={k}
              className={`flex-1 origin-bottom rounded-t ${k === 5 ? "bg-crimson" : "bg-white/20"}`}
              style={{ height: `${h}%` }}
              initial={{ scaleY: reduced ? 1 : 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: reduced ? 0 : 0.5 + k * 0.08, ease: EASE }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

const modulePalettes = [rose, crimson, gold];

function ModuleCard({ m, i, n, progress, stack }: { m: (typeof lgModules)[number]; i: number; n: number; progress: MotionValue<number>; stack: boolean }) {
  const reduced = useReducedMotionPref();
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.04]);
  const dim = useTransform(progress, [(i + 0.4) / n, (i + 1) / n], [0, i === n - 1 ? 0 : 0.5]);
  const item = { hidden: { opacity: 0, y: reduced ? 0 : 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } };

  return (
    <li className="lg:sticky" style={{ top: `calc(6.5rem + ${i * 1.4}rem)` }}>
      <motion.article
        aria-labelledby={`lg-module-${m.n}`}
        style={stack ? { scale, transformOrigin: "50% 0%" } : undefined}
        className="relative grid overflow-hidden rounded-2xl bg-[#0b0a0d] ring-1 ring-white/10 lg:h-[min(32rem,calc(100svh-9rem))] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:shadow-[0_-24px_50px_-20px_rgba(0,0,0,0.7)]"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={{ show: { transition: { staggerChildren: reduced ? 0 : 0.08 } } }}
      >
        <div className="relative order-first grid min-h-64 place-items-center overflow-hidden p-6 lg:order-last">
          <PosterBackdrop palette={modulePalettes[i]} />
          <div className="relative flex w-full justify-center">
            <ModuleArt n={m.n} />
          </div>
        </div>
        <div className="flex flex-col p-5 sm:p-7 lg:p-10">
          <motion.p variants={item} className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em] text-[#ff3d5a]">
            <span className="font-display text-3xl leading-none tracking-normal">{String(m.n).padStart(2, "0")}</span>
            <span className="text-haze">Module {m.n} of 3</span>
          </motion.p>
          <motion.h3 variants={item} id={`lg-module-${m.n}`} className="mt-4 font-display text-[clamp(2.3rem,4vw,3.6rem)] leading-[0.9] tracking-wide text-paper">
            {m.title}
          </motion.h3>
          <ul className="mt-6 space-y-4">
            {m.items.map((it) => (
              <motion.li key={it.b} variants={item} className="flex gap-3 border-t border-white/10 pt-4">
                <Check className="mt-1 size-4 shrink-0 text-[#ff3d5a]" aria-hidden />
                <span className="text-base leading-relaxed text-paper/80">
                  <span className="font-semibold text-paper">{it.b}:</span> {it.t}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
        {stack && <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 z-10 bg-black" />}
      </motion.article>
    </li>
  );
}

export function LGModules() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start start", "end end"] });
  const desktop = useDesktopLayout();
  const reduced = useReducedMotionPref();
  return (
    <section id="modules" aria-label="The three modules" className="scroll-mt-20 pt-24">
      <SectionHeading kicker="What you will learn" title="Three Modules, From Profile to Pipeline" />
      <ol ref={listRef} className="gutter flex flex-col gap-5 lg:gap-[12vh]">
        {lgModules.map((m, i) => (
          <ModuleCard key={m.n} m={m} i={i} n={lgModules.length} progress={scrollYProgress} stack={desktop && !reduced} />
        ))}
      </ol>
      <p className="gutter mt-6 flex items-center gap-2 text-sm text-mist">
        <Users className="size-4 text-crimson-2" aria-hidden /> Modules 1 and 2 work on a free account.
      </p>
    </section>
  );
}
