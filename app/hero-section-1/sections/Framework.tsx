"use client";

import Link from "next/link";
import { courses, framework } from "../../hero-section-2/sections/data";
import { Reveal } from "./ui";
import { useLanguage } from "../../i18n";

export default function Framework() {
  const { t } = useLanguage();
  return (
    <section id="framework" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000),linear-gradient(160deg,#7a0f21_0%,#450814_50%,#2a060e_100%)]"
      />

      <div className="relative mx-auto grid max-w-[1560px] grid-cols-[minmax(0,1fr)] gap-14 px-[clamp(20px,3.7vw,58px)] py-24 sm:py-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
        <Reveal>
          <p className="mb-5 flex flex-wrap items-center gap-3 text-[13px] font-bold uppercase tracking-[0.22em] text-crimson-2">
            <span className="inline-block size-2 bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000)]" />
            07 <span className="text-bone/30">/</span> {t("Featured Framework")}
          </p>
          <h2 className="font-display text-[clamp(2.7rem,6.4vw,5.7rem)] uppercase leading-[0.95] text-white">
            {t("Sagar Babar Course")}
            <span aria-hidden className="ml-[0.04em] inline-block size-[0.17em] bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000)] align-baseline" />
          </h2>
          <p className="mt-7 max-w-xl font-body text-[clamp(1.1rem,1.6vw,1.4rem)] leading-relaxed text-white/80">{t(framework.description)}</p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Link
              href={framework.cta.href}
              className="group inline-flex h-14 items-center gap-6 rounded-[4px] bg-white px-7 text-[17px] font-bold text-black transition hover:-translate-y-0.5 hover:bg-[#ff3d5a]"
            >
              {t(framework.cta.label)}
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <p className="text-[13px] font-bold uppercase tracking-[0.16em] text-white/70">
              {courses.length} {t("courses")} · {t("Taught in simple Marathi")} · {t("Online")}
            </p>
          </div>
        </Reveal>

        <ol className="self-center border-t border-white/10">
          {framework.pillars.map((p, i) => (
            <Reveal key={p.title} delay={0.1 + i * 0.1}>
              <li className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-white/10 py-6 sm:py-8">
                <span className="flex items-baseline gap-5">
                  <span className="font-display text-xl text-white/40 sm:text-2xl">0{i + 1}</span>
                  <span className="font-display text-[clamp(2.2rem,5vw,4.5rem)] uppercase leading-[0.95] text-white transition-colors group-hover:text-crimson-2">
                    {t(p.title)}
                  </span>
                </span>
                <span className="shrink-0 text-[12px] font-bold uppercase tracking-[0.24em] text-white/60">{t(p.sub)}</span>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
