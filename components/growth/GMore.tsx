"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Banknote, Check, KeyRound, Landmark, Play, ShieldCheck, ShieldX, Tag, TrendingUp } from "lucide-react";
import { crimson, ember, gold, rose, silver } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { RailButtons } from "@/components/home/sections/Rail";
import { EASE, SectionHeading, Tilt, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useDesktopLayout } from "@/components/home/fx";
import Faq from "@/components/home/sections/Faq";
import PosterRail from "@/components/course-page/PosterRail";
import { SOCIAL_PROFILES } from "@/lib/site-config";
import { firstWeek, growthFaqs, guests, habits, joinAnchor, members, scamCards, steps, vanita } from "./data";
import { useRise } from "./GTop";
import { JoinButton, WhatsAppIcon } from "./Join";

/* 6. Safe or scam: five poster panels. The open one spreads wide with its message; answer it and the verdict lands. */
const scamLooks = [
  { palette: ember, icon: Landmark },
  { palette: gold, icon: Tag },
  { palette: crimson, icon: Banknote },
  { palette: rose, icon: TrendingUp },
  { palette: silver, icon: KeyRound },
];

export function GScam() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  const desktop = useDesktopLayout();
  const [open, setOpen] = useState(0);
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const total = scamCards.length;
  const checked = Object.keys(answers).length;
  const right = Object.values(answers).filter(Boolean).length;
  const done = checked === total;

  const focusSoon = (id: string) => requestAnimationFrame(() => document.getElementById(id)?.focus({ preventScroll: true }));
  const answer = (i: number, saysScam: boolean) => {
    setAnswers((a) => ({ ...a, [i]: saysScam === scamCards[i].scam }));
    focusSoon(`scam-verdict-${i}`);
  };
  const openPanel = (i: number) => {
    setOpen(i);
    focusSoon(`scam-message-${i}`);
  };
  const nextOpen = scamCards.findIndex((_, k) => !(k in answers));

  return (
    <section aria-label={t("Safe or scam")} className="pt-24">
      <SectionHeading
        kicker="60-second check"
        title="Would You Trust This Message?"
        aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Five made-up messages of the kind that land in any WhatsApp group. Open each one and make the call.")}</p>}
      />
      <motion.ol {...rise(0, 50)} className="gutter flex flex-col gap-3 lg:h-[31rem] lg:flex-row">
        {scamCards.map((c, i) => {
          const { palette, icon: Icon } = scamLooks[i];
          const active = open === i;
          const answered = i in answers;
          return (
            <li
              key={c.topic}
              className="group relative min-w-0 overflow-hidden rounded-2xl ring-1 ring-white/10 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:basis-0"
              style={{ flexGrow: desktop ? (active ? 6 : 1) : undefined }}
            >
              <PosterBackdrop palette={palette}>
                <Icon aria-hidden className={`absolute -right-8 -top-8 text-white/[0.07] transition-[width,height] duration-700 ${active ? "size-72" : "size-40"}`} strokeWidth={1.1} />
              </PosterBackdrop>

              {!active && (
                <button type="button" aria-expanded={false} onClick={() => openPanel(i)} className="relative flex min-h-[4.5rem] w-full items-center gap-4 px-5 text-left lg:h-full lg:flex-col lg:px-0 lg:py-6">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl text-white" style={{ background: `${palette.accent}33`, boxShadow: `inset 0 0 0 1px ${palette.accent}66` }}>
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="order-1 font-display text-3xl leading-none tracking-wide text-paper transition-transform duration-500 lg:mt-auto lg:rotate-180 lg:text-[3.4rem] lg:[writing-mode:vertical-rl] lg:group-hover:-translate-y-2">{t(c.topic)}</span>
                  {answered && <span className={`order-2 ml-auto rounded-md px-2 py-0.5 text-xs font-bold lg:order-none lg:ml-0 ${c.scam ? "bg-crimson text-white" : "bg-paper text-[#0b0a0d]"}`}>{t(c.scam ? "Scam" : "Safe")}</span>}
                </button>
              )}

              {active && (
                <motion.div
                  className="relative overflow-hidden"
                  initial={desktop ? { opacity: 0, height: "100%" } : { opacity: 0, height: reduced ? "auto" : 72 }}
                  animate={{ opacity: 1, height: desktop ? "100%" : "auto" }}
                  transition={{ duration: reduced ? 0 : 0.5, delay: desktop && !reduced ? 0.3 : 0, ease: EASE }}
                >
                  <div className="flex min-h-[25rem] flex-col p-6 sm:p-8 lg:h-full lg:w-[36rem] lg:max-w-full">
                    <p className="flex items-center gap-2 text-sm font-semibold text-paper/85">
                      <WhatsAppIcon className="size-4" /> {t(c.from)}
                    </p>
                    <p id={`scam-message-${i}`} tabIndex={-1} className="mt-auto pt-10 font-display text-[clamp(2.1rem,3.3vw,3rem)] leading-[0.98] tracking-wide text-paper outline-none">
                      {t(c.text)}
                    </p>
                    {answered ? (
                      <motion.div initial={{ opacity: 0, y: reduced ? 0 : 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: EASE }} className="mt-5 border-t border-white/20 pt-5">
                        <p id={`scam-verdict-${i}`} tabIndex={-1} className="flex flex-wrap items-center gap-3 outline-none">
                          <span className={`rounded-md px-3 py-1 font-display text-2xl leading-none tracking-wide ${c.scam ? "bg-crimson text-white" : "bg-paper text-[#0b0a0d]"}`}>{t(c.scam ? "Scam" : "Safe")}</span>
                          <span className="text-base font-semibold text-paper">{t(answers[i] ? "You got it right." : "Not this time.")}</span>
                        </p>
                        <p className="mt-3 text-base leading-relaxed text-paper/85">{t(c.why)}</p>
                        {nextOpen >= 0 && (
                          <button type="button" onClick={() => openPanel(nextOpen)} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-paper underline decoration-white/40 underline-offset-4 hover:decoration-white">
                            {t("Next message")} <ArrowRight className="size-4" aria-hidden />
                          </button>
                        )}
                      </motion.div>
                    ) : (
                      <div className="mt-7 flex gap-3">
                        <button type="button" onClick={() => answer(i, false)} className="inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full bg-paper px-5 text-base font-bold text-[#0b0a0d] transition hover:bg-white">
                          <ShieldCheck className="size-5" aria-hidden /> {t("Safe")}
                        </button>
                        <button type="button" onClick={() => answer(i, true)} className="inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full bg-crimson px-5 text-base font-bold text-white transition hover:bg-[#c41024]">
                          <ShieldX className="size-5" aria-hidden /> {t("Scam")}
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </li>
          );
        })}
      </motion.ol>

      <div className="gutter mt-6 flex min-h-14 flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <p aria-live="polite" className="flex items-baseline gap-3 text-base text-mist">
          <span className="font-display text-4xl leading-none tracking-wide text-bone">
            {done ? right : checked} / {total}
          </span>
          {t(done ? "right. Anyone asking for a fee, an OTP or bank details is one to ignore." : "messages checked")}
        </p>
        {done && (
          <span className="flex flex-wrap items-center gap-5">
            <JoinButton label="Join the community" />
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                openPanel(0);
              }}
              className="min-h-11 text-sm font-semibold text-bone underline underline-offset-4"
            >
              {t("Start again")}
            </button>
          </span>
        )}
      </div>
    </section>
  );
}

/* 7. Your first week, built like the home page's 4 Seasons. */
const weekHues = [gold.accent, ember.accent, rose.accent];

export function GWeek() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const timer = useRef<number | undefined>(undefined);
  const [open, setOpen] = useState(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <section aria-label={t("Your first week in the community")} className="pt-24">
      <SectionHeading kicker="3 small steps" title="Your First Week" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("A community is not something you finish. It is something you come back to, even after a busy festival fortnight.")}</p>} />
      <ol className="gutter" onPointerLeave={() => window.clearTimeout(timer.current)}>
        {firstWeek.map((w, i) => {
          const hue = weekHues[i];
          const active = open === i;
          return (
            <motion.li
              key={w.title}
              className="relative border-t border-veil/15 last:border-b"
              initial={{ opacity: 0, y: reduced ? 0 : 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.8, delay: reduced ? 0 : i * 0.1, ease: EASE }}
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                window.clearTimeout(timer.current);
                timer.current = window.setTimeout(() => setOpen(i), 110);
              }}
            >
              <motion.span aria-hidden className="absolute inset-x-0 -top-px h-px origin-left" style={{ background: hue }} initial={false} animate={{ scaleX: active ? 1 : 0 }} transition={{ duration: 0.7, ease: EASE }} />
              <button type="button" aria-expanded={active} onFocus={() => setOpen(i)} onClick={() => setOpen(i)} className="block w-full py-5 text-left sm:py-7">
                <span className={`flex items-center gap-4 transition-opacity duration-500 sm:gap-8 ${active ? "" : "opacity-60"}`}>
                  <span className="w-8 shrink-0 font-display text-lg tracking-wide text-smoke sm:w-14 sm:text-2xl" style={active ? { color: hue } : undefined}>
                    0{i + 1}
                  </span>
                  <span className="relative block min-w-0 flex-1 font-display uppercase leading-[0.92] tracking-wide" style={{ fontSize: "clamp(1.9rem, 6vw, 5.5rem)" }}>
                    <span className={`text-outline block transition-opacity duration-500 ${active ? "opacity-0" : ""}`} style={{ WebkitTextStrokeColor: "color-mix(in oklab, var(--bone) 65%, transparent)" }}>
                      {t(w.title)}
                    </span>
                    <motion.span aria-hidden className="absolute inset-0 block" style={{ color: hue }} initial={false} animate={{ clipPath: active ? "inset(-30% 0% -30% 0%)" : "inset(-30% 100% -30% 0%)" }} transition={{ duration: reduced ? 0 : 0.7, ease: EASE }}>
                      {t(w.title)}
                    </motion.span>
                  </span>
                  <motion.span
                    aria-hidden
                    className="grid size-11 shrink-0 place-items-center rounded-full border sm:size-14"
                    initial={false}
                    animate={{ rotate: active ? 45 : 0, borderColor: active ? hue : "rgba(128,128,128,0.35)", backgroundColor: active ? hue : "rgba(0,0,0,0)", color: active ? "#07070a" : "var(--bone)" }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    <ArrowUpRight className="size-5 sm:size-6" />
                  </motion.span>
                </span>
                <AnimatePresence initial={false}>
                  {active && (
                    <motion.span className="block overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduced ? 0 : 0.55, ease: EASE }}>
                      <span className="flex flex-col gap-5 pt-5 sm:pl-[5.5rem] md:flex-row md:items-center md:gap-10">
                        <span className="relative block aspect-[16/10] w-full max-w-sm shrink-0 overflow-hidden rounded-xl ring-1 ring-white/15">
                          <Image src={w.photo} alt={photoAlt(w.photo)} fill sizes="(max-width: 768px) 90vw, 380px" quality={90} className="object-cover" style={{ objectPosition: w.position }} />
                        </span>
                        <span className="block max-w-2xl">
                          <span className="block text-xl font-medium leading-snug text-bone sm:text-2xl">{t(w.text)}</span>
                          <span className="mt-5 flex flex-wrap gap-2">
                            {w.points.map((p) => (
                              <span key={p} className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold text-bone" style={{ borderColor: `${hue}66`, background: `${hue}14` }}>
                                <Check className="size-3.5" strokeWidth={2.5} aria-hidden /> {t(p)}
                              </span>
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
      </ol>
    </section>
  );
}

/* 8. Who joins: big posters on the pinned sideways track from the home page's Our Courses, ending on a learner's words. */
const memberPalettes = [ember, rose, gold, crimson];

export function GMembers() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Who joins the community")} className="pt-10">
      <PosterRail
        kicker="Who joins"
        title="Find Yourself in the Room"
        intro="A running business is welcome, and so is an idea you haven't started yet."
        label="member"
        slides={members.map((m, i) => (
          <motion.article key={m.title} {...rise(i * 0.08, 40)} className="w-[84vw] shrink-0 snap-start sm:w-[62vw] lg:w-[44vw] xl:w-[40vw]">
            <Tilt max={5} className="group rounded-2xl">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/10 transition duration-500 group-hover:ring-white/25 sm:aspect-[16/12] lg:aspect-auto lg:h-[60vh]">
                <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]">
                  <PosterBackdrop palette={memberPalettes[i]}>
                    <span aria-hidden className="absolute -right-2 -top-2 whitespace-nowrap font-display text-[clamp(8rem,17vw,16rem)] leading-none text-white/[0.09]">
                      {t(m.glyph)}
                    </span>
                  </PosterBackdrop>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                  <ul className="mb-4 flex flex-wrap gap-1.5">
                    {m.chips.map((c) => (
                      <li key={c} className="rounded-full bg-black/45 px-3 py-1 text-xs font-semibold text-paper ring-1 ring-white/20">
                        {t(c)}
                      </li>
                    ))}
                  </ul>
                  <h3 className="font-display text-[clamp(2.4rem,4.4vw,4.2rem)] leading-[0.88] tracking-wide text-paper">{t(m.title)}</h3>
                  <p className="mt-3 max-w-lg text-base leading-relaxed text-paper/80">{t(m.text)}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <JoinButton label="Join free" />
                    <Link href={m.next.href} className="inline-flex min-h-11 items-center text-sm font-semibold text-paper underline decoration-white/40 underline-offset-4 hover:decoration-white">
                      {t(m.next.label)}
                    </Link>
                  </div>
                </div>
              </div>
            </Tilt>
          </motion.article>
        ))}
        outro={
          <figure className="glass flex w-[84vw] shrink-0 snap-start flex-col rounded-2xl p-7 sm:w-[54vw] lg:h-[60vh] lg:w-[32vw]">
            <span aria-hidden className="font-serif text-7xl italic leading-[0.6] text-crimson-2/60">
              &ldquo;
            </span>
            <blockquote className="mt-4 font-serif text-[clamp(1.4rem,2vw,1.9rem)] italic leading-snug text-bone">{t(vanita.quote)}</blockquote>
            <figcaption className="mt-auto flex items-center gap-3 border-t border-veil/15 pt-5">
              <Image src={vanita.avatar} alt={photoAlt(vanita.avatar)} width={48} height={48} className="size-12 rounded-full object-cover ring-2 ring-crimson-2/40" />
              <span>
                <span className="block font-semibold text-bone">{t(vanita.name)}</span>
                <span className="block text-sm text-mist">{t("{business}, on Sagar’s course").replace("{business}", t(vanita.business))}</span>
              </span>
            </figcaption>
          </figure>
        }
      />
    </section>
  );
}

/* 9. Podcast guests as gold laurel cards, like the home page's Top Moments. */
function Laurel({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 30 64" className={`h-14 w-auto text-[#d9b46a] ${flip ? "-scale-x-100" : ""}`} aria-hidden>
      <path d="M26 62C10 52 4 36 8 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      {[10, 18, 26, 34, 42, 50].map((y, i) => (
        <ellipse key={y} cx={i < 2 ? 9 : 8 + i * 1.6} cy={y} rx="5" ry="2.2" fill="currentColor" opacity="0.85" transform={`rotate(-40 ${8 + i * 1.6} ${y})`} />
      ))}
    </svg>
  );
}

