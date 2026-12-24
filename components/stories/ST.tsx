"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Mail, Play } from "lucide-react";
import { crimson, ember, gold, reviews, rose, silver } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { RailButtons } from "@/components/home/sections/Rail";
import { EASE, SectionHeading, Tilt, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import PosterRail from "@/components/course-page/PosterRail";
import { useRise } from "@/components/mentorship/MT";
import { CONTACT_EMAIL, SOCIAL_PROFILES } from "@/lib/site-config";
import { founders, hero, learnerLines, readIt, rules, send, stFaqs } from "./data";

const initials = (name: string) => name.replace(/^Dr\.\s*/, "").split(" ").map((w) => w[0]).slice(0, 2).join("");

/* 1. Hero: a full-screen photo, with journeys changing in giant type: from where, to where. */
export function STHero() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const [i, setI] = useState(0);
  const j = hero.from[i];
  const fade = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: reduced ? 0 : d, ease: EASE } });
  const wipe = (d: number) => ({
    initial: { y: reduced ? 0 : "105%", opacity: reduced ? 0 : 1 },
    animate: { y: 0, opacity: 1 },
    exit: { y: reduced ? 0 : "-105%", opacity: reduced ? 0 : 1 },
    transition: { duration: 0.6, delay: reduced ? 0 : d, ease: EASE },
  });

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % hero.from.length), 3600);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <section aria-labelledby="stories-title" className="relative isolate overflow-hidden pt-16 lg:flex lg:min-h-[100svh] lg:items-end lg:pt-0">
      <div className="relative h-[21rem] overflow-hidden sm:h-[28rem] lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
        <motion.div className="absolute inset-0" initial={{ scale: reduced ? 1 : 1.12 }} animate={{ scale: 1 }} transition={{ duration: reduced ? 0 : 9, ease: [0.16, 1, 0.3, 1] }}>
          <Image src="/images/course-s4.webp" alt="Sagar Babar in a yellow T-shirt at his desk in the evening" fill priority sizes="(max-width: 1024px) 144vw, 130vw" quality={90} className="object-cover object-[68%_30%] lg:object-[14%_30%]" />
        </motion.div>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink to-transparent to-55% lg:bg-gradient-to-r lg:from-ink lg:via-ink/85 lg:via-38% lg:to-72%" />
        <div aria-hidden className="absolute inset-x-0 -bottom-1 hidden h-2/5 bg-gradient-to-t from-ink to-transparent lg:block" />
        <div aria-hidden className="absolute inset-x-0 top-0 hidden h-32 bg-gradient-to-b from-ink/90 to-transparent lg:block" />
      </div>

      <div className="gutter relative w-full pb-10 lg:pb-14 lg:pt-28">
        <motion.h1 {...fade(0.1)} id="stories-title" className="max-w-3xl font-serif text-[clamp(1.75rem,3vw,2.9rem)] italic leading-tight text-crimson-2">
          {t(hero.title)}
        </motion.h1>
        <p className="sr-only">{hero.from.map((x) => `${t(x.who)}: ${t("from")} ${t(x.a)} ${t("to")} ${t(x.b)}.`).join(" ")}</p>
        <motion.div {...fade(0.2)} aria-hidden className="mt-4 font-display text-[clamp(3.6rem,10.4vw,10.5rem)] uppercase leading-[0.86] tracking-wide">
          {[
            { k: "a", lead: "From", text: j.a, cls: "text-outline", d: 0 },
            { k: "b", lead: "To", text: j.b, cls: "text-bone", d: 0.12 },
          ].map((r) => (
            <span key={r.k} className="flex items-end gap-[0.18em] overflow-hidden whitespace-nowrap pt-[0.04em]">
              <span className="mb-[0.12em] shrink-0 text-[0.4em] leading-none text-crimson-2">{t(r.lead)}</span>
              <span className="relative block overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span key={`${i}-${r.k}`} {...wipe(r.d)} className={`block ${r.cls}`} style={r.k === "a" ? { WebkitTextStrokeColor: "color-mix(in oklab, var(--bone) 75%, transparent)", WebkitTextStrokeWidth: "1px" } : undefined}>
                    {t(r.text)}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
          ))}
        </motion.div>
        <p aria-hidden className="mt-5 text-lg font-bold text-bone">
          {t(j.who)}
          <span className="ml-2 font-normal text-mist">{t("podcast guest")}</span>
        </p>
        <div aria-hidden className="mt-3 flex max-w-xs gap-1.5">
          {hero.from.map((x, k) => (
            <span key={x.a} className="h-1 flex-1 overflow-hidden rounded-full bg-veil/20">
              <span className={`block h-full bg-crimson transition-transform duration-500 ${k === i ? "scale-x-100" : "scale-x-0"} origin-left`} />
            </span>
          ))}
        </div>
        <motion.p {...fade(0.4)} className="mt-6 max-w-xl text-base leading-relaxed text-bone/85 sm:text-lg">
          {t(hero.sub)}
        </motion.p>
        <motion.div {...fade(0.5)} className="mt-7 flex flex-wrap gap-3">
          <a href="#learners" className="sb-slide-btn inline-flex min-h-14 items-center gap-2 rounded-full px-7 text-sm font-bold text-white">
            {t("Read the learners")} <ArrowRight className="size-4" aria-hidden />
          </a>
          <a href="#founders" className="inline-flex min-h-14 items-center rounded-full border border-veil/30 bg-ink/40 px-7 text-sm font-bold text-bone transition hover:border-bone">
            {t("Meet the founders")}
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* 2. Learners: one big poster each, on the pinned sideways track from the home page's Our Courses. */
export function STLearners() {
  const { t } = useLanguage();
  const palettes = [crimson, gold, ember, rose];
  return (
    <section aria-label={t("Course learners in their own words")} className="pt-10">
      <PosterRail
        kicker="4 course learners"
        title="In Their Own Words"
        intro="Four businesses that earn in four different ways. Start with the one closest to yours."
        label="learner"
        slides={reviews.map((r, k) => {
          const l = learnerLines[r.name];
          return (
            <article key={r.name} className="w-[86vw] shrink-0 snap-start sm:w-[64vw] lg:w-[58vw] xl:w-[48vw]">
              <Tilt max={4} className="group rounded-3xl">
                <div className="relative flex min-h-[34rem] flex-col overflow-hidden rounded-3xl p-6 ring-1 ring-white/10 transition duration-500 group-hover:ring-white/25 sm:p-9 lg:h-[72vh] lg:min-h-[30rem] lg:p-7 xl:p-8">
                  <PosterBackdrop palette={palettes[k]}>
                    <span aria-hidden className="absolute -right-4 -top-16 font-serif text-[22rem] italic leading-none text-white/[0.07]">
                      &rdquo;
                    </span>
                  </PosterBackdrop>
                  <div className="relative flex items-center gap-4">
                    {r.avatar ? (
                      <Image src={r.avatar} alt={photoAlt(r.avatar)} width={96} height={96} quality={90} className="size-20 rounded-full object-cover ring-4 ring-white/20 lg:size-[clamp(4rem,11vh,6rem)]" />
                    ) : (
                      <span aria-hidden className="grid size-20 shrink-0 place-items-center rounded-full bg-black/40 font-display text-4xl text-paper ring-4 ring-white/20 lg:size-[clamp(4rem,11vh,6rem)]">
                        {initials(r.name)}
                      </span>
                    )}
                    <div>
                      <h3 className="text-xl font-bold text-paper">{t(r.name)}</h3>
                      <p className="mt-0.5 text-base text-paper/80">
                        {t(r.business)}, {t(r.place)}
                      </p>
                    </div>
                  </div>
                  <p className="relative mt-auto pt-6 font-display text-[clamp(2.9rem,4.8vw,4.8rem)] lg:pt-4 lg:text-[min(4.6vw,8.4vh,4.8rem)] leading-[0.88] tracking-wide text-paper">&ldquo;{t(l.pull)}&rdquo;</p>
                  <p className="relative mt-4 text-base leading-relaxed text-paper/85 lg:mt-3 lg:leading-normal">{t(r.quote)}</p>
                  <div className="relative mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-white/20 pt-3 lg:mt-4 lg:pt-2">
                    <p className="text-sm text-paper/85">
                      <span className="font-bold text-paper">{t("Like you if:")} </span>
                      {t(l.like)}
                    </p>
                    <Link href={l.next.href} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-paper underline decoration-white/40 underline-offset-4 hover:decoration-white">
                      {t(l.next.label)} <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </div>
                </div>
              </Tilt>
            </article>
          );
        })}
      />
    </section>
  );
}

