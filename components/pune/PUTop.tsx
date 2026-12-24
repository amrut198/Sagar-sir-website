"use client";

import { useLanguage } from "@/app/i18n";
import Breadcrumb from "@/components/shared/Breadcrumb";
import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { animate, motion, useInView } from "motion/react";
import { ArrowRight, Coffee, Factory, House, Store, type LucideIcon } from "lucide-react";
import { crimson, ember, gold, rose, silver, type Palette } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { areas, cafe, hero } from "./data";

/* 1. Hero: a tall arch, like a city gate, with Sagar at his window inside it. The title stands on both sides and Pune's localities run below. */
export function PUHero() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const fade = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: reduced ? 0 : d, ease: EASE } });
  const word = (d: number, x: number) => ({ initial: { opacity: 0, x: reduced ? 0 : x }, animate: { opacity: 1, x: 0 }, transition: { duration: 1, delay: reduced ? 0 : d, ease: EASE } });
  const left = t("Business|coach").split("|");
  const right = t("in|Pune").split("|");
  const big = "block font-display uppercase leading-[0.83] tracking-wide text-bone";

  return (
    <section aria-labelledby="pune-title" className="relative isolate overflow-hidden pt-24 lg:flex lg:min-h-[100svh] lg:flex-col lg:pt-28">
      <div aria-hidden className="absolute inset-0 -z-10 hidden bg-[radial-gradient(42%_60%_at_50%_55%,rgba(229,19,43,0.26),transparent_72%)] lg:block" />
      <Breadcrumb parent={{ name: "Business Coach", path: "/business-coach" }} here="Pune" className="gutter relative z-10 mb-3" />
      <h1 id="pune-title" className="sr-only">
        {t("Business Coach in Pune")} {t(hero.accent)}
      </h1>

      <div className="gutter grid grid-cols-1 lg:flex-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)_minmax(0,1fr)] lg:gap-10 xl:gap-14">
        <motion.div
          className="relative order-1 mx-auto h-[25rem] w-[17.5rem] overflow-hidden rounded-t-full bg-ink-2 ring-1 ring-white/20 sm:h-[32rem] sm:w-[23rem] lg:order-2 lg:h-full lg:min-h-[32rem] lg:w-full"
          initial={{ clipPath: reduced ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.2, ease: EASE }}
        >
          <motion.div className="absolute inset-0" initial={{ scale: reduced ? 1 : 1.18 }} animate={{ scale: 1 }} transition={{ duration: reduced ? 0 : 5, ease: [0.16, 1, 0.3, 1] }}>
            <Image src="/images/sagar-lounge.webp" alt="Sagar Babar in his office, with the city behind him" fill priority sizes="(max-width: 1024px) 115vw, 80vw" quality={90} className="object-cover object-[20%_50%]" />
          </motion.div>
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/70 to-transparent" />
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-2 bg-crimson" />
        </motion.div>

        <div aria-hidden className="order-2 mt-7 text-center lg:hidden">
          <motion.p {...fade(0.3)} className={`${big} hero-line text-[clamp(4rem,19vw,7rem)]`}>
            {t("Business coach in Pune")}
          </motion.p>
          <motion.p {...fade(0.4)} className="mt-4 font-serif text-[1.65rem] italic leading-tight text-crimson-2">
            {t(hero.accent)}
          </motion.p>
        </div>

        <div className="order-3 mt-5 text-center lg:order-1 lg:mt-0 lg:flex lg:flex-col lg:justify-center lg:text-right">
          <motion.p {...word(0.35, -70)} aria-hidden className={`${big} hero-line hidden text-[min(8.1vw,10rem)] lg:block`}>
            {left[0]}
            <br />
            {left[1]}
          </motion.p>
          <motion.p {...fade(0.6)} className="mx-auto max-w-md text-base leading-relaxed text-bone/85 lg:ml-auto lg:mr-0 lg:mt-7 lg:max-w-[23rem]">
            {t(hero.sub)}
          </motion.p>
        </div>

        <div className="order-4 mt-7 lg:order-3 lg:mt-0 lg:flex lg:flex-col lg:justify-center">
          <motion.p {...word(0.35, 70)} aria-hidden className={`${big} hero-line hidden text-[min(8.1vw,10rem)] lg:block`}>
            {right[0]}
            <br />
            {right[1]}
          </motion.p>
          <motion.p {...fade(0.6)} aria-hidden className="mt-6 hidden max-w-[22rem] font-serif text-[1.9rem] italic leading-[1.1] text-crimson-2 lg:block">
            {t(hero.accent)}
          </motion.p>
          <motion.div {...fade(0.7)} className="flex flex-col items-center gap-3 lg:mt-7 lg:items-start">
            <Link href="/mentorship" className="sb-slide-btn inline-flex min-h-14 items-center gap-2 rounded-full px-7 text-sm font-bold text-white">
              {t("Apply for mentorship")} <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link href="/courses/business-1.0" className="inline-flex min-h-11 items-center text-sm font-bold text-bone underline decoration-veil/40 underline-offset-4 hover:decoration-bone">
              {t("Or start with Business 1.0, ₹999")}
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.div {...fade(0.9)} className="mt-10 overflow-hidden border-y border-veil/15 py-4 lg:mt-0">
        <p className="sr-only">{t("For owners across Pune:")} {hero.places.map(t).join(", ")}.</p>
        <div aria-hidden className="flex w-max">
          {[0, 1].map((n) => (
            <motion.div key={n} className="flex shrink-0 items-center" animate={reduced ? undefined : { x: ["0%", "-100%"] }} transition={{ duration: 50, repeat: Infinity, ease: "linear" }}>
              {hero.places.map((p) => (
                <span key={p} className="flex items-center whitespace-nowrap font-display text-3xl leading-none tracking-wide text-bone/80">
                  {t(p)}
                  <span className="mx-6 size-2 rounded-full bg-crimson" />
                </span>
              ))}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/* 2. Which Pune: four large poster tiles, in the style of the Growth page's What You Get. */
const areaLook: { palette: Palette; icon: LucideIcon; span: string }[] = [
  { palette: gold, icon: Store, span: "lg:col-span-7" },
  { palette: crimson, icon: Coffee, span: "lg:col-span-5" },
  { palette: silver, icon: Factory, span: "lg:col-span-5" },
  { palette: rose, icon: House, span: "lg:col-span-7" },
];

export function PUAreas() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Pune by area")} className="pt-24">
      <SectionHeading kicker="One city, four businesses" title="Which Pune Do You Work In?" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("A Laxmi Road saree shop and a Chakan supplier need different help.")}</p>} />
      <ul className="gutter grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
        {areas.map((a, k) => {
          const { palette, icon: Icon, span } = areaLook[k];
          return (
            <motion.li key={a.id} {...rise((k % 2) * 0.1, 50)} className={`group relative flex min-h-[23rem] flex-col justify-end overflow-hidden rounded-3xl p-6 ring-1 ring-white/10 transition-shadow duration-500 hover:ring-white/30 sm:p-8 ${span}`}>
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                <PosterBackdrop palette={palette}>
                  <Icon aria-hidden className="absolute -right-8 -top-10 size-64 text-white/[0.09] transition-transform duration-700 group-hover:-rotate-6" strokeWidth={1} />
                </PosterBackdrop>
              </div>
              <p className="relative text-base font-bold text-paper">{t(a.places)}</p>
              <h3 className="relative mt-2 font-display text-[clamp(3.4rem,6.4vw,6.2rem)] leading-[0.85] tracking-wide text-paper">{t(a.title)}</h3>
              <p className="relative mt-4 max-w-lg text-base leading-relaxed text-paper/90 sm:text-lg">{t(a.text)}</p>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}

/* 3. The Baner café: three rising cards with one giant number each, stepped like the home page's 3 Pathways. */
function Count({ n, prefix, on }: { n: number; prefix: string; on: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotionPref();
  const show = (v: number) => prefix + Math.round(v).toLocaleString("en-IN");
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || !on) return;
    const c = animate(0, n, { duration: 1.5, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => void (el.textContent = show(v)) });
    return () => {
      c.stop();
      el.textContent = show(n);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on, n, reduced]);
  return (
    <span ref={ref} className="tabular-nums">
      {show(n)}
    </span>
  );
}

const cafeLook = [
  { palette: silver, h: "lg:h-[25rem]" },
  { palette: ember, h: "lg:h-[29rem]" },
  { palette: crimson, h: "lg:h-[33rem]" },
];

export function PUCafe() {
  const { t } = useLanguage();
  const { reduced } = useRise();
  const ref = useRef<HTMLOListElement>(null);
  const on = useInView(ref, { once: true, amount: 0.3 });
  return (
    <section id="cafe" aria-label={t("A Baner café, worked out")} className="scroll-mt-20 pt-24">
      <SectionHeading kicker="A made-up café, real thinking" title="Does a Baner Café Cover Its Rent?" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Rent ₹1,20,000. A busy evening crowd. Here is the sum most owners never do.")}</p>} />
      <ol ref={ref} className="gutter grid grid-cols-1 gap-3 lg:grid-cols-3 lg:items-end lg:gap-4">
        {cafe.map((c, k) => (
          <motion.li
            key={c.label}
            className={`relative flex min-h-[20rem] flex-col justify-end overflow-hidden rounded-3xl p-6 ring-1 ring-white/10 sm:p-8 ${cafeLook[k].h}`}
            initial={{ opacity: 0, y: reduced ? 0 : 110 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-6% 0px" }}
            transition={{ duration: 0.9, delay: reduced ? 0 : k * 0.16, ease: EASE }}
          >
            <PosterBackdrop palette={cafeLook[k].palette} />
            <p className={`relative font-display leading-[0.8] tracking-wide text-paper ${k === 2 ? "text-[clamp(9rem,17vw,15.5rem)]" : "text-[clamp(5rem,7.4vw,7rem)]"}`}>
              <Count n={c.n} prefix={c.prefix} on={on} />
            </p>
            <p className="relative mt-4 text-xl font-bold leading-tight text-paper">{t(c.label)}</p>
            <p className="relative mt-3 text-base leading-relaxed text-paper/85">{t(c.text)}</p>
          </motion.li>
        ))}
      </ol>
      <div className="gutter mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link href="/courses/business-1.0" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-6 text-sm font-bold text-white transition hover:bg-[#c41024]">
          {t("Learn to do this for my shop")} <ArrowRight className="size-4" aria-hidden />
        </Link>
        <p className="text-base text-mist">{t("The cash-flow sheet comes with Business 1.0, ₹999.")}</p>
      </div>
    </section>
  );
}

export const punePalettes = [crimson, gold, ember, rose, silver];