export function GPodcast() {
  const { t } = useLanguage();
  const { reduced } = useRise();
  return (
    <section aria-label={t("Podcast guests")} className="pt-24">
      <SectionHeading
        kicker="Conversations That Matter"
        title="Learn From People a Few Steps Ahead"
        aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Sagar’s Marathi podcast with entrepreneurs who have built something real. New episodes are shared in the community first.")}</p>}
      />
      <ul className="gutter grid grid-cols-1 gap-4 [perspective:1400px] md:grid-cols-3">
        {guests.map((g, i) => (
          <motion.li
            key={g.name}
            initial={{ opacity: 0, y: reduced ? 0 : 50, rotateX: reduced ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.9, delay: reduced ? 0 : i * 0.1, ease: EASE }}
          >
            <Tilt max={8} className="group h-full rounded-2xl">
              <article className="relative flex h-full min-h-[320px] flex-col items-center justify-center overflow-hidden rounded-2xl bg-[radial-gradient(120%_80%_at_50%_0%,#2a1f10,#0d0b08_60%,#07070a)] px-6 py-8 text-center ring-1 ring-[#d9b46a]/20 transition duration-500 group-hover:ring-[#d9b46a]/60">
                <div className="flex items-center gap-2">
                  <Laurel />
                  <p className="text-xs font-bold uppercase leading-tight tracking-[0.18em] text-[#d9b46a]">{t(g.laurel)}</p>
                  <Laurel flip />
                </div>
                <h3 className="mt-6 font-display text-[2.6rem] leading-[0.92] tracking-wide text-paper">{t(g.name)}</h3>
                <p className="mt-3 max-w-[17rem] text-lg leading-snug text-paper/80">{t(g.line)}</p>
              </article>
            </Tilt>
          </motion.li>
        ))}
      </ul>
      <div className="gutter mt-6">
        <a href={SOCIAL_PROFILES.youtube} target="_blank" rel="noopener noreferrer" className="glass inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-bold text-bone transition hover:border-veil/30">
          <Play className="size-4 fill-current" aria-hidden /> {t("Watch on YouTube")}
        </a>
      </div>
    </section>
  );
}

