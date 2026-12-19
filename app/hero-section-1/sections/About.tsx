"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { animate, useInView, useReducedMotion } from "motion/react";
import { about } from "../../hero-section-2/sections/data";
import { Reveal, SectionTitle } from "./ui";
import { useLanguage } from "../../i18n";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduced) return;
    const c = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = Math.round(v).toLocaleString("en-IN")),
    });
    return () => c.stop();
  }, [inView, reduced, value]);

  return (
    <span className="font-display text-[clamp(2rem,5vw,4.4rem)] leading-none text-bone">
      <span ref={ref}>{value.toLocaleString("en-IN")}</span>
      <span className="text-crimson-2">{suffix}</span>
    </span>
  );
}

export default function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="mx-auto max-w-[1560px] px-[clamp(20px,3.7vw,58px)] pt-16">
      <SectionTitle index="01" label={t("About")} script={t("Meet")} title={t("Sagar Babar")} />

      <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-[560px] pl-8 pt-8 lg:mx-0">
          <div aria-hidden className="absolute bottom-8 left-0 right-8 top-0 rounded-[4px] bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000)]" />
          <div className="relative aspect-[641/486] overflow-hidden rounded-[4px] ring-1 ring-white/10">
            <Image src={about.image.src} alt={about.image.alt} fill sizes="(max-width: 1024px) 90vw, 560px" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
          <span className="absolute -left-1 bottom-24 origin-bottom-left -rotate-90 whitespace-nowrap text-[13px] font-bold uppercase tracking-[0.3em] text-bone">
            {t(about.badge.sub.replace(" - ", " · "))}
          </span>
        </Reveal>

        <div>
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className={`mb-5 leading-relaxed ${i === 0 ? "text-[clamp(1.15rem,1.6vw,1.4rem)] font-semibold text-bone" : "text-[17px] text-ash"}`}>{t(p)}</p>
            </Reveal>
          ))}

          <Reveal delay={0.16}>
            <blockquote className="relative my-10 border-l-2 border-crimson-2 pl-6">
              <p className="font-brush text-[clamp(1.6rem,2.6vw,2.3rem)] leading-snug text-bone">
                <span className="text-crimson-2">&ldquo;</span>
                {t(about.quote)}
                <span className="text-crimson-2">&rdquo;</span>
              </p>
              <footer className="mt-3 text-[13px] font-bold uppercase tracking-[0.22em] text-ash">{t(about.quoteBy)}</footer>
            </blockquote>
          </Reveal>

          <Reveal delay={0.24}>
            <dl className="grid grid-cols-3 border-t border-white/10">
              {about.counters.map((c, i) => (
                <div key={c.label} className={`pt-6 ${i > 0 ? "border-l border-white/10 pl-5 sm:pl-8" : ""}`}>
                  <dd>
                    <Counter value={c.value} suffix={c.suffix} />
                  </dd>
                  <dt className="mt-2 text-[11px] font-bold uppercase tracking-[0.2em] text-ash sm:text-xs">{t(c.label)}</dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
