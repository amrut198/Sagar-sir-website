"use client";

import Breadcrumb from "@/components/shared/Breadcrumb";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "@/components/shared/SiteLink";
import { animate, motion, useInView } from "motion/react";
import { ArrowDown, ArrowRight, BadgeCheck, Check, Circle, LayoutGrid, Pause, PenLine, Play, Timer } from "lucide-react";
import { courses } from "@/components/home/sections/data";
import { EASE, Magnetic, SectionHeading, Tilt, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { PlayerProvider, Screen, usePlayVideo } from "@/components/videos/Player";
import { fifteen } from "@/components/videos/data";
import { ACCESS_URL, business1 as page, modules } from "./business-1";

const byId = (id: string) => courses.find((c) => c.id === id)!;
const course = byId("business-1");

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

function Count({ to, prefix = "", suffix = "", delay = 0.4 }: { to: number; prefix?: string; suffix?: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotionPref();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const fmt = (v: number) => prefix + Math.round(v).toLocaleString("en-IN") + suffix;
    el.textContent = fmt(0);
    const c = animate(0, to, { duration: 1.8, delay, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => (el.textContent = fmt(v)) });
    return () => {
      c.stop();
      el.textContent = fmt(to);
    };
  }, [reduced, to, prefix, suffix, delay]);
  return (
    <span ref={ref} className="tabular-nums">
      {prefix + to.toLocaleString("en-IN") + suffix}
    </span>
  );
}

