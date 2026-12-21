"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import CurrentYear from "@/components/layout/CurrentYear";
import { footer } from "./data";
import { EASE } from "./sectionFx";
import { useLanguage } from "@/app/i18n";

export default function SeriesFooter() {
  const { t } = useLanguage();
  return (
    <footer className="relative border-t border-white/10 bg-ink-2">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-crimson-2/60 to-transparent" />
      <motion.div
        className="gutter grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1.2fr] md:gap-10"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-5% 0px" }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <div>
          <Link href="/" aria-label="Sagar Babar – home" className="inline-block">
            <Image src="/logo-white.png" alt="Sagar Babar" width={868} height={324} className="h-14 w-auto" />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">{t(footer.blurb)}</p>
        </div>

        <nav aria-label="Quick links">
          <p className="mb-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson-2">
            <span className="h-px w-6 bg-crimson-2" />
            {t("Quick Links")}
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {footer.links.map((l) => (
              <li key={l.label}>
                {l.external ? (
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-bone/80 transition hover:text-crimson-2">
                    {t(l.label)} <span className="text-smoke">↗</span>
                  </a>
                ) : (
                  <Link href={l.href} className="text-bone/80 transition hover:text-crimson-2">
                    {t(l.label)}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <blockquote className="relative">
          <span aria-hidden className="absolute -left-1 -top-6 font-serif text-7xl italic leading-none text-crimson-2/30">&ldquo;</span>
          <p className="relative font-serif text-2xl italic leading-snug text-bone">{t(footer.quote)}</p>
          <footer className="mt-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-mist">{t(footer.quoteBy)}</footer>
        </blockquote>
      </motion.div>

      <div className="gutter flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-[11px] text-smoke sm:flex-row">
        <p>
          © <CurrentYear /> Sagar Babar. {t("All rights reserved.")}
        </p>
        <p className="flex items-center gap-2">
          {footer.legal.map((l, i) => (
            <span key={l.href} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden>•</span>}
              <Link href={l.href} className="transition hover:text-bone">
                {t(l.label)}
              </Link>
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
