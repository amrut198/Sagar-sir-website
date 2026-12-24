"use client";

import { useLanguage } from "@/app/i18n";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CalendarCheck, HandCoins, Repeat, Tag, TentTree, TrendingDown, UserMinus, type LucideIcon } from "lucide-react";
import { crimson, ember, gold, rose, silver, type Palette } from "@/components/home/sections/data";
import { DragRail } from "@/components/home/sections/Rail";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useDesktopLayout } from "@/components/home/fx";
import { cases, hero, record } from "./data";

/* 1. Hero: a giant title with Sagar standing in front of it. What owners say appears beside him, one line at a time. */
export function COHero() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const fade = (d: number, y = 24) => ({ initial: { opacity: 0, y: reduced ? 0 : y }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: reduced ? 0 : d, ease: EASE } });

  return (
    <section aria-labelledby="coach-title" className="relative isolate overflow-hidden pt-24 lg:h-[100svh] lg:min-h-[46rem] lg:pt-[6.2rem]">
      <div aria-hidden className="absolute inset-0 -z-20 hidden bg-[radial-gradient(38%_55%_at_50%_62%,rgba(229,19,43,0.42),transparent_72%)] lg:block" />
      <h1 id="coach-title" className="gutter relative text-center">
        <span className="reveal-mask block overflow-hidden">
          <motion.span
            className="hero-line block font-display text-[clamp(4rem,19.5vw,7rem)] uppercase leading-[0.86] tracking-wide text-bone lg:whitespace-nowrap lg:text-[10.4vw]"
            initial={{ y: reduced ? 0 : "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, ease: EASE }}
          >
            {t(hero.title)}
          </motion.span>
        </span>{" "}
        <motion.span {...fade(0.5)} className="mt-3 block font-serif text-[1.65rem] italic leading-tight text-crimson-2 lg:sr-only">
          {t(hero.accent)}
        </motion.span>
      </h1>

      <motion.div
        className="pointer-events-none relative z-10 mx-auto mt-2 aspect-[1134/1100] w-[88vw] max-w-[26rem] overflow-hidden lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:aspect-[1134/1387] lg:h-[79%] lg:w-auto lg:max-w-none lg:-translate-x-1/2"
        initial={{ opacity: 0, y: reduced ? 0 : 90 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: reduced ? 0 : 0.35, ease: EASE }}
      >
        <Image src="/images/sagar-blazer.webp" alt="Sagar Babar, Marathi business coach" fill priority sizes="(max-width: 1024px) 90vw, 46vw" quality={90} className="object-cover object-top" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-ink to-transparent" />
      </motion.div>

      <div className="gutter relative z-20 lg:absolute lg:inset-x-0 lg:bottom-9 lg:flex lg:items-end lg:justify-between lg:gap-[34vw]">
        <div className="lg:mt-0 lg:w-[20rem] lg:shrink-0 xl:w-[21rem]">
          <motion.p {...fade(0.6)} aria-hidden className="hidden font-serif text-[2.1rem] italic leading-[1.08] text-crimson-2 lg:block">
            {t(hero.accent)}
          </motion.p>
          <motion.p {...fade(0.7)} className="mt-4 text-base leading-relaxed text-bone/85">
            {t(hero.sub)}
          </motion.p>
          <motion.div {...fade(0.8)} className="mt-6 flex flex-wrap gap-3">
            <Link href="/courses/business-1.0" className="sb-slide-btn inline-flex min-h-14 items-center gap-2 rounded-full px-6 text-sm font-bold text-white">
              {t("Start with Business 1.0, ₹999")} <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link href="/mentorship" className="inline-flex min-h-12 items-center rounded-full border border-veil/30 bg-ink/40 px-6 text-sm font-bold text-bone transition hover:border-bone">
              {t("See the mentorship")}
            </Link>
          </motion.div>
        </div>

        <div className="mt-10 lg:mt-0 lg:w-[19rem] lg:shrink-0">
          <ul aria-label={t("What owners often say")} className="space-y-3">
            {hero.says.map((s, k) => (
              <motion.li
                key={s}
                className={`w-fit max-w-[17rem] rounded-2xl bg-[#141016]/90 px-4 py-3 text-[0.95rem] font-semibold leading-snug text-paper ring-1 ring-white/15 ${k === 1 ? "ml-auto rounded-br-sm lg:ml-10" : "rounded-bl-sm"}`}
                initial={{ opacity: 0, scale: reduced ? 1 : 0.8, y: reduced ? 0 : 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, delay: reduced ? 0 : 1.1 + k * 0.55, ease: EASE }}
              >
                &ldquo;{t(s)}&rdquo;
              </motion.li>
            ))}
          </ul>
          <motion.dl {...fade(1.2)} className="mt-8 grid grid-cols-3 gap-3 border-t border-veil/20 pt-5">
            {hero.stats.map((s) => (
              <div key={s.l} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-xs leading-snug text-mist">{t(s.l)}</dt>
                <dd className="whitespace-nowrap font-display text-[1.9rem] leading-none tracking-wide text-bone">{s.n}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}

/* 2. The consulting room: pick a complaint, see where it started and what to do on Monday. Built like the home page's Case Studies. */
const CASE_MS = 9000;
const caseLook: { palette: Palette; icon: LucideIcon }[] = [
  { palette: crimson, icon: HandCoins },
  { palette: gold, icon: TrendingDown },
  { palette: rose, icon: Repeat },
  { palette: ember, icon: Tag },
  { palette: silver, icon: UserMinus },
  { palette: crimson, icon: TentTree },
];

export function COCases() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const desktop = useDesktopLayout();
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);
  const c = cases[i];
  const { palette, icon: Icon } = caseLook[i];
  const auto = desktop && !reduced && !held;

  useEffect(() => {
    if (!auto) return;
    const id = window.setTimeout(() => setI((v) => (v + 1) % cases.length), CASE_MS);
    return () => window.clearTimeout(id);
  }, [auto, i]);

  return (
    <section aria-label={t("Problems owners bring")} className="pt-24">
      <SectionHeading kicker="In the coaching room" title="What Would You Tell Your Coach?" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Six things owners commonly say. Pick yours to see where it often starts.")}</p>} />
      <div className="gutter" onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
        <div className="relative isolate overflow-hidden rounded-3xl ring-1 ring-white/10" style={{ background: `radial-gradient(80% 90% at 100% 0%, ${palette.via} 0%, transparent 62%), linear-gradient(160deg, ${palette.from} 0%, #0b0a0d 75%)` }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={c.id} aria-live={auto ? "off" : "polite"} className="relative grid gap-8 p-6 sm:p-10 lg:min-h-[27rem] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-14 lg:p-12" initial={{ opacity: 0, y: reduced ? 0 : 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -10 }} transition={{ duration: reduced ? 0 : 0.35, ease: EASE }}>
              <Icon aria-hidden className="absolute -right-10 -top-10 -z-10 size-72 text-white/[0.07]" strokeWidth={1} />
              <div>
                <span aria-hidden className="block font-serif text-8xl italic leading-[0.5]" style={{ color: palette.accent }}>
                  &ldquo;
                </span>
                <p className="mt-6 font-display text-[clamp(2.9rem,6.2vw,6rem)] leading-[0.88] tracking-wide text-paper">{t(c.says)}</p>
              </div>
              <div className="space-y-5">
                <div>
                  <p className="font-serif text-xl italic" style={{ color: palette.accent }}>
                    {t("Where it starts")}
                  </p>
                  <p className="mt-1.5 text-base leading-relaxed text-paper/90 sm:text-lg">{t(c.start)}</p>
                </div>
                <div className="rounded-2xl bg-paper p-5 text-[#0b0a0d]">
                  <p className="flex items-center gap-2 text-sm font-bold text-crimson">
                    <CalendarCheck className="size-4" aria-hidden /> {t("Do this on Monday")}
                  </p>
                  <p className="mt-1.5 text-lg font-semibold leading-snug">{t(c.monday)}</p>
                </div>
                <Link href={c.help.href} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-paper underline decoration-white/40 underline-offset-4 hover:decoration-white">
                  {t("Go deeper:")} {t(c.help.label)} <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div role="group" aria-label={t("Choose a problem")} className="rail -mx-[var(--gutter)] mt-3 flex snap-x scroll-px-[var(--gutter)] gap-2 overflow-x-auto px-[var(--gutter)] py-1 lg:mx-0 lg:grid lg:grid-cols-6 lg:px-0">
          {cases.map((x, k) => {
            const on = k === i;
            const Ic = caseLook[k].icon;
            return (
              <button key={x.id} type="button" aria-pressed={on} onClick={() => setI(k)} className={`relative flex min-h-16 w-52 shrink-0 snap-start items-center gap-3 overflow-hidden rounded-xl px-4 text-left text-sm font-bold leading-tight ring-1 transition lg:w-auto ${on ? "bg-veil/10 text-bone ring-veil/35" : "text-mist ring-veil/15 hover:text-bone hover:ring-veil/30"}`}>
                <Ic className="size-5 shrink-0" style={{ color: on ? "var(--color-crimson)" : undefined }} aria-hidden /> {t(x.short)}
                {on && <motion.span key={String(auto)} aria-hidden className="absolute inset-x-0 bottom-0 h-1 origin-left bg-crimson" initial={{ scaleX: auto ? 0 : 1 }} animate={{ scaleX: 1 }} transition={{ duration: auto ? CASE_MS / 1000 : 0, ease: "linear" }} />}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* 3. His record: wide photo cards you can drag, like the home page's stage photos. */
export function CORecord() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Who is coaching you")} className="pt-24">
      <SectionHeading kicker="Who is coaching you" title="Check the Record First" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Anyone can print “business coach” on a visiting card. Here is what stands behind this one.")}</p>} />
      <DragRail label="Sagar's record in photos" slideClassName="w-[86vw] sm:w-[66vw] lg:w-[52vw]">
        {record.map((r) => (
          <figure key={r.title} className="group relative aspect-[4/5] overflow-hidden rounded-3xl ring-1 ring-white/10 sm:aspect-[16/10]">
            <Image src={r.src} alt={r.alt} fill sizes="(max-width: 640px) 86vw, 54vw" quality={90} draggable={false} className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105" style={{ objectPosition: r.position }} />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black via-black/25 via-45% to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <span className="font-serif text-xl italic text-[#ff8496]">{t(r.tag)}</span>
              <span className="mt-1 block font-display text-[clamp(2.4rem,4.2vw,4.2rem)] leading-[0.9] tracking-wide text-paper">{t(r.title)}</span>
              <span className="mt-2 block max-w-xl text-base leading-relaxed text-paper/85">{t(r.text)}</span>
            </figcaption>
          </figure>
        ))}
      </DragRail>
    </section>
  );
}
