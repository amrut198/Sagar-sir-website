"use client";

import { photoAlt } from "@/lib/photo-alt";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Expand, Pause, Play } from "lucide-react";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { conclave, menu, people, photoCount, wall } from "./data";
import { PhotoTile, useOpenPhoto } from "./Viewer";

/* 1. Hero: a tilted wall of photos that never stops moving, with the title over it. */
export function GAHero() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const [paused, setPaused] = useState(false);
  const fade = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: reduced ? 0 : d, ease: EASE } });

  return (
    <section aria-labelledby="gallery-title" className="relative isolate overflow-hidden pt-16 lg:flex lg:min-h-[100svh] lg:items-end lg:pt-0">
      <style>{`@keyframes ga-wall{to{transform:translateY(-50%)}}@media (prefers-reduced-motion:reduce){.ga-col{animation:none!important}}`}</style>
      <div aria-hidden className="relative h-[21rem] overflow-hidden sm:h-[28rem] lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
        <div className="absolute -inset-x-[12%] -top-[30%] flex h-[170%] rotate-[-7deg] gap-3 lg:gap-4">
          {wall.map((col, c) => (
            <div key={c} className={`min-w-0 flex-1 ${c === 3 ? "hidden sm:block" : ""}`}>
              <div className="ga-col" style={{ animation: `ga-wall ${[58, 74, 64, 82][c]}s linear infinite ${c % 2 ? "reverse" : ""}`, animationPlayState: paused ? "paused" : "running" }}>
                {[...col, ...col].map((p, k) => (
                  <div key={k} className="relative mb-3 overflow-hidden rounded-xl bg-[#16161d] lg:mb-4 lg:rounded-2xl" style={{ aspectRatio: `${p.w} / ${p.h}` }}>
                    <Image src={p.src} alt={k < col.length ? photoAlt(p.src) : `${p.title}, ${p.meta}`} fill loading={k < 3 ? "eager" : "lazy"} sizes="(max-width: 640px) 42vw, 32vw" className="object-cover" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent to-45% lg:from-8% lg:via-ink/70 lg:via-45% lg:to-85%" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-ink/80 to-transparent to-65% lg:block" />
      </div>

      <div className="gutter relative w-full pb-8 lg:pb-12 lg:pt-28">
        <motion.p {...fade(0.1)} className="font-serif text-[clamp(1.5rem,2.6vw,2.5rem)] italic leading-tight text-crimson-2">
          {t("Workshops, stages and handshakes")}
        </motion.p>
        <motion.h1 {...fade(0.2)} id="gallery-title" className="mt-2 font-display text-[clamp(4rem,12vw,12rem)] uppercase leading-[0.84] tracking-wide text-bone">
          {t("Sagar Babar")} <span className="block">{t("in Photos")}</span>
        </motion.h1>
        <motion.p {...fade(0.3)} className="mt-5 max-w-xl text-base leading-relaxed text-bone/90 sm:text-lg">
          {t("{n} photos from Pune to Davos. See who was in the room, then come to the next one.").replace("{n}", String(photoCount))}
        </motion.p>
        <motion.nav {...fade(0.4)} aria-label={t("Photo albums")} className="mt-6 flex flex-wrap items-center gap-2 lg:mt-8 lg:gap-3">
          {menu.map((m) => (
            <a key={m.href} href={m.href} className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-veil/30 bg-ink/70 px-5 text-sm font-bold text-bone transition hover:border-crimson hover:bg-crimson hover:text-white">
              {t(m.label)} <span className="font-display text-xl font-normal leading-none opacity-80">{m.count}</span>
            </a>
          ))}
          {!reduced && (
            <button type="button" onClick={() => setPaused((v) => !v)} aria-label={t(paused ? "Play the moving photos" : "Pause the moving photos")} className="grid size-12 place-items-center rounded-full border border-veil/30 bg-ink/70 text-bone transition hover:border-bone">
              {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
            </button>
          )}
        </motion.nav>
      </div>
    </section>
  );
}

/* 2. People: twelve large named portraits. */
export function GAPeople() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  return (
    <section aria-label={t("People Sagar has met")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="12 meetings" title="People He Has Met" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("Leaders from business, public life and film, photographed at events in India, Europe and the USA. Open any photo to see it in full, and use the arrows to go to the next one.")}</p>} />
      <ul className="gutter grid grid-flow-dense auto-rows-[17rem] grid-cols-2 gap-3 sm:auto-rows-[22rem] lg:auto-rows-[clamp(20rem,29vw,30rem)] lg:grid-cols-4 lg:gap-4">
        {people.map((p, i) => {
          const wide = p.w > p.h;
          return (
            <motion.li
              key={p.id}
              className={wide ? "col-span-2" : ""}
              initial={{ opacity: 0, y: reduced ? 0 : 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-6% 0px" }}
              transition={{ duration: 0.8, delay: reduced ? 0 : (i % 3) * 0.08, ease: EASE }}
            >
              <PhotoTile photo={p} album="people" big={wide} className="h-full" sizes={wide ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 60vw, 34vw"} />
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}

/* 3. The conclave: one screen-wide photo, changed from the strip below it. */
export function GAConclave() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const open = useOpenPhoto();
  const [i, setI] = useState(0);
  const p = conclave[i];
  const tall = p.h > p.w;
  return (
    <section aria-label={t("Global Entrepreneurs Conclave, Dubai")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Dubai, 2025" title="Global Entrepreneurs Conclave" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("Founders from different countries in one hall, talking about growth, trade and partnerships. For an owner from Maharashtra it is a chance to hear how people run similar businesses in other markets. Choose a photo below to see it large.")}</p>} />
      <div className="relative overflow-hidden bg-black text-paper">
        <div className="relative aspect-[4/3] sm:aspect-video lg:aspect-auto lg:h-[min(56vw,58svh)]">
          <AnimatePresence initial={false}>
            <motion.div key={p.id} className="absolute inset-0" initial={{ opacity: 0, scale: reduced ? 1 : 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.8, ease: EASE }}>
              {tall && <Image src={p.src} alt={`Blurred copy of the photo: ${p.title}`} fill sizes="20vw" className="scale-110 object-cover opacity-50 blur-2xl" />}
              <Image src={p.src} alt={`${p.title}. ${p.meta}`} fill sizes="100vw" quality={90} style={{ objectPosition: p.pos }} className={tall ? "object-contain" : "object-cover"} />
            </motion.div>
          </AnimatePresence>
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/70 to-transparent lg:h-3/4" />
        </div>
        <div className="gutter relative -mt-10 pb-6 lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:pb-8">
          <div className="flex items-end justify-between gap-4">
            <p aria-live="polite" className="font-display text-[clamp(2rem,5vw,4.8rem)] leading-[0.9] tracking-wide">
              {t(p.title)}
            </p>
            <button type="button" onClick={() => open("conclave", p.id)} aria-label={`${t("Open photo:")} ${t(p.title)}`} className="grid size-12 shrink-0 place-items-center rounded-full border border-white/40 bg-black/50 text-white transition hover:border-white hover:bg-black">
              <Expand className="size-5" aria-hidden />
            </button>
          </div>
          <div className="rail mt-4 flex gap-2 overflow-x-auto p-1 lg:mt-6 lg:grid lg:grid-cols-11 lg:overflow-visible">
            {conclave.map((c, k) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setI(k)}
                aria-pressed={k === i}
                aria-label={`${t("Show photo:")} ${t(c.title)}`}
                className={`relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-lg transition duration-300 lg:w-auto ${k === i ? "ring-2 ring-white" : "opacity-60 hover:opacity-100"}`}
              >
                <Image src={c.src} alt={`Small photo: ${c.title}`} fill sizes="160px" style={{ objectPosition: c.pos ?? "50% 20%" }} className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