/* 10. Five habits: the home page's Trusted Excellence rail. */
export function GHabits() {
  const { t } = useLanguage();
  const rail = useRef<HTMLDivElement>(null);
  const { reduced, rise } = useRise();
  const palettes = [crimson, gold, silver, ember, rose];
  return (
    <section aria-label={t("How to get the most out of the community")} className="pt-24">
      <SectionHeading kicker="5 habits" title="A Community Only Helps if You Use It" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("Most of us save useful messages and never open them again. These habits take a few minutes, and they fit into the gap between two customers.")}</p>} />
      <div className="group/rail relative">
        <div ref={rail} className="rail gutter flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto pb-6 pt-2">
          {habits.map((h, i) => (
            <motion.div key={h.title} {...rise(i * 0.07, 40)} className="group w-[76vw] shrink-0 snap-start sm:w-[46vw] md:w-[36vw] lg:w-[27vw]">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-1.5 group-hover:ring-crimson-2/60">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                  <PosterBackdrop palette={palettes[i]}>
                    <span aria-hidden className="absolute -right-1 -top-5 font-display text-[10rem] leading-none text-white/[0.08]">
                      {i + 1}
                    </span>
                  </PosterBackdrop>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-3xl leading-none tracking-wide text-paper">{t(h.title)}</h3>
                  <p className="mt-2 text-sm leading-snug text-haze">{t(h.text)}</p>
                </div>
              </div>
              <div className="mt-2.5 h-[3px] overflow-hidden rounded bg-veil/15">
                <motion.div className="h-full origin-left bg-crimson" initial={{ scaleX: reduced ? 1 : 0.04 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.3 + i * 0.12, ease: EASE }} />
              </div>
            </motion.div>
          ))}
        </div>
        <RailButtons rail={rail} />
      </div>
    </section>
  );
}

