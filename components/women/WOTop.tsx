"use client";

import { photoAlt } from "@/lib/photo-alt";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ChevronDown, ChevronUp, RotateCcw } from "lucide-react";
import { EASE, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useDesktopLayout } from "@/components/home/fx";
import { useLanguage } from "@/app/i18n";
import { cake, hero, reasons } from "./data";

/* 1. Hero: a wall of five crafts. On desktop the middle one opens to the whole screen as you scroll. */
export function WOHero() {
  const reduced = useReducedMotionPref();
  const desktop = useDesktopLayout();
  const { lang, t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const linked = desktop && !reduced;
  const clip = useTransform(p, [0, 0.62], ["inset(11% 40.4% 0% 40.4% round 16px)", "inset(0% 0% 0% 0% round 0px)"]);
  const outLeft = useTransform(p, [0, 0.62], ["0%", "-115%"]);
  const outRight = useTransform(p, [0, 0.62], ["0%", "115%"]);
  const titleOpacity = useTransform(p, [0.12, 0.42], [1, 0]);
  const titleY = useTransform(p, [0.12, 0.42], [0, -60]);
  const endOpacity = useTransform(p, [0.6, 0.78], [0, 1]);
  const endY = useTransform(p, [0.6, 0.78], [50, 0]);
  const up = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 26 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: reduced ? 0 : d, ease: EASE } });
  const [a, b, c, d] = hero.sides;

  return (
    <section ref={ref} aria-labelledby="women-title" className="relative bg-[#07070a] text-paper lg:h-[215vh] lg:motion-reduce:h-[100svh]">
      <div className="relative isolate overflow-hidden pt-20 lg:sticky lg:top-0 lg:h-[100svh] lg:pt-0">
        <div aria-hidden className="grid h-[20rem] grid-cols-3 gap-2 px-2 sm:h-[27rem] lg:hidden">
          {[[a, b], null, [c, d]].map((col, k) =>
            col ? (
              <div key={k} className="grid grid-rows-2 gap-2">
                {col.map((s) => (
                  <div key={s.img} className="relative overflow-hidden rounded-xl">
                    <Image src={s.img} alt={photoAlt(s.img)} fill loading="eager" sizes="34vw" style={{ objectPosition: s.pos }} className="object-cover" />
                  </div>
                ))}
              </div>
            ) : (
              <div key={k} className="relative overflow-hidden rounded-xl">
                <Image src={hero.centre} alt={photoAlt(hero.centre)} fill loading="eager" sizes="80vw" className="object-cover object-[38%_50%]" />
              </div>
            ),
          )}
        </div>

        <div aria-hidden className="absolute inset-0 -z-10 hidden lg:block">
          {[
            { s: a, cls: "left-[0.6%] top-[19%]", x: outLeft },
            { s: b, cls: "left-[20.5%] top-[15%]", x: outLeft },
            { s: c, cls: "right-[20.5%] top-[15%]", x: outRight },
            { s: d, cls: "right-[0.6%] top-[19%]", x: outRight },
          ].map(({ s, cls, x }) => (
            <motion.div key={s.img} className={`absolute bottom-0 w-[18.9%] overflow-hidden rounded-t-2xl ${cls}`} style={linked ? { x } : undefined}>
              <div className="absolute inset-x-0" style={s === a ? { top: "-42%", height: "150%" } : { top: 0, height: "100%" }}>
                <Image src={s.img} alt={photoAlt(s.img)} fill sizes="50vw" style={{ objectPosition: s.pos }} className="object-cover" />
              </div>
            </motion.div>
          ))}
          <motion.div className="absolute inset-0" style={linked ? { clipPath: clip } : { clipPath: "inset(11% 40.4% 0% 40.4% round 16px)" }}>
            <Image src={hero.centre} alt={photoAlt(hero.centre)} fill sizes="100vw" quality={90} className="object-cover" />
          </motion.div>
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #07070a 16%, rgba(7,7,10,0.88) 36%, rgba(7,7,10,0.6) 50%, transparent 72%)" }} />
        </div>

        <motion.div style={linked ? { opacity: titleOpacity, y: titleY } : undefined} className="gutter relative pb-12 pt-6 lg:absolute lg:inset-x-0 lg:bottom-0 lg:pb-12 lg:pt-0">
          <motion.p {...up(0.1)} lang={lang} className="font-serif text-[clamp(1.4rem,2.5vw,2.4rem)] italic leading-tight text-[#ff3d5a]">
            {lang === "mr" ? hero.kickerMr : hero.kickerEn}
          </motion.p>
          <motion.h1 {...up(0.2)} id="women-title" className="hero-line mt-2 font-display text-[clamp(3.6rem,8.5vw,9.5rem)] lg:whitespace-nowrap uppercase leading-[0.82] tracking-[0.02em]">
            {t("Business Coach")} <span className="block lg:inline">{t("for Women")}</span>
          </motion.h1>
          <div className="mt-5 flex flex-col gap-6 lg:mt-6 lg:flex-row lg:items-center lg:justify-between">
            <motion.p {...up(0.3)} className="max-w-xl text-base leading-relaxed text-paper/90">
              {t(hero.sub)}
            </motion.p>
            <motion.div {...up(0.4)} className="flex flex-wrap gap-3">
              <Link href="/courses/business-1.0" className="sb-slide-btn inline-flex min-h-14 items-center gap-2 rounded-full px-7 text-sm font-bold text-white">
                {t("Start Business 1.0 for ₹999")} <ArrowRight className="size-4" aria-hidden />
              </Link>
              <a href="#earn" className="inline-flex min-h-14 items-center rounded-full border border-white/40 bg-black/40 px-7 text-sm font-bold text-paper transition hover:border-white">
                {t("Check your profit")}
              </a>
            </motion.div>
          </div>
        </motion.div>

        {linked && (
          <motion.p style={{ opacity: endOpacity, y: endY }} className="gutter pointer-events-none absolute inset-x-0 bottom-0 pb-16">
            <span className="block font-serif text-[clamp(1.8rem,3vw,3rem)] italic leading-tight text-[#ff3d5a]">{t("The food is already good.")}</span>
            <span className="block max-w-[19ch] font-display text-[clamp(2.4rem,6vw,5rem)] uppercase leading-[0.9] tracking-wide">{t("What is missing is the order of work.")}</span>
          </motion.p>
        )}
      </div>
    </section>
  );
}

