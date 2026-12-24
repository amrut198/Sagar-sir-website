"use client";

import { photoAlt } from "@/lib/photo-alt";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown, Pause, Play, Plus } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { crimson, ember, gold, type Palette } from "@/components/home/sections/data";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { ideas, situations } from "./data";

const deck = [
  { k: "Tiffin Service", img: "/images/women/tiffin.webp", pos: "38% 50%" },
  { k: "Home Bakery", img: "/images/women/cake.webp", pos: "50% 50%" },
  { k: "Masala Making", img: "/images/women/spoon.webp", pos: "42% 50%" },
  { k: "Hotel", img: "/images/women/thali.webp", pos: "72% 50%" },
  { k: "Repair Service", img: "/images/msme/grinder.webp", pos: "50% 50%" },
].map((d) => ({ ...d, idea: ideas.find((i) => i.k === d.k)! }));

/* 1. Hero: the layout of the courses page. The text is on the left, and a fan of tall idea posters is on the right. The front poster changes every few seconds, or when one is chosen. */
export function BIHero() {
  const reduced = useReducedMotionPref();
  const { lang, t } = useLanguage();
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(true);
  const run = playing && !reduced;
  const rise = (delay: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });

  useEffect(() => {
    if (!run) return;
    const id = window.setTimeout(() => setAt((v) => (v + 1) % deck.length), 4500);
    return () => window.clearTimeout(id);
  }, [run, at]);

  return (
    <section aria-labelledby="bi-title" className="relative isolate overflow-hidden pb-4 pt-28 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-8 lg:pt-24">
      <div className="gutter grid w-full items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)] lg:gap-14">
        <div>
          <motion.p {...rise(0)} lang={lang} className="flex items-center gap-3 text-base font-semibold text-crimson-2">
            <span aria-hidden className="h-px w-8 shrink-0 bg-crimson-2" />
            {lang === "mr" ? "व्यवसाय कल्पना" : t("15 ideas, with costs and risks")}
          </motion.p>
          <motion.h1 {...rise(0.08)} id="bi-title" className="mt-5 font-display text-[clamp(3.6rem,7.6vw,7rem)] leading-[0.88] tracking-wide text-bone">
            {t("Business Ideas")} <span className="block">{t("in Marathi")}</span> <span className="mt-2 block text-balance font-serif text-[0.52em] normal-case italic leading-[1.06] tracking-normal text-crimson-2">{t("with the parts other lists leave out")}</span>
          </motion.h1>
          <motion.p {...rise(0.16)} className="mt-6 max-w-xl text-base leading-relaxed text-bone/85 sm:text-lg">
            {t("You will not read “earn ₹50,000 a month” here. Find an idea that fits your money, your town and your free hours, and test it before you spend.")}
          </motion.p>
          <motion.div {...rise(0.24)} className="mt-7 flex flex-wrap gap-3">
            <a href="#ideas" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep">
              {t("FIND MY IDEA")} <ArrowDown className="size-4" aria-hidden />
            </a>
            <a href="#the-work" className="inline-flex min-h-12 items-center rounded-full border border-veil/25 px-7 text-sm font-bold tracking-[0.12em] text-bone transition hover:border-bone">
              {t("TEST AN IDEA")}
            </a>
          </motion.div>
        </div>

        <motion.div {...rise(0.2)} className="mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative mx-auto aspect-[4/5] w-[84%] lg:aspect-auto lg:h-[min(35rem,68svh)] lg:w-[68%]">
            {deck.map((d, i) => {
              const off = (i - at + deck.length) % deck.length;
              const side = off === 1 ? 1 : off === deck.length - 1 ? -1 : 0;
              const front = off === 0;
              return (
                <motion.article
                  key={d.k}
                  aria-hidden={!front}
                  className="absolute inset-0 overflow-hidden rounded-2xl bg-[#0b0a0d] text-paper ring-1 ring-white/15"
                  style={{ zIndex: front ? 3 : side ? 2 : 1 }}
                  initial={false}
                  animate={{ x: `${side * 21}%`, rotate: side * 7, scale: front ? 1 : 0.9, opacity: front || side ? 1 : 0 }}
                  transition={{ duration: reduced ? 0 : 0.9, ease: EASE }}
                >
                  <Image src={d.img} alt={photoAlt(d.img)} fill preload={i === 0} loading={i === 0 ? undefined : "eager"} sizes="(max-width: 1024px) 96vw, 60vw" quality={90} style={{ objectPosition: d.pos }} className="object-cover" />
                  <span aria-hidden className={`absolute inset-0 transition-opacity duration-700 ${front ? "bg-gradient-to-t from-[#07070a] from-12% via-[#07070a]/75 via-36% to-transparent to-62%" : "bg-[#07070a]/45"}`} />
                  <div className={`absolute inset-x-0 bottom-0 p-5 transition-opacity duration-500 sm:p-7 ${front ? "opacity-100" : "opacity-0"}`}>
                    <h2 className="font-display text-[clamp(2.6rem,4vw,3.6rem)] leading-[0.9] tracking-wide">{t(d.idea.k)}</h2>
                    <p className="mt-2 text-base leading-snug text-paper/90">{t(d.idea.v)}</p>
                    <p className="mt-3 border-t border-white/30 pt-3 text-base font-semibold leading-snug"><span className="text-[#ff8a9b]">{t("The hard part:")} </span>{t(d.idea.hard)}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
          <div className="mt-7 flex items-center justify-center gap-2.5 lg:mt-8">
            {deck.map((d, i) => (
              <button key={d.k} type="button" aria-label={t("Show {name}").replace("{name}", t(d.k))} aria-pressed={i === at} onClick={() => { setAt(i); setPlaying(false); }} className={`relative size-12 overflow-hidden rounded-lg ring-2 transition ${i === at ? "ring-crimson" : "opacity-60 ring-transparent hover:opacity-100"}`}>
                <Image src={d.img} alt={photoAlt(d.img)} fill sizes="96px" style={{ objectPosition: d.pos }} className="object-cover" />
              </button>
            ))}
            {!reduced && (
              <button type="button" onClick={() => setPlaying((v) => !v)} aria-label={t(playing ? "Pause the posters" : "Play the posters")} className="ml-1 grid size-12 place-items-center rounded-full border border-veil/30 text-bone transition hover:border-bone">
                {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* 2. Situations: the large opening rows of the home page's Multi-Dimensional Expertise. The open row fills with crimson and shows his photo with one tip, and the four ideas that fit. */
export function BIFit() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const [open, setOpen] = useState(0);
  return (
    <section aria-label={t("Find a business idea by your situation")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Open the line that sounds like you" title="Which Idea Fits Your Life?" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Four ideas for each situation, and the hard part of every one. Read the hard part first. If you can live with it, the idea deserves a test.")}</p>} />
      <ol className="gutter">
        {situations.map((s, i) => {
          const on = open === i;
          return (
            <motion.li key={s.k} className="border-t border-veil/15 last:border-b" initial={{ opacity: 0, y: reduced ? 0 : 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-4% 0px" }} transition={{ duration: 0.7, ease: EASE }}>
              <h3>
                <button type="button" aria-expanded={on} aria-controls={`bi-fit-${i}`} onClick={() => setOpen(on ? -1 : i)} className="group flex w-full items-center gap-4 py-4 text-left sm:gap-8 lg:py-5">
                  <span className={`relative block min-w-0 flex-1 font-display text-[clamp(2.2rem,5vw,4rem)] leading-[0.92] tracking-wide transition-opacity ${on ? "" : "opacity-75 group-hover:opacity-100"}`}>
                    <span className="text-outline block" style={{ WebkitTextStrokeColor: "color-mix(in oklab, var(--bone) 70%, transparent)" }}>{t(s.k)}</span>
                    <motion.span aria-hidden className="absolute inset-0 block text-crimson-2" initial={false} animate={{ clipPath: on ? "inset(-20% 0% -20% 0%)" : "inset(-20% 100% -20% 0%)" }} transition={{ duration: reduced ? 0 : 0.6, ease: EASE }}>{t(s.k)}</motion.span>
                  </span>
                  <span aria-hidden className={`grid size-11 shrink-0 place-items-center rounded-full border transition duration-500 lg:size-12 ${on ? "rotate-45 border-crimson bg-crimson text-white" : "border-veil/30 text-bone group-hover:border-bone"}`}>
                    <Plus className="size-5" />
                  </span>
                </button>
              </h3>
              <div id={`bi-fit-${i}`} className={`grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-out motion-reduce:transition-none ${on ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <div className="mb-7 grid overflow-hidden rounded-2xl ring-1 ring-veil/10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
                    <div className="relative isolate h-72 sm:h-96 lg:h-auto">
                      <Image src={s.img} alt={photoAlt(s.img)} fill sizes="(max-width: 1024px) 96vw, 40vw" quality={90} style={{ objectPosition: s.pos }} className="-z-20 object-cover" />
                      <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a]/95 from-10% via-[#07070a]/60 via-32% to-transparent to-58%" />
                      <p className="absolute inset-x-5 bottom-5 text-lg font-semibold leading-snug text-paper sm:inset-x-6 sm:bottom-6">{t(s.note)}</p>
                    </div>
                    <ul className="grid gap-px bg-veil/10 sm:grid-cols-2">
                      {s.picks.map((name) => {
                        const d = ideas.find((x) => x.k === name)!;
                        return (
                          <li key={name} className="flex flex-col bg-ink-2 p-5 sm:p-7">
                            <h4 className="font-display text-[clamp(2rem,2.6vw,2.5rem)] leading-[0.94] tracking-wide text-bone">{t(d.k)}</h4>
                            <p className="mt-2 text-base leading-relaxed text-mist">{t(d.v)}</p>
                            <p className="mt-auto pt-4 text-base font-semibold leading-snug text-bone"><span className="text-crimson-2">{t("The hard part:")} </span>{t(d.hard)}</p>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}

/* 3. Check 1: his photo at the desk across one wide panel, with three daily routines on its dark side. */
export function BIWork() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Check 1: do you understand the work")} className="pt-24 lg:pt-36">
      <SectionHeading kicker="Check 1 of 6" title="Do You Know the Work, or Only the Profit?" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Most people choose an idea because somebody they know did well with it. That is a good reason to look at it, and a poor reason to pay for it. Every business has a daily routine that outsiders do not see.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0b0a0d] text-paper">
          <div className="relative h-72 sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:h-auto lg:w-[64%]">
            <Image src="/images/course-s4.webp" alt="Sagar Babar in a yellow T-shirt at his desk in the evening" fill sizes="(max-width: 1024px) 144vw, 100vw" quality={90} className="object-cover object-[62%_25%]" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0b0a0d] to-transparent to-40% lg:bg-gradient-to-r lg:to-55%" />
          </div>
          <div className="px-6 pb-8 sm:px-9 lg:w-[52%] lg:py-12 lg:pl-12 lg:pr-0">
            <dl>
              {[
                { t: "6 am", k: "Tiffin service", v: "The gas is on before the house is awake. Every day, and also on the Sunday when one customer has guests." },
                { t: "12 hours", k: "Kirana store", v: "Standing at the counter, and writing the credit register each time somebody says “tomorrow”." },
                { t: "365 days", k: "Dairy", v: "The animals are milked on Diwali too. Somebody has to be there if you want to attend a wedding." },
              ].map((r) => (
                <div key={r.k} className="border-t border-white/20 py-5 first:border-t-0 first:pt-0 last:pb-0">
                  <dt><span className="block font-display text-[clamp(2.8rem,4.4vw,3.8rem)] leading-none tracking-wide text-[#ff3d5a]">{t(r.t)}</span><span className="mt-1 block text-lg font-semibold">{t(r.k)}</span></dt>
                  <dd className="mt-1 text-base leading-relaxed text-paper/85">{t(r.v)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("If you have never done the work, do it for two weeks first.")}</span> {t("Help in a similar business, or sit in one and watch. You will learn the hours, the headaches and the customers faster than from any video.")}</p>
      </motion.div>
    </section>
  );
}

const tests: { n: string; k: string; v: string; palette: Palette }[] = [
  { n: "3", k: "Shops Like Yours, as a Customer", v: "Count all of them within two kilometres, and buy something from three. Note the prices, the busy hours, and what people complain about.", palette: crimson },
  { n: "20", k: "People Who Could Buy", v: "Ask what they buy now, from where, what they pay, and what annoys them. Do not tell them your idea until the end.", palette: ember },
  { n: "5", k: "Orders, Paid in Advance", v: "Sell a small first batch before you buy any equipment. Five to ten orders from people who are not your relatives.", palette: gold },
];

/* 4. Check 2: the How I Help cards of the home page. The outlined number is how many to do. */
export function BIDemand() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section aria-label={t("Check 2: is there demand where you are")} className="pt-24 lg:pt-36">
      <SectionHeading kicker="Check 2 of 6" title="Will Your Own Lane Buy It?" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Demand is local. An idea that works near a college in Pune may not work in a quiet lane of Latur. This test costs you two weeks and a few hundred rupees.")}</p>} />
      <ol className="gutter grid gap-6 lg:grid-cols-[1fr_1.25fr_1fr] lg:gap-4">
        {tests.map((c, i) => (
          <motion.li key={c.k} className="group relative flex h-[23rem] items-end" initial={{ opacity: 0, x: reduced ? 0 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-5% 0px" }} transition={{ duration: 0.7, delay: reduced ? 0 : i * 0.1, ease: EASE }}>
            <span aria-hidden className="text-outline -mr-7 shrink-0 select-none font-display leading-[0.78] transition duration-500 [font-size:clamp(12rem,20vw,19rem)] group-hover:[-webkit-text-stroke-color:rgba(255,61,90,0.85)]">{c.n}</span>
            <div className="relative z-10 h-[90%] min-w-0 flex-1 overflow-hidden rounded-lg ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-white/30">
              <PosterBackdrop palette={c.palette} />
              <div className="absolute inset-0 flex flex-col justify-end p-5 text-paper">
                <h3 className="font-display text-[2rem] leading-[0.92] tracking-wide sm:text-[2.2rem]"><span className="sr-only">{c.n} </span>{t(c.k)}</h3>
                <p className="mt-2.5 text-base leading-snug text-paper/90">{t(c.v)}</p>
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
      <motion.p {...rise()} className="gutter mt-7 text-base leading-relaxed text-mist"><span className="block max-w-3xl"><span className="font-semibold text-bone">{t("Nobody paid before you opened?")}</span> {t("Think hard before you open. It is much cheaper to change the idea now than to change it with a shop full of stock.")}</span></motion.p>
    </section>
  );
}