/* 11. From free to paid: three cards that stack as you scroll, like the courses page. */
export function GSteps() {
  const { t } = useLanguage();
  const palettes = [crimson, gold, silver];
  return (
    <section aria-label={t("From free to paid, with no pressure")} className="pt-24">
      <SectionHeading kicker="No pressure" title="Stay Free as Long as You Like" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Nobody in the community will push you towards a course. You will simply hear about them when they open.")}</p>} />
      <ol className="gutter space-y-4">
        {steps.map((s, i) => (
          <li key={s.title} className="lg:sticky" style={{ top: `calc(6.5rem + ${i * 1.4}rem)` }}>
            <div className="relative flex min-h-[20rem] flex-col justify-between overflow-hidden rounded-3xl p-6 ring-1 ring-white/15 sm:p-10 lg:min-h-[24rem]">
              <PosterBackdrop palette={palettes[i]}>
                <span aria-hidden className="absolute -right-2 -top-8 font-display text-[clamp(14rem,28vw,26rem)] leading-none text-white/[0.07]">
                  {i + 1}
                </span>
              </PosterBackdrop>
              <p className="relative flex flex-wrap items-center justify-between gap-3 text-sm font-semibold text-paper/85">
                {t(s.tag)}
                <span className="rounded-full bg-black/45 px-4 py-1.5 font-bold text-paper ring-1 ring-white/20">{t(s.price)}</span>
              </p>
              <div className="relative mt-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <h3 className="font-display text-[clamp(3.2rem,8vw,7rem)] leading-[0.86] tracking-wide text-paper">{t(s.title)}</h3>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-paper/85 sm:text-lg">{t(s.text)}</p>
                </div>
                {s.cta.href === joinAnchor ? (
                  <JoinButton label={s.cta.label} className="self-start lg:self-auto" />
                ) : (
                  <Link href={s.cta.href} className="inline-flex min-h-12 shrink-0 items-center gap-2 self-start rounded-full bg-paper px-6 text-sm font-bold text-[#0b0a0d] transition hover:bg-white lg:self-auto">
                    {t(s.cta.label)} <ArrowRight className="size-4" aria-hidden />
                  </Link>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* The site's standard FAQ. */
export function GFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions before you join")} className="pt-24">
      <Faq items={growthFaqs} kicker="Honest answers" title="Questions Before You Join" intro="Straight answers to what owners ask before they join the community." />
    </section>
  );
}
