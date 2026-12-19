"use client";

import { GraduationCap, Landmark, Store, type LucideIcon } from "lucide-react";
import { audience, audienceIntro } from "../../hero-section-2/sections/data";
import { Reveal, SectionTitle } from "./ui";
import { useLanguage } from "../../i18n";

const icons: LucideIcon[] = [GraduationCap, Store, Landmark];

export default function Audience() {
  const { t } = useLanguage();
  return (
    <section id="audience" className="mx-auto max-w-[1560px] px-[clamp(20px,3.7vw,58px)] pt-16">
      <SectionTitle index="06" label={t("Who I Work With")} title={t("Three Pathways")} aside={<p className="max-w-sm text-ash">{t(audienceIntro)}</p>} />

      <div className="grid border-y border-white/10 lg:grid-cols-3">
        {audience.map((a, i) => {
          const Icon = icons[i];
          return (
            <Reveal key={a.title} delay={i * 0.1} className={`${i > 0 ? "border-t border-white/10 lg:border-l lg:border-t-0" : ""}`}>
              <article className="group relative flex h-full min-h-[460px] flex-col px-2 py-10 transition-colors duration-500 hover:bg-coal-2 sm:px-8 lg:py-12">
                <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000)] transition-transform duration-500 ease-out group-hover:scale-x-100" />

                <div className="flex items-start justify-between">
                  <span className="font-display text-[clamp(4rem,7vw,6rem)] leading-none text-crimson-2">0{i + 1}</span>
                  <span className="grid size-14 place-items-center rounded-[4px] bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000)] text-bone">
                    <Icon className="size-6" strokeWidth={1.8} />
                  </span>
                </div>

                <h3 className="mt-8 font-display text-[clamp(1.9rem,2.6vw,2.5rem)] uppercase leading-[0.98] text-bone">{t(a.title)}</h3>
                <p className="mt-3 -rotate-2 origin-left font-brush text-[1.45rem] leading-tight text-crimson-2">{t(a.tagline)}</p>

                <div className="mt-auto pt-10">
                  <p className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-bone/50">
                    <span aria-hidden className="size-1.5 bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000)]" />
                    {t("Approach")}
                  </p>
                  <p className="text-[15px] leading-relaxed text-bone/85">{t(a.approach)}</p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