/* A product-style window used for the interface mock-ups. */
function Window({ url, badge = "Preview", children, className = "" }: { url: string; badge?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-veil/15 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.55)] ${className}`}>
      <div className="flex items-center gap-3 border-b border-veil/10 px-4 py-3">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-crimson-2/70" />
          <span className="size-2.5 rounded-full bg-[#d9b46a]/70" />
          <span className="size-2.5 rounded-full bg-veil/25" />
        </span>
        <span className="mx-auto truncate rounded-md bg-veil/[0.06] px-3 py-1 text-[11px] text-smoke">{url}</span>
        <span className="rounded-full bg-crimson-2/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-crimson-2">{badge}</span>
      </div>
      {children}
    </div>
  );
}

/* 1. Hero: headline, enrol and inline stats on the left; a course dashboard preview on the right. */
const preview = [
  { n: 1, t: "Idea", state: "done" },
  { n: 2, t: "Passion", state: "done" },
  { n: 3, t: "Market Research", state: "now" },
  { n: 4, t: "Niche", state: "next" },
  { n: 5, t: "Vision", state: "next" },
] as const;

export function B1Hero() {
  const reduced = useReducedMotionPref();
  const { lang } = useLanguage();
  const h = page.hero;
  const load = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: d, ease: EASE } });

  return (
    <section aria-labelledby="b1-title" className="relative isolate overflow-hidden pb-16 pt-28 lg:pt-36">
      <div aria-hidden className="absolute -right-40 top-10 -z-10 hidden size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgba(229,19,43,0.2),transparent)] lg:block light:opacity-50" />
      <div className="gutter grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
        <div>
          <Breadcrumb parent={{ name: "Courses", path: "/courses" }} here="Business 1.0" />
          <motion.span {...load(0)} className="inline-flex items-center gap-2 rounded-full border border-crimson-2/30 bg-crimson-2/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-crimson-2">
            <span className="size-1.5 rounded-full bg-crimson-2" /> Business course in Marathi
          </motion.span>
          <motion.h1 {...load(0.08)} id="b1-title" className="mt-5 font-display text-[clamp(2.9rem,6.6vw,6.2rem)] leading-[0.88] tracking-wide text-bone">
            {h.title} <span className="font-serif text-[0.8em] normal-case italic tracking-normal text-crimson-2">{h.accent}</span>
          </motion.h1>
          <motion.p {...load(0.14)} lang={lang} className="mt-5 text-sm font-semibold text-mist">
            {lang === "mr" ? h.kickerMr : h.kickerEn}
          </motion.p>
          <motion.p {...load(0.2)} className="mt-3 max-w-2xl text-base leading-relaxed text-bone/80 sm:text-lg">
            {h.sub}
          </motion.p>
          <motion.div {...load(0.28)} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Magnetic>
              <a
                href={page.enrolUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sb-slide-btn shine-sweep group inline-flex min-h-12 items-center gap-2 overflow-hidden rounded-full px-7 text-sm font-bold tracking-[0.12em] text-white lg:shadow-[0_0_40px_rgba(229,19,43,0.4)]"
              >
                ▶ {h.enrolLabel}
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </Magnetic>
            <a href="#modules" className="inline-flex items-center gap-1.5 text-sm font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 hover:text-crimson-2">
              See all 15 modules <ArrowDown className="size-4" aria-hidden />
            </a>
          </motion.div>
          <motion.dl {...load(0.36)} className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            {[
              { n: <Count to={1698} delay={0.8} />, l: "Enrolled" },
              { n: <span>★ 5.0</span>, l: "3 ratings" },
              { n: course.price, l: `${course.mrp} list price` },
            ].map((s) => (
              <div key={s.l} className="flex flex-col-reverse">
                <dt className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-smoke">
                  {s.l.includes("list") ? (
                    <>
                      <s>{course.mrp}</s> list price
                    </>
                  ) : (
                    s.l
                  )}
                </dt>
                <dd className="font-display text-4xl leading-none tracking-wide text-bone">{s.n}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div initial={{ opacity: 0, y: reduced ? 0 : 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.25, ease: EASE }}>
          <Tilt max={4} className="rounded-2xl">
            <Window url="course.sagarbabar.com / business-1.0">
              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-bone">Business 1.0</p>
                    <p className="text-xs text-mist">Week 1 · Idea to Vision</p>
                  </div>
                  <span className="flex items-center gap-1.5 rounded-full bg-crimson-2/10 px-2.5 py-1 text-[11px] font-semibold text-crimson-2">
                    <span className="size-1.5 animate-pulse rounded-full bg-crimson-2" /> Watching
                  </span>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {[
                    ["Modules", "15"],
                    ["Lessons", "~31"],
                    ["Video", "~3 hrs"],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-xl bg-veil/[0.04] p-3 ring-1 ring-veil/10">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-smoke">{k}</p>
                      <p className="mt-1 font-display text-2xl leading-none text-bone">{v}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 rounded-xl bg-[#0b0a0d] p-4 ring-1 ring-white/10">
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-full bg-crimson text-white">
                      <Pause className="size-4" aria-hidden />
                    </span>
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-paper">Module 03 · Market Research</p>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                        <motion.div className="h-full origin-left rounded-full bg-crimson" initial={{ scaleX: 0 }} animate={{ scaleX: 0.62 }} transition={{ duration: reduced ? 0 : 1.6, delay: 0.9, ease: EASE }} />
                      </div>
                    </div>
                  </div>
                </div>
                <ul className="mt-4 space-y-1.5">
                  {preview.map((m, i) => (
                    <motion.li
                      key={m.n}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${m.state === "now" ? "bg-crimson-2/10 text-bone" : "text-mist"}`}
                      initial={{ opacity: 0, x: reduced ? 0 : 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: reduced ? 0 : 0.6 + i * 0.08, ease: EASE }}
                    >
                      {m.state === "done" ? (
                        <Check className="size-4 text-crimson-2" aria-hidden />
                      ) : m.state === "now" ? (
                        <Play className="size-4 fill-current text-crimson-2" aria-hidden />
                      ) : (
                        <Circle className="size-4 text-smoke" aria-hidden />
                      )}
                      <span className="w-6 text-xs text-smoke">{String(m.n).padStart(2, "0")}</span>
                      <span className="flex-1">{m.t}</span>
                      {m.state === "done" && <span className="text-[10px] font-semibold uppercase tracking-wider text-smoke">Worksheet done</span>}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </Window>
          </Tilt>
        </motion.div>
      </div>
    </section>
  );
}

/* 2. A sticky pill menu that follows you down the page and marks the section on screen. */
const navItems = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "modules", label: "Modules" },
  { id: "cash-flow", label: "Example" },
  { id: "pricing", label: "Pricing" },
  { id: "learners", label: "Reviews" },
  { id: "questions", label: "FAQ" },
];

