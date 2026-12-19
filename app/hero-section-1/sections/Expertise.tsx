"use client";

import { expertise } from "../../hero-section-2/sections/data";
import { Reveal, SectionTitle } from "./ui";
import { useLanguage } from "../../i18n";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Expertise() {
  const { t } = useLanguage();
  return (
    <section id="expertise" className="mx-auto max-w-[1560px] px-[clamp(20px,3.7vw,58px)] pt-16">
      <SectionTitle index="02" label={t("Expertise")} title={t("Four Roles")} />

      <div className="grid gap-4 md:grid-cols-2">
        {expertise.map((e, i) => (
          <Reveal key={e.number} delay={(i % 2) * 0.08}>
            <article className="group relative h-full overflow-hidden rounded-[4px] border border-white/10 bg-coal-2 p-7 sm:p-10">
              <span
                aria-hidden
                className="absolute inset-0 origin-bottom scale-y-0 bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000)] transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-y-100 motion-reduce:transition-none"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute -top-4 right-4 select-none font-display text-[clamp(6rem,11vw,9rem)] leading-none text-transparent transition-colors duration-500 [-webkit-text-stroke:1.5px_rgba(255,255,255,0.25)] group-hover:text-bone group-hover:[-webkit-text-stroke-color:white]"
              >
                {pad(e.number)}
              </span>

              <div className="relative">
                <p className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-crimson-2 transition-colors group-hover:text-bone">
                  <span className="inline-block size-2 bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000)] transition-colors group-hover:bg-white" />
                  {t("Role")} {pad(e.number)}
                </p>
                <h3 className="max-w-[70%] font-display text-[clamp(2.2rem,3.6vw,3.4rem)] uppercase leading-[0.95] text-bone">{t(e.title)}</h3>
                <p className="mt-5 text-lg font-semibold leading-snug text-bone">{t(e.description)}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-ash transition-colors group-hover:text-bone/85">{t(e.detail)}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {e.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 rounded-[4px] border border-crimson-2/60 px-3 py-1.5 text-xs font-semibold text-bone transition-colors group-hover:border-white/60"
                    >
                      <span className="inline-block size-1.5 bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000)] transition-colors group-hover:bg-white" />
                      {t(h)}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
