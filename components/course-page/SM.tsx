"use client";

import Breadcrumb from "@/components/shared/Breadcrumb";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight, ChevronRight, Droplet, MessageCircle, MessagesSquare, Play } from "lucide-react";
import { courses, crimson, ember } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { DragRail } from "@/components/home/sections/Rail";
import { EASE, Magnetic, SectionHeading, Tilt, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useLanguage } from "@/app/i18n";
import { socialLinks } from "@/lib/navigation";
import { ACCESS_URL } from "./business-1";
import { heroChat, smAfterPay, smEnrolUrl, smFaqs, smHero, smModules, smProblem, smQuote, smTeacher } from "./sales-marketing";

const course = courses.find((c) => c.id === "sales-marketing")!;
const youtube = socialLinks.find((s) => s.label === "YouTube")!.href;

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

/* 1. Hero: headline and enrol on the left; a phone where an enquiry is followed up, message by message. */
export function SMHero() {
  const reduced = useReducedMotionPref();
  const { lang, t } = useLanguage();
  const load = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: d, ease: EASE } });

  return (
    <section aria-labelledby="sm-title" className="relative isolate overflow-hidden pb-16 pt-24">
      <div aria-hidden className="absolute -left-40 top-20 -z-10 hidden size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgba(229,19,43,0.18),transparent)] lg:block light:opacity-50" />
      <div className="gutter grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-16">
        <div className="min-w-0">
          <Breadcrumb parent={{ name: "Courses", path: "/courses" }} here="Sales & Marketing" />
          <motion.span {...load(0)} className="inline-flex items-center gap-2 rounded-full border border-crimson-2/30 bg-crimson-2/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-crimson-2">
            <MessagesSquare className="size-3.5" aria-hidden /> {t("Sales & marketing course")}
          </motion.span>
          <motion.p {...load(0.06)} lang={lang} className="mt-5 font-serif text-xl italic text-mist">
            {lang === "mr" ? smHero.kickerMr : smHero.kickerEn}
          </motion.p>
          <motion.h1 {...load(0.12)} id="sm-title" className="mt-3 font-display text-[clamp(2.9rem,6.6vw,6.2rem)] leading-[0.88] tracking-wide text-bone">
            {t(smHero.title)} <span className="font-serif text-[0.8em] normal-case italic tracking-normal text-crimson-2">{t(smHero.accent)}</span>
          </motion.h1>
          <motion.p {...load(0.2)} className="mt-6 max-w-2xl text-base leading-relaxed text-bone/80 sm:text-lg">
            {t(smHero.sub)}
          </motion.p>
          <motion.div {...load(0.28)} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Magnetic>
              <a
                href={smEnrolUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sb-slide-btn shine-sweep group inline-flex min-h-12 items-center gap-2 overflow-hidden rounded-full px-7 text-sm font-bold tracking-[0.12em] text-white lg:shadow-[0_0_40px_rgba(229,19,43,0.4)]"
              >
                ▶ {t("ENROL FOR {price}").replace("{price}", course.price)}
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </Magnetic>
            <a href="#topics" className="inline-flex items-center gap-1.5 text-sm font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 hover:text-crimson-2">
              {t("See the 17 topics")} <ArrowDown className="size-4" aria-hidden />
            </a>
          </motion.div>
          <motion.dl {...load(0.36)} className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            {[
              ["8", "Sales topics"],
              ["9", "Marketing topics"],
              [course.price, "One-time payment"],
            ].map(([n, l]) => (
              <div key={l} className="flex flex-col-reverse">
                <dt className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-smoke">
                  {t(l)}
                  {l === "One-time payment" && course.mrp && <s className="ml-2">{course.mrp}</s>}
                </dt>
                <dd className="font-display text-4xl leading-none tracking-wide text-bone">{n}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div className="mx-auto w-full max-w-sm" initial={{ opacity: 0, y: reduced ? 0 : 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.25, ease: EASE }}>
          <Tilt max={5} className="rounded-[2.5rem]">
            <div className="relative rounded-[2.5rem] bg-[#0b0a0d] p-3 ring-1 ring-white/15 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)]">
              <div className="overflow-hidden rounded-[2rem] bg-[#121016]">
                <div className="flex items-center gap-3 border-b border-white/10 bg-[#1a171f] px-4 pb-3 pt-6">
                  <span className="grid size-9 place-items-center rounded-full bg-crimson font-display text-lg text-white">AMC</span>
                  <span className="flex-1">
                    <span className="block text-sm font-semibold text-paper">{t("Office enquiry")}</span>
                    <span className="block text-[11px] text-haze">{t("AMC plan · follow-up")}</span>
                  </span>
                  <MessageCircle className="size-4 text-haze" aria-hidden />
                </div>
                <ol className="space-y-3 px-3 py-4">
                  {heroChat.map((m, i) => (
                    <motion.li
                      key={i}
                      className={`flex flex-col ${m.from === "you" ? "items-end" : "items-start"}`}
                      initial={{ opacity: 0, y: reduced ? 0 : 14, scale: reduced ? 1 : 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.45, delay: reduced ? 0 : 0.9 + i * 0.55, ease: EASE }}
                    >
                      <span className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-haze">{t(m.from === "you" ? m.day : m.note)}</span>
                      <span
                        className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug ${
                          m.from === "you" ? "rounded-tr-sm bg-[#1f5c3a] text-paper" : "rounded-tl-sm bg-white/10 text-paper"
                        }`}
                      >
                        {t(m.text)}
                      </span>
                    </motion.li>
                  ))}
                </ol>
                <div className="mx-3 mb-4 flex items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2.5 text-xs text-haze">
                  <span className="flex gap-1" aria-hidden>
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className="size-1.5 rounded-full bg-haze"
                        animate={reduced ? undefined : { opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1.2, repeat: Infinity, delay: d * 0.2 }}
                      />
                    ))}
                  </span>
                  {t("Follow-ups on a schedule, not on mood")}
                </div>
              </div>
            </div>
          </Tilt>
          <p className="mt-3 text-center text-xs text-smoke">{t("The course's own follow-up example")}</p>
        </motion.div>
      </div>
    </section>
  );
}

/* 2. Teacher: a tall office photo beside a three-stage pipeline of how the method was built. */
export function SMTeacher() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section aria-label={t("Why learn selling from Sagar")} className="pt-20">
      <SectionHeading kicker={smTeacher.kicker} title={smTeacher.title} />
      <div className="gutter grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-stretch lg:gap-10">
        <motion.figure
          className="relative min-h-[22rem] overflow-hidden rounded-2xl ring-1 ring-white/10"
          initial={{ clipPath: reduced ? "inset(0% 0% 0% 0% round 16px)" : "inset(0% 0% 100% 0% round 16px)" }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0% round 16px)" }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.1, ease: EASE }}
        >
          <Image src="/images/sagar-office-team.webp" alt="Sagar Babar with his team at Comsense Technologies" fill sizes="(max-width: 1024px) 100vw, 33vw" quality={90} className="object-cover object-[30%_30%]" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
          <figcaption className="absolute inset-x-0 bottom-0 p-6">
            <p className="font-display text-3xl leading-none tracking-wide text-paper">{t("Sagar Babar")}</p>
            <p className="mt-1 text-sm text-haze">{t("Co-founder, President & Chief AI Officer, Comsense Technologies")}</p>
          </figcaption>
        </motion.figure>

        <ol className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-0">
          {smTeacher.stages.map((s, i) => (
            <motion.li key={s.label} {...rise(i * 0.12)} className="relative flex flex-col rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 md:rounded-none md:first:rounded-l-2xl md:last:rounded-r-2xl">
              <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-crimson-2">{t("Stage")} {i + 1}</span>
              <p className="mt-3 font-display text-3xl leading-[0.95] tracking-wide text-bone">{t(s.label)}</p>
              <p className="mt-3 text-base leading-relaxed text-mist">{t(s.text)}</p>
              {i < smTeacher.stages.length - 1 && (
                <span aria-hidden className="absolute -right-3.5 top-1/2 z-10 hidden size-7 -translate-y-1/2 place-items-center rounded-full bg-crimson text-white md:grid">
                  <ChevronRight className="size-4" />
                </span>
              )}
              {i === smTeacher.stages.length - 1 && <span className="mt-auto pt-5 text-sm font-semibold text-crimson-2">{t("You learn this version")}</span>}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 3. The problem: a pipe with five leaks, the problems sitting either side of it. */
export function SMLeaks() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section aria-label={t("The problem")} className="pt-24">
      <SectionHeading kicker="5 places customers leak away" title={smProblem.title} aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t(smProblem.intro)}</p>} />
      <div className="gutter relative">
        <motion.span
          aria-hidden
          className="absolute bottom-0 left-[calc(var(--gutter)+1.25rem)] top-0 w-1.5 origin-top rounded-full bg-gradient-to-b from-crimson-2 via-crimson-2/40 to-veil/10 lg:left-1/2 lg:-translate-x-1/2"
          initial={{ scaleY: reduced ? 1 : 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.6, ease: EASE }}
        />
        <ol className="relative space-y-8 lg:space-y-4">
          {smProblem.items.map((it, i) => {
            const right = i % 2 === 1;
            return (
              <motion.li key={it.title} {...rise(i * 0.08)} className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)] lg:gap-0">
                <span className={`relative z-10 grid size-10 place-items-center rounded-full bg-crimson text-white ring-4 ring-ink lg:col-start-2 lg:row-start-1 lg:mx-auto`}>
                  <Droplet className="size-4 fill-current" aria-hidden />
                </span>
                <div className={`rounded-2xl bg-ink-2 p-5 ring-1 ring-veil/10 sm:p-6 lg:row-start-1 ${right ? "lg:col-start-3" : "lg:col-start-1 lg:text-right"}`}>
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-crimson-2">{t("Leak")} {i + 1}</p>
                  <h3 className="mt-2 font-display text-[1.9rem] leading-[0.95] tracking-wide text-bone">{t(it.title)}</h3>
                  <p className="mt-2 text-base leading-relaxed text-mist">{t(it.text)}</p>
                </div>
              </motion.li>
            );
          })}
        </ol>
        <motion.p {...rise(0.1)} className="relative mx-auto mt-10 max-w-2xl rounded-2xl bg-[color-mix(in_oklab,var(--crimson-2)_7%,var(--ink))] px-6 py-5 text-center font-serif text-xl italic leading-snug text-bone ring-1 ring-crimson-2/25">
          {t(smProblem.close)}
        </motion.p>
      </div>
    </section>
  );
}

/* 4. Topics: one draggable rail of posters; each module opens with a cover card, then its topics. */
const modulePalette = { sales: crimson, marketing: ember } as const;

export function SMTopics() {
  const { t } = useLanguage();
  const { reduced } = useRise();
  const card = "relative flex aspect-[3/4] flex-col overflow-hidden rounded-2xl p-6 ring-1 ring-white/10";
  const slides = smModules.flatMap((m) => {
    const palette = modulePalette[m.id as keyof typeof modulePalette];
    const rest = m.count - m.topics.length;
    return [
      <div key={`${m.id}-cover`} className={`${card} justify-between bg-crimson`}>
        <span className="relative text-[11px] font-bold uppercase tracking-[0.26em] text-white/80">{t(m.label)}</span>
        <span className="relative">
          <span aria-hidden className="block font-display text-[9rem] leading-[0.8] text-white/95">
            {m.count}
          </span>
          <span className="mt-2 block font-display text-5xl leading-none tracking-wide text-white">{t(m.title)}</span>
          <span className="mt-1 block text-sm font-semibold uppercase tracking-[0.2em] text-white/80">{m.count} {t("topics")}</span>
          <span className="mt-4 block text-base leading-relaxed text-white/90">{t(m.intro)}</span>
        </span>
      </div>,
      ...m.topics.map((topic, i) => (
        <article key={`${m.id}-${topic.title}`} className={`${card} group justify-end`}>
          <PosterBackdrop palette={palette} className="transition-transform duration-700 group-hover:scale-105" />
          <span aria-hidden className="text-outline absolute right-5 top-3 select-none font-display text-[6.5rem] leading-none opacity-60" style={{ WebkitTextStrokeColor: "rgba(255,255,255,0.28)" }}>
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="absolute left-6 top-6 rounded-full bg-black/40 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-paper ring-1 ring-white/15">
            {t(m.title)}
          </span>
          <div className="relative">
            <h3 className="font-display text-[2.1rem] leading-[0.95] tracking-wide text-paper">{t(topic.title)}</h3>
            <p className="mt-3 text-sm leading-relaxed text-haze">{t(topic.text)}</p>
          </div>
        </article>
      )),
      ...(rest > 0
        ? [
            <div key={`${m.id}-more`} className={`${card} items-start justify-end bg-ink-2 ring-veil/15`}>
              <span className="font-display text-6xl leading-none text-crimson-2">+{rest}</span>
              <p className="mt-3 text-lg font-semibold text-bone">{t(`More ${m.title.toLowerCase()} ${rest === 1 ? "topic" : "topics"} inside the course`)}</p>
              <p className="mt-2 text-sm text-mist">{t("The full list opens after you enrol.")}</p>
            </div>,
          ]
        : []),
    ];
  });

  return (
    <section id="topics" aria-label={t("What you will learn")} className="scroll-mt-28 pt-24">
      <SectionHeading
        kicker="What you will learn"
        title="Two Modules, Seventeen Topics"
        aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Taught in Marathi, with examples from shops, services and small manufacturers. Drag to see every topic.")}</p>}
      />
      <motion.div initial={{ opacity: 0, x: reduced ? 0 : 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-8% 0px" }} transition={{ duration: 0.9, ease: EASE }}>
        <DragRail label={t("Course topics")} slideClassName="w-[78vw] sm:w-[46vw] md:w-[40vw] lg:w-[22rem]">
          {slides}
        </DragRail>
      </motion.div>
    </section>
  );
}

/* 7. After you pay: four chevron steps. */
export function SMChevrons() {
  const { t } = useLanguage();
  const { reduced } = useRise();
  return (
    <section aria-label={t("After you pay")} className="pt-24">
      <SectionHeading kicker="After you pay" title="Four Steps to Your First Lesson" />
      <ol className="gutter grid grid-cols-1 gap-2 lg:grid-cols-4 lg:gap-0">
        {smAfterPay.map((s, i) => (
          <motion.li
            key={s.title}
            className={`relative flex min-h-36 flex-col justify-center px-7 py-6 lg:pl-12 lg:pr-10 lg:[clip-path:polygon(0_0,calc(100%-28px)_0,100%_50%,calc(100%-28px)_100%,0_100%,28px_50%)] ${
              i === smAfterPay.length - 1 ? "bg-crimson text-white" : "bg-ink-2"
            } rounded-2xl lg:-ml-3 lg:rounded-none lg:first:ml-0 lg:first:[clip-path:polygon(0_0,calc(100%-28px)_0,100%_50%,calc(100%-28px)_100%,0_100%)] lg:first:pl-8`}
            initial={{ opacity: 0, x: reduced ? 0 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.6, delay: reduced ? 0 : i * 0.15, ease: EASE }}
          >
            <span className={`font-display text-3xl leading-none ${i === smAfterPay.length - 1 ? "text-white/70" : "text-crimson-2"}`}>{String(i + 1).padStart(2, "0")}</span>
            <p className={`mt-2 text-lg font-semibold ${i === smAfterPay.length - 1 ? "text-white" : "text-bone"}`}>{t(s.title)}</p>
            <p className={`mt-1 text-sm leading-relaxed ${i === smAfterPay.length - 1 ? "text-white/85" : "text-mist"}`}>{t(s.text)}</p>
            {s.access && (
              <a href={ACCESS_URL} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-crimson-2 underline underline-offset-4">
                {t("Access your courses")} <ArrowRight className="size-4" aria-hidden />
              </a>
            )}
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

/* 8. Proof: a large pull quote with its key words marked, and how Sagar teaches selling on YouTube. */
function Marked({ text, marks }: { text: string; marks: string[] }) {
  const parts = text.split(new RegExp(`(${marks.map((m) => m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`));
  return (
    <>
      {parts.map((p, i) =>
        marks.includes(p) ? (
          <mark key={i} className="rounded bg-crimson-2/20 px-1 text-bone not-italic">
            {p}
          </mark>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

export function SMProof() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("What a learner said")} className="pt-24">
      <SectionHeading kicker="Proof" title="What a Service Business Owner Said" />
      <div className="gutter grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-center lg:gap-12">
        <motion.figure {...rise()}>
          <span aria-hidden className="block font-serif text-8xl leading-[0.5] text-crimson-2">
            &ldquo;
          </span>
          <blockquote className="mt-6 font-serif text-[clamp(1.6rem,3vw,2.6rem)] italic leading-[1.2] text-bone">
            <Marked text={t(smQuote.quote)} marks={smQuote.highlights.map(t)} />
          </blockquote>
          <figcaption className="mt-6 flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-crimson to-[#5e0b1b] font-display text-xl text-paper">{t(smQuote.name).charAt(0)}</span>
            <span>
              <span className="block text-base font-semibold text-bone">{t(smQuote.name)}</span>
              <span className="block text-sm text-mist">{t(smQuote.business)}</span>
            </span>
          </figcaption>
        </motion.figure>
        <motion.a {...rise(0.1)} href={youtube} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-veil/10 transition hover:ring-crimson-2/40">
          <span className="relative grid aspect-video place-items-center bg-[radial-gradient(80%_80%_at_30%_20%,#6e0d1d,#0b0a0d)]">
            <span className="grid size-16 place-items-center rounded-full bg-white/90 text-[#0b0a0d] transition-transform group-hover:scale-110">
              <Play className="size-7 fill-current" aria-hidden />
            </span>
          </span>
          <span className="block p-5">
            <span className="block text-[10px] font-bold uppercase tracking-[0.24em] text-crimson-2">{t("On YouTube")}</span>
            <span className="mt-2 block text-base font-semibold leading-snug text-bone">{t(smQuote.video)}</span>
            <span className="mt-2 block text-sm text-mist">{t("See how Sagar teaches selling. The course goes deeper, with a structure to follow week after week.")}</span>
          </span>
        </motion.a>
      </div>
    </section>
  );
}

/* The site's standard FAQ. */
export function SMFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Course questions")} className="pt-24">
      <Faq items={smFaqs} kicker="Before you enrol" title="Course Questions" intro="Answers to what people ask most before they buy Sales & Marketing." />
    </section>
  );
}