export function B1SectionNav() {
  const [active, setActive] = useState("overview");
  useEffect(() => {
    const els = navItems.map((n) => document.getElementById(n.id)).filter((e): e is HTMLElement => Boolean(e));
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label="On this page" className="sticky top-[4.75rem] z-40 flex justify-center px-4 lg:top-[5.5rem]">
      <ul className="rail flex max-w-full gap-1 overflow-x-auto rounded-full bg-ink-2/85 p-1.5 ring-1 ring-veil/15 backdrop-blur-xl">
        {navItems.map((n) => (
          <li key={n.id}>
            <a
              href={`#${n.id}`}
              aria-current={active === n.id ? "true" : undefined}
              className={`relative block whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${active === n.id ? "text-white" : "text-mist hover:text-bone"}`}
            >
              {active === n.id && <motion.span layoutId="b1-nav-pill" className="absolute inset-0 -z-10 rounded-full bg-crimson" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              {n.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* 3. Quick answer: the short version of the page, with four facts. */
export function B1QuickAnswer() {
  const { rise } = useRise();
  const facts = [
    ["Price", `${course.price} one-time`],
    ["Modules", "15, idea to mentorship"],
    ["Video", "About 31 lessons, ~3 hrs"],
    ["Access", "Lifetime"],
  ];
  return (
    <section aria-label="Quick answer" className="pt-16">
      <div className="gutter">
        <motion.div {...rise()} className="rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 sm:p-9">
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.26em] text-crimson-2">
            <span className="size-1.5 rounded-full bg-crimson-2" /> Quick answer
          </p>
          <h2 className="mt-3 text-2xl font-semibold leading-snug text-bone sm:text-3xl">What is Business 1.0, and what does it cost?</h2>
          <p className="mt-3 max-w-4xl text-base leading-relaxed text-mist">
            Business 1.0 is Sagar Babar&apos;s step-by-step course on how to start a business, taught in simple Marathi. It takes you from an idea to a business that pays its own bills,
            with worksheets about your own business, a canvas template and an Excel cash-flow sheet. It costs {course.price} once, with lifetime access.
          </p>
          <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(([k, v]) => (
              <div key={k} className="rounded-xl bg-veil/[0.03] p-4 ring-1 ring-veil/10">
                <dt className="text-[10px] font-bold uppercase tracking-[0.22em] text-smoke">{k}</dt>
                <dd className="mt-1 text-base font-semibold text-bone">{v}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}

/* 4. How the course is built: alternating feature rows, each with an interface preview. */
const lessons = ["Cash flow", "Standing out", "Marketing"].map((word) => fifteen.find((f) => f.word === word)!.video);

function LessonVideos() {
  const [now, setNow] = useState(lessons[0]);
  const play = usePlayVideo("b1-lesson");
  return (
    <Window url="youtube.com/@Sagarbabar_" badge="Free">
      <div className="p-4 sm:p-5">
        <Screen slot="b1-lesson" video={now} sizes="(max-width: 1024px) 100vw, 50vw" className="!rounded-xl" />
        <ul className="mt-4 space-y-2">
          {lessons.map((l) => (
            <li key={l.id}>
              <button
                type="button"
                aria-pressed={l.id === now.id}
                onClick={() => {
                  setNow(l);
                  play(l.id);
                }}
                className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-lg px-3.5 py-2 text-left text-base transition ${l.id === now.id ? "bg-crimson-2/10 font-semibold text-bone ring-1 ring-crimson-2/40" : "bg-veil/[0.04] text-bone/85 hover:bg-veil/[0.09]"}`}
              >
                <span className="flex items-center gap-2.5">
                  <Play className="size-3.5 shrink-0 fill-current text-crimson-2" aria-hidden /> {l.title}
                </span>
                <span className="text-sm tabular-nums text-mist">{l.len}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-mist">Free videos from Sagar&rsquo;s YouTube channel, so you can see how he teaches. The course lessons are separate and open after you join.</p>
      </div>
    </Window>
  );
}

function WorksheetPreview() {
  return (
    <Window url="Worksheet · Module 03">
      <div className="space-y-3 p-5">
        {[
          ["Main customer", "Office staff near the station, 25 to 40 years"],
          ["What they pay today", "₹80 to ₹120 a meal at the canteen"],
          ["What annoys them", "Same food, late delivery"],
        ].map(([k, v], i) => (
          <div key={k}>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">{k}</p>
            <p className="mt-1 rounded-lg border border-dashed border-veil/25 px-3 py-2 text-sm text-bone/85">
              {v}
              {i === 2 && <span className="ml-0.5 inline-block h-4 w-px animate-pulse bg-crimson-2 align-middle" aria-hidden />}
            </p>
          </div>
        ))}
        <p className="pt-1 text-xs text-smoke">Example answers. Worksheets come in Marathi and English.</p>
      </div>
    </Window>
  );
}

function CanvasPreview() {
  const boxes = ["Customer", "Offer", "Channels", "Revenue", "Resources", "Costs"];
  return (
    <Window url="Business canvas template">
      <div className="grid grid-cols-3 gap-2 p-5">
        {boxes.map((b, i) => (
          <div key={b} className={`flex min-h-20 flex-col justify-between rounded-lg p-3 ring-1 ${i === 0 ? "bg-crimson-2/10 ring-crimson-2/40" : "bg-veil/[0.03] ring-veil/10"}`}>
            <span className={`text-[10px] font-bold uppercase tracking-[0.16em] ${i === 0 ? "text-crimson-2" : "text-smoke"}`}>{b}</span>
            <span className="mt-2 h-1.5 w-3/4 rounded-full bg-veil/10" />
          </div>
        ))}
      </div>
    </Window>
  );
}

const features = [
  {
    icon: Timer,
    kicker: "Short lessons",
    title: "Watch between customers, not on a free afternoon",
    text: "Business 1.0 is about 31 lessons in around three hours. Fit one in while the shop is quiet, or after you pull the shutter down.",
    facts: [
      ["About 31 lessons", "in short parts you can watch on a phone"],
      ["Simple Marathi", "every term explained with an everyday example"],
    ],
    preview: (
      <PlayerProvider>
        <LessonVideos />
      </PlayerProvider>
    ),
  },
  {
    icon: PenLine,
    kicker: "Worksheets",
    title: "Every lesson ends with something about your business",
    text: "After each stage you stop watching and start writing: your customer, your costs, your week. Every lesson lands on your own business.",
    facts: [
      ["Marathi and English", "worksheets for each stage"],
      ["Printed book ₹99", "the 76-page worksheet book for buyers"],
    ],
    preview: <WorksheetPreview />,
  },
  {
    icon: LayoutGrid,
    kicker: "Templates you keep",
    title: "Your whole business on one page, and your cash every week",
    text: "A canvas template to see the plan, and an Excel sheet to see the money. Both are yours to use after the last lesson.",
    facts: [
      ["Canvas template", "who buys, what you sell, how it reaches them and what it costs"],
      ["Excel cash-flow sheet", "update it weekly with your own numbers"],
    ],
    preview: <CanvasPreview />,
  },
];

export function B1Built() {
  const { reduced, rise } = useRise();
  return (
    <section aria-label="How the course is built" className="pt-24">
      <SectionHeading kicker="How the course is built" title="Made for a Running Business" />
      <div className="gutter space-y-20 lg:space-y-28">
        {features.map((f, i) => {
          const Icon = f.icon;
          return (
            <div key={f.kicker} className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <motion.div {...rise()} className={i % 2 ? "lg:order-last" : ""}>
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.26em] text-crimson-2">
                  <Icon className="size-4" aria-hidden /> {f.kicker}
                </p>
                <h3 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[0.92] tracking-wide text-bone">{f.title}</h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-mist">{f.text}</p>
                <ul className="mt-6 divide-y divide-veil/10 border-y border-veil/10">
                  {f.facts.map(([k, v]) => (
                    <li key={k} className="py-3 text-base">
                      <span className="font-semibold text-bone">{k}</span> <span className="text-mist">{v}</span>
                    </li>
                  ))}
                </ul>
                <a href="#pricing" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-crimson-2 hover:underline">
                  See the price <ArrowRight className="size-4" aria-hidden />
                </a>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: reduced ? 0 : i % 2 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.9, ease: EASE }}
              >
                {f.preview}
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* 5. All 15 modules as a comparison-style table (stacked cards on mobile). */
export function B1ModuleTable() {
  const { rise } = useRise();
  return (
    <section id="modules" aria-label="The 15 modules" className="scroll-mt-40 pt-24">
      <SectionHeading
        kicker="15 modules"
        title="In the Order a Real Business Grows"
        aside={<p className="max-w-3xl text-base leading-relaxed text-mist">For each module: what it covers, the exercise you do on the worksheet, and the mistake it is meant to prevent.</p>}
      />
      <div className="gutter">
        <motion.div {...rise()} className="hidden overflow-hidden rounded-2xl ring-1 ring-veil/10 md:block">
          <table className="w-full text-left text-sm">
            <thead className="bg-ink-2 text-[11px] uppercase tracking-[0.18em] text-smoke">
              <tr>
                <th scope="col" className="px-5 py-4 font-bold">Module</th>
                <th scope="col" className="px-5 py-4 font-bold">What it covers</th>
                <th scope="col" className="px-5 py-4 font-bold">You do</th>
                <th scope="col" className="px-5 py-4 font-bold">Prevents</th>
              </tr>
            </thead>
            <tbody>
              {modules.map((m, i) => (
                <tr key={m.title} className={`border-t border-veil/10 align-top transition-colors hover:bg-veil/[0.03] ${i % 5 === 0 ? "border-t-veil/25" : ""}`}>
                  <th scope="row" className="w-52 px-5 py-4">
                    <span className="flex items-baseline gap-3">
                      <span className="font-display text-2xl leading-none text-crimson-2">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-base font-semibold text-bone">{m.title}</span>
                    </span>
                    {i % 5 === 0 && <span className="mt-1 block pl-9 text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">Week {i / 5 + 1}</span>}
                  </th>
                  <td className="px-5 py-4 leading-relaxed text-bone/85">{m.covers}</td>
                  <td className="px-5 py-4 leading-relaxed text-mist">{m.does}</td>
                  <td className="px-5 py-4 font-semibold leading-relaxed text-crimson-2">{m.prevents}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
        <ol className="space-y-3 md:hidden">
          {modules.map((m, i) => (
            <li key={m.title} className="rounded-2xl bg-ink-2 p-5 ring-1 ring-veil/10">
              <p className="flex items-baseline gap-3">
                <span className="font-display text-2xl leading-none text-crimson-2">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg font-semibold text-bone">{m.title}</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-bone/85">{m.covers}</p>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                <span className="font-semibold text-bone">You do:</span> {m.does}
              </p>
              <p className="mt-2 text-sm font-semibold leading-relaxed text-crimson-2">Prevents: {m.prevents}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 6. Cash flow as a dark stat band: a big circled shortfall beside the month's numbers. */
export function B1CashBand() {
  const { reduced, rise } = useRise();
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { once: true, margin: "-15% 0px" });
  const stats = [
    ["₹1,00,000", "billed to 40 customers on paper"],
    ["₹75,000", "actually collected; 10 offices pay 30 days late"],
    ["₹78,000", "due for groceries, wages and rent"],
  ];
  return (
    <section aria-label="A worked example: why the cash flow module matters" className="pt-24">
      <div className="dark-panel relative isolate overflow-hidden bg-[#0b0a0d] py-16 sm:py-20">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_15%_50%,rgba(229,19,43,0.28),transparent_65%)]" />
        <div ref={ref} className="gutter grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center">
            <div className="relative grid size-44 shrink-0 place-items-center sm:size-52">
              <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90" aria-hidden>
                <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="6" />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="#e5132b"
                  strokeWidth="6"
                  strokeLinecap="round"
                  initial={{ pathLength: reduced ? 0.96 : 0 }}
                  animate={on ? { pathLength: 0.96 } : undefined}
                  transition={{ duration: 1.6, ease: EASE }}
                />
              </svg>
              <span className="text-center">
                <span className="block font-display text-5xl leading-none text-paper">−₹3,000</span>
                <span className="mt-1 block text-[11px] font-bold uppercase tracking-[0.2em] text-haze">in the bank</span>
              </span>
            </div>
            <ul className="space-y-4">
              {stats.map(([n, t]) => (
                <li key={n} className="flex items-start gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-[#ff3d5a]" aria-hidden />
                  <span className="text-base text-paper/85">
                    <span className="font-semibold text-paper">{n}</span> {t}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <motion.div {...rise(0.1)}>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#ff3d5a]">A worked example · home tiffin service</p>
            <h2 className="mt-4 font-display text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.9] tracking-wide text-paper">
              On paper a profit. <span className="text-[#ff3d5a]">In the bank, short.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-haze">
              The cash-flow sheet shows this before it happens. The usual fixes: ask office customers for advance payment, buy groceries on a short supplier credit, or keep one month
              of costs as a buffer.
            </p>
            <p className="mt-6 text-base font-semibold text-paper">These are the choices Module 09 trains you to see early.</p>
            <p className="mt-2 text-xs text-haze">An illustration with round numbers, not a real learner&apos;s business.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* 7. Plans: Business Canvas, Business 1.0 (highlighted) and the Bundle, side by side. */
const plans = [
  { id: "business-canvas", tag: "Start smaller", features: ["One-page business model", "9-step framework", "Taught in Marathi"], href: "/courses#all-courses" },
  {
    id: "business-1",
    tag: "This course",
    features: ["15 modules, about 31 lessons", "Worksheets in Marathi and English", "Canvas and Excel cash-flow templates", "Checklists and certificate", "Email and WhatsApp support", "Lifetime access"],
    href: page.enrolUrl,
  },
  { id: "ultimate-bundle", tag: "Best value", features: ["Business Canvas + Business 1.0 + Sales & Marketing", "Taken in a set order", "Saves ₹998 on the single prices", "Printed worksheet book ₹249"], href: "/courses#all-courses" },
];

export function B1Plans() {
  const { reduced } = useRise();
  return (
    <section id="pricing" aria-label="Pricing" className="scroll-mt-40 pt-24">
      <SectionHeading kicker="Plans and pricing" title="One Payment. No Subscription." aside={<p className="max-w-3xl text-base leading-relaxed text-mist">Pay once on course.sagarbabar.com. You see the final price at checkout first.</p>} />
      <div className="gutter grid grid-cols-1 gap-4 lg:grid-cols-3 lg:items-center">
        {plans.map((p, i) => {
          const c = byId(p.id);
          const main = p.id === "business-1";
          const external = p.href.startsWith("http");
          return (
            <motion.article
              key={p.id}
              className={`relative flex flex-col rounded-2xl p-7 ${main ? "bg-ink-2 ring-2 ring-crimson lg:-my-6 lg:py-10" : "bg-ink-2/60 ring-1 ring-veil/10"}`}
              initial={{ opacity: 0, y: reduced ? 0 : 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.7, delay: reduced ? 0 : i * 0.1, ease: EASE }}
            >
              <span className={`w-fit rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] ${main ? "bg-crimson text-white" : "bg-veil/[0.06] text-mist"}`}>{p.tag}</span>
              <h3 className="mt-4 font-display text-4xl leading-none tracking-wide text-bone">{c.title}</h3>
              <p className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-6xl leading-none text-bone">{c.price}</span>
                {c.mrp && <s className="text-base text-smoke">{c.mrp}</s>}
              </p>
              <p className="mt-1 text-xs text-mist">One-time payment</p>
              <ul className="mt-6 flex-1 space-y-2.5 border-t border-veil/10 pt-5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm leading-snug text-bone/85">
                    <BadgeCheck className={`mt-px size-4 shrink-0 ${main ? "text-crimson-2" : "text-smoke"}`} aria-hidden /> {f}
                  </li>
                ))}
              </ul>
              {external ? (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sb-slide-btn mt-7 flex min-h-12 items-center justify-center gap-2 rounded-full text-sm font-bold tracking-[0.12em] text-white"
                >
                  ▶ ENROL NOW
                </a>
              ) : (
                <Link href={p.href} className="mt-7 flex min-h-12 items-center justify-center rounded-full border border-veil/25 text-sm font-bold tracking-[0.12em] text-bone transition hover:border-bone hover:bg-veil/10">
                  VIEW COURSE
                </Link>
              )}
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

/* 8. After you pay: five numbered steps on a line. */
export function B1Steps() {
  const { reduced, rise } = useRise();
  return (
    <section aria-label="After you pay" className="pt-24">
      <SectionHeading kicker="After you pay" title="Start Learning in Five Steps" />
      <div className="gutter">
        <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          <motion.span
            aria-hidden
            className="absolute left-0 right-0 top-6 hidden h-px origin-left bg-gradient-to-r from-crimson-2 via-crimson-2/40 to-veil/10 lg:block"
            initial={{ scaleX: reduced ? 1 : 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: EASE }}
          />
          {page.afterPay.map((s, i) => (
            <motion.li key={s.title} {...rise(i * 0.08)} className="relative">
              <span className="relative grid h-12 w-16 place-items-center rounded-full bg-crimson font-display text-2xl leading-none text-white ring-4 ring-ink">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-5 text-lg font-semibold text-bone">{s.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-mist">{s.text}</p>
              {s.access && (
                <a href={ACCESS_URL} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 hover:text-crimson-2">
                  Access your courses <ArrowRight className="size-4" aria-hidden />
                </a>
              )}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