/* 3. Founders: five wide bands. Where they began is outlined, where they reached fills with colour as the band arrives. */
export function STFounders() {
  const { t } = useLanguage();
  const { reduced } = useRise();
  const hues = [ember.accent, crimson.accent, gold.accent, rose.accent, "var(--bone)"];
  return (
    <section aria-label={t("Founders from the podcast")} className="pt-24">
      <SectionHeading kicker="5 podcast guests" title="Where They Began. Where They Reached." aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Founders Sagar has interviewed on Conversations That Matter. They are guests on the show and did not take his course. Their journeys are useful because each one had to make a hard choice early on.")}</p>} />
      <ol>
        {founders.map((f, k) => (
          <motion.li key={f.name} className="group relative overflow-hidden border-t border-veil/15 last:border-b" initial="off" whileInView="on" viewport={{ once: true, amount: 0.55 }}>
            <motion.span aria-hidden className="absolute inset-0 origin-left bg-veil/[0.05] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="gutter relative grid gap-x-10 gap-y-5 py-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-center lg:py-9">
              <div className="font-display text-[clamp(2.9rem,7.4vw,7rem)] uppercase leading-[0.88] tracking-wide">
                <p className="text-outline" style={{ WebkitTextStrokeColor: "color-mix(in oklab, var(--bone) 65%, transparent)", WebkitTextStrokeWidth: "1px" }}>
                  <span className="sr-only">{t("From")}: </span>
                  {t(f.before)}
                </p>
                <p className="flex items-center gap-[0.2em]" style={{ color: hues[k] }}>
                  <motion.span
                    aria-hidden
                    className="block h-[0.1em] w-[0.9em] shrink-0 origin-left rounded-full bg-crimson"
                    variants={{ off: { scaleX: reduced ? 1 : 0 }, on: { scaleX: 1 } }}
                    transition={{ duration: 0.5, delay: reduced ? 0 : 0.2, ease: EASE }}
                  />
                  <motion.span variants={{ off: { clipPath: reduced ? "inset(-10% 0% -10% 0%)" : "inset(-10% 100% -10% 0%)" }, on: { clipPath: "inset(-10% 0% -10% 0%)" } }} transition={{ duration: 0.9, delay: reduced ? 0 : 0.55, ease: EASE }}>
                    <span className="sr-only">{t("To")}: </span>
                    {t(f.after)}
                  </motion.span>
                </p>
              </div>
              <div>
                <p className="text-lg font-bold text-bone">{t(f.name)}</p>
                <p className="text-sm text-mist">{t(f.role)}</p>
                <p className="mt-3 text-base leading-relaxed text-bone/85">
                  <span className="font-serif text-lg italic text-crimson-2">{t("Ask yourself:")} </span>
                  {t(f.ask)}
                </p>
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
      <div className="gutter mt-8">
        <a href={SOCIAL_PROFILES.youtube} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold text-white transition hover:bg-[#c41024]">
          <Play className="size-4 fill-current" aria-hidden /> {t("Hear them on YouTube")}
        </a>
      </div>
    </section>
  );
}

/* 4. How to use a story: a top-5 rail like the home page's How I Help. */
export function STRead() {
  const { t } = useLanguage();
  const rail = useRef<HTMLDivElement>(null);
  const { reduced } = useRise();
  const palettes = [crimson, gold, ember, rose, silver];
  return (
    <section aria-label={t("How to use a success story")} className="pt-24">
      <SectionHeading kicker="Top 5 · while you read" title="Turn Their Story Into Your Next Step" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("It is pleasant to read about somebody else’s success, and easy to forget it by evening. Keep these five questions next to you while you read, and you will come away with something to do.")}</p>} />
      <div className="group/rail relative">
        <div ref={rail} className="rail gutter mb-6 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-2 overflow-x-auto">
          {readIt.map((c, i) => (
            <motion.div
              key={c.title}
              className="group relative flex h-[340px] shrink-0 snap-start items-end sm:h-[410px]"
              initial={{ opacity: 0, x: reduced ? 0 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px -5% 0px 0px" }}
              transition={{ duration: 0.7, delay: reduced ? 0 : i * 0.06, ease: EASE }}
            >
              <span aria-hidden className="text-outline -mr-6 select-none font-display leading-[0.78] transition duration-500 group-hover:[-webkit-text-stroke-color:rgba(255,61,90,0.85)] sm:-mr-8" style={{ fontSize: "clamp(13rem, 29vw, 22rem)" }}>
                {i + 1}
              </span>
              <div className="relative z-10 flex h-[86%] w-[220px] flex-col justify-end overflow-hidden rounded-xl p-5 ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-white/30 sm:w-[260px]">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                  <PosterBackdrop palette={palettes[i]} />
                </div>
                <h3 className="relative font-display text-[2.2rem] leading-[0.92] tracking-wide text-paper sm:text-[2.6rem]">{t(c.title)}</h3>
                <p className="relative mt-2.5 text-base leading-snug text-paper/85">{t(c.text)}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <RailButtons rail={rail} />
      </div>
    </section>
  );
}

/* 5. The rules for a full case study: gold laurel cards from the home page's Top Moments. */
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

export function STRules() {
  const { t } = useLanguage();
  const { reduced } = useRise();
  return (
    <section aria-label={t("Rules for every case study")} className="pt-24">
      <SectionHeading kicker="Success stories are easy to fake" title="Four Rules for Every Case Study" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("A full case study goes on this site only when it passes all four.")}</p>} />
      <ul className="gutter grid grid-cols-1 gap-4 [perspective:1400px] sm:grid-cols-2 lg:grid-cols-4">
        {rules.map((r, i) => (
          <motion.li
            key={r.title}
            initial={{ opacity: 0, y: reduced ? 0 : 50, rotateX: reduced ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.9, delay: reduced ? 0 : i * 0.1, ease: EASE }}
          >
            <Tilt max={8} className="group h-full rounded-2xl">
              <article className="relative flex h-full min-h-[330px] flex-col items-center overflow-hidden rounded-2xl bg-[radial-gradient(120%_80%_at_50%_0%,#2a1f10,#0d0b08_60%,#07070a)] px-5 pb-7 pt-9 text-center ring-1 ring-[#d9b46a]/20 transition duration-500 group-hover:ring-[#d9b46a]/60">
                <div className="flex items-center gap-2">
                  <Laurel />
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#d9b46a]">{t(r.tag)}</p>
                  <Laurel flip />
                </div>
                <h3 className="mt-6 font-display text-[2.3rem] leading-[0.92] tracking-wide text-paper">{t(r.title)}</h3>
                <p className="mt-4 text-base leading-relaxed text-paper/75">{t(r.text)}</p>
              </article>
            </Tilt>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

/* 6. Be featured: a wide photo poster asking for three lines. */
export function STFeatured() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Share your story")} className="pt-24">
      <motion.div {...rise(0, 50)} className="gutter">
        <div className="relative overflow-hidden rounded-3xl bg-black ring-1 ring-white/10 lg:min-h-[36rem]">
          <div className="relative h-72 sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-3/5">
            <Image src="/images/sagar-office-team.webp" alt="Sagar Babar with his team" fill sizes="(max-width: 1024px) 100vw, 60vw" quality={90} className="object-cover object-[32%_20%] [mask-image:linear-gradient(to_top,transparent,black_45%)] lg:[mask-image:linear-gradient(to_right,transparent_2%,black_50%)]" />
          </div>
          <div className="relative p-6 pt-2 sm:p-10 sm:pt-4 lg:flex lg:min-h-[36rem] lg:w-[58%] lg:flex-col lg:justify-center lg:p-14">
            <p className="font-serif text-2xl italic text-[#ff9aa8]">{t("Took a course or the mentorship?")}</p>
            <h2 className="mt-2 font-display text-[clamp(3.4rem,7.4vw,7rem)] leading-[0.86] tracking-wide text-paper">{t("Your Shop Could Be Next")}</h2>
            <p className="mt-5 text-lg text-paper/90">{t("Send three lines. Marathi is fine.")}</p>
            <ol className="mt-4 space-y-2.5">
              {send.map((s, k) => (
                <li key={s} className="flex items-center gap-4 text-lg font-semibold text-paper">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-crimson font-display text-2xl leading-none text-white">{k + 1}</span>
                  {t(s)}
                </li>
              ))}
            </ol>
            <a href={`mailto:${CONTACT_EMAIL}?subject=Case%20study`} className="mt-8 inline-flex min-h-14 items-center gap-2.5 self-start rounded-full bg-paper px-7 text-sm font-bold text-[#0b0a0d] transition hover:bg-white">
              <Mail className="size-5" aria-hidden /> {t("Email your three lines")}
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* The site's standard FAQ. */
export function STFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions about these stories")} className="pt-24">
      <Faq items={stFaqs} kicker="Before you believe any story" title="Questions About These Stories" intro="Who these people are, and what their results mean for you." />
    </section>
  );
}