/* 2. Four reasons: large lines over one photo. The photo follows the line you choose. */
export function WOReasons() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const [i, setI] = useState(0);
  return (
    <section aria-labelledby="reasons-title" className="relative isolate overflow-hidden bg-[#07070a] text-paper lg:flex lg:min-h-[100svh] lg:items-center">
      <div aria-hidden className="relative h-[19rem] sm:h-[26rem] lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:h-auto lg:w-[64%]">
        {reasons.map((r, k) => (
          <div key={r.title} className={`absolute inset-0 ${reduced ? "" : "transition-opacity duration-700"} ${k === i ? "opacity-100" : "opacity-0"}`}>
            <Image src={r.img} alt={photoAlt(r.img)} fill sizes="(max-width: 1024px) 96vw, 70vw" quality={90} style={{ objectPosition: r.pos }} className={`object-cover ${reduced ? "" : "transition-transform duration-[2.5s] ease-out"} ${k === i ? "scale-100" : "scale-110"}`} />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] to-transparent to-60% lg:bg-[linear-gradient(to_right,#07070a_2%,rgba(7,7,10,0.72)_34%,rgba(7,7,10,0.05)_80%)]" />
      </div>
      <div className="gutter relative w-full pb-14 lg:py-28">
        <h2 id="reasons-title" className="font-serif text-[clamp(1.7rem,3vw,2.9rem)] italic leading-tight text-[#ff3d5a]">{t("Good work, full days, little profit. Why?")}</h2>
        <ul className="mt-4 lg:mt-6 lg:max-w-[58%]">
          {reasons.map((r, k) => {
            const on = k === i;
            return (
              <li key={r.title} className="border-b border-white/15">
                <h3>
                  <button type="button" aria-expanded={on} aria-controls={`reason-${k}`} onClick={() => setI(k)} className={`block w-full py-3 text-left font-display text-[clamp(2.2rem,min(4.6vw,9vh),4.6rem)] uppercase leading-[0.9] tracking-wide transition-colors duration-300 lg:py-3.5 ${on ? "text-paper" : "text-[#75747a] hover:text-[#c4c1c0]"}`}>
                    {t(r.title)}
                  </button>
                </h3>
                <motion.div id={`reason-${k}`} inert={!on} className="overflow-hidden" initial={false} animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }} transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}>
                  <p className="max-w-lg text-base leading-relaxed text-paper/85">&ldquo;{t(r.says)}&rdquo;</p>
                  <p className="max-w-lg pb-6 pt-2 text-base font-bold leading-relaxed text-[#ff3d5a]">{t(r.fix)}</p>
                </motion.div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

const rupees = (n: number) => `₹${Math.round(Math.abs(n)).toLocaleString("en-IN")}`;
const LIMIT = 100000;

/* One number of the sum: type over it, or use the arrows. `sign` is what happens to it, shown on the edge between panels. */
function Panel({ id, label, hint, value, step, prefix, sign, edge, onChange }: { id: string; label: string; hint: string; value: number; step: number; prefix?: string; sign?: string; edge: string; onChange: (n: number) => void }) {
  const { t } = useLanguage();
  const set = (n: number) => onChange(Math.min(LIMIT, Math.max(0, n)));
  const btn = "grid h-11 w-11 place-items-center text-paper/80 transition hover:bg-crimson hover:text-white";
  return (
    <div className={`relative flex flex-col border-t-4 bg-black/60 p-4 backdrop-blur-md transition-colors focus-within:bg-black/85 sm:p-5 ${edge}`}>
      {sign && (
        <span aria-hidden className="absolute -left-5 top-1/2 z-10 hidden size-10 -translate-y-1/2 place-items-center rounded-full bg-paper font-display text-3xl leading-none text-[#0b0a0d] lg:grid">
          {sign}
        </span>
      )}
      <label htmlFor={id} className="text-base font-bold text-paper lg:pl-3">
        {t(label)}
        <span className="block text-sm font-normal text-haze">{t(hint)}</span>
      </label>
      <div className="mt-3 flex items-center justify-between gap-1 lg:pl-3">
        <span className="flex min-w-0 items-baseline font-display text-[clamp(2.4rem,3.6vw,3.6rem)] leading-none text-paper">
          {prefix}
          <input
            id={id}
            type="number"
            inputMode="decimal"
            min={0}
            max={LIMIT}
            step="any"
            value={value || ""}
            placeholder="0"
            onChange={(e) => set(Number(e.target.value) || 0)}
            className="w-full min-w-0 bg-transparent p-0 leading-none outline-none placeholder:text-paper [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
          />
        </span>
        <span className="flex shrink-0 flex-col overflow-hidden rounded-xl ring-1 ring-white/20">
          <button type="button" onClick={() => set(value + step)} aria-label={`${t("More:")} ${t(label)}`} className={btn}>
            <ChevronUp className="size-5" aria-hidden />
          </button>
          <button type="button" onClick={() => set(value - step)} aria-label={`${t("Less:")} ${t(label)}`} className={`${btn} border-t border-white/20`}>
            <ChevronDown className="size-5" aria-hidden />
          </button>
        </span>
      </div>
    </div>
  );
}

/* 3. The profit check: a candle-lit cake fills the screen, the answer stands over it and the sum runs along the bottom. Nothing is saved. */
export function WOEarn() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const [v, setV] = useState(cake);
  const set = (k: keyof typeof cake) => (n: number) => setV((o) => ({ ...o, [k]: n }));
  const full = v.material + v.hours * v.rate;
  const paper = v.price - v.material;
  const real = v.price - full;
  const example = (Object.keys(cake) as (keyof typeof cake)[]).every((k) => v[k] === cake[k]);
  const loss = real < 0;
  const [before, after] = t("Charge more than {full} to earn from this order.").split("{full}");

  return (
    <section aria-labelledby="earn-title" className="pt-16 lg:pt-24">
      <div className="relative isolate flex flex-col justify-between overflow-hidden bg-[#040303] text-paper lg:min-h-[100svh]">
        <motion.div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[25rem] [mask-image:linear-gradient(to_bottom,black_70%,transparent)] lg:inset-y-0 lg:left-auto lg:h-auto lg:w-[55%] lg:[mask-image:linear-gradient(to_right,transparent,black_35%)]" initial={{ scale: reduced ? 1 : 1.1 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 2.2, ease: EASE }}>
          <Image src="/images/women/candles.webp" alt="A chocolate birthday cake with lit candles" fill sizes="(max-width: 1024px) 96vw, 58vw" quality={90} className="object-cover object-[50%_100%]" />
        </motion.div>
        <div aria-hidden className="absolute inset-0 -z-10 transition-opacity duration-700" style={{ opacity: loss ? 1 : 0, background: "radial-gradient(80% 90% at 0% 40%, rgba(179,15,34,0.5), transparent 75%)" }} />
        <div aria-hidden className="absolute inset-0 -z-10 lg:hidden" style={{ background: "linear-gradient(to bottom, rgba(4,3,3,0.7) 0, transparent 9rem)" }} />
        <div aria-hidden className="absolute inset-0 -z-10 hidden lg:block" style={{ background: "linear-gradient(to top, #040303 6%, transparent 38%)" }} />

        <div className="gutter pt-10 lg:pt-16">
          <p className="mb-2 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-[#ff3d5a]">
            <span aria-hidden className="h-px w-8 bg-[#ff3d5a]" /> {t("Try it with your own order")}
          </p>
          <h2 id="earn-title" className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide">
            {t("What Do You Really Earn?")}
          </h2>
          <div className="mt-[13rem] lg:mt-7">
            <div aria-live="polite" aria-atomic="true">
              <p className="font-serif text-2xl italic leading-tight lg:text-3xl">{t(loss ? "You lose on this order" : real === 0 ? "You only break even" : "You really earn")}</p>
              <p className={`mt-1 font-display text-[clamp(6rem,min(13vw,25vh),11rem)] leading-[0.82] tracking-[0.02em] ${loss ? "text-[#ff3d5a]" : "text-paper"}`}>
                {loss && "-"}
                {rupees(real)}
              </p>
            </div>
            <p className="mt-4 max-w-md text-base leading-relaxed text-paper/90">
              {loss && paper > 0 && `${t("On paper it looks like {paper} profit. Then you count your own time.").replace("{paper}", rupees(paper))} `}
              {before}
              <strong className="text-paper">{rupees(full)}</strong>
              {after}
            </p>
          </div>
        </div>

        <div className="gutter pb-10 pt-7 lg:pb-9 lg:pt-6">
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            <Panel id="wo-price" label="Your price" hint="For one order" prefix="₹" step={50} value={v.price} edge="border-paper" onChange={set("price")} />
            <Panel id="wo-material" label="Materials" hint="Food, gas, box or cloth" prefix="₹" step={10} sign="−" value={v.material} edge="border-[#d9b46a]" onChange={set("material")} />
            <Panel id="wo-hours" label="Your hours" hint="Start to finish" step={0.5} sign="−" value={v.hours} edge="border-crimson" onChange={set("hours")} />
            <Panel id="wo-rate" label="Your hour is worth" hint="If someone paid you" prefix="₹" step={10} sign="×" value={v.rate} edge="border-crimson" onChange={set("rate")} />
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            {example ? (
              <p className="text-base text-haze">{t("Example: a 1 kg home-baked cake, in round numbers. Put in your own.")}</p>
            ) : (
              <button type="button" onClick={() => setV(cake)} className="inline-flex min-h-11 items-center gap-2 text-base font-bold underline decoration-white/50 underline-offset-4 hover:decoration-white">
                <RotateCcw className="size-4" aria-hidden /> {t("Back to the cake example")}
              </button>
            )}
            <Link href="/courses/business-1.0" className="sb-slide-btn inline-flex min-h-14 items-center gap-2 rounded-full px-7 text-sm font-bold text-white">
              {t("Learn to set your price")} <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
