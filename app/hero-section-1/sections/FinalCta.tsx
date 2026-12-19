"use client";

import { ArrowUpRight } from "lucide-react";
import { ACCESS_URL, footer } from "../../hero-section-2/sections/data";
import { Dot, GhostButton, RedButton, Reveal } from "./ui";
import { useLanguage } from "../../i18n";

export default function FinalCta() {
  const { t } = useLanguage();
  return (
    <section id="contact" className="relative overflow-hidden bg-coal">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_60%,rgba(229,19,43,0.18),transparent_70%)]" />

      <div className="relative mx-auto flex max-w-[1560px] flex-col items-center px-[clamp(20px,3.7vw,58px)] py-24 text-center sm:py-32">
        <Reveal>
          <p className="font-brush text-[clamp(2rem,3.4vw,3rem)] leading-none text-bone -rotate-3">{t("Ready?")}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-4 max-w-5xl font-display text-[clamp(2.9rem,8.2vw,7.6rem)] uppercase leading-[0.92] text-bone">
            {t("Build a business that lasts")}
            <Dot />
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mx-auto mt-8 max-w-xl font-body text-lg leading-relaxed text-ash">{t(footer.blurb)}</p>
        </Reveal>
        <Reveal delay={0.24}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <RedButton href="/all-courses">{t("Explore Courses")}</RedButton>
            <GhostButton href="/mentorship">{t("1-on-1 Mentorship")}</GhostButton>
          </div>
          <a
            href={ACCESS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-[0.2em] text-bone underline decoration-crimson-2 decoration-2 underline-offset-8 transition hover:text-crimson-2"
          >
            {t("Access Courses")}
            <ArrowUpRight className="size-4" strokeWidth={2.4} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
