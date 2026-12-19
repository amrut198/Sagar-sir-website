"use client";

import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import CurrentYear from "../../components/CurrentYear";
import { footer } from "../../hero-section-2/sections/data";
import { useLanguage } from "../../i18n";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t-2 border-crimson-2 bg-coal">
      <div className="mx-auto grid max-w-[1560px] gap-12 px-[clamp(20px,3.7vw,58px)] py-16 md:grid-cols-[1.1fr_1fr_1.1fr]">
        <div>
          <Image src="/logo-white.png" alt="Sagar Babar" width={868} height={324} className="h-12 w-auto" />
          <p className="mt-6 max-w-sm font-body text-sm leading-relaxed text-ash">{t(footer.blurb)}</p>
        </div>

        <div>
          <p className="mb-5 flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.22em] text-crimson-2">
            <span className="inline-block size-2 bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000)]" />
            {t("Quick Links")}
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
            {footer.links.map((l) => (
              <li key={l.label}>
                {"external" in l && l.external ? (
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="font-body text-sm text-bone/80 transition hover:text-crimson-2">
                    {t(l.label)} ↗
                  </a>
                ) : (
                  <Link href={l.href} className="font-body text-sm text-bone/80 transition hover:text-crimson-2">
                    {t(l.label)}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-brush text-[clamp(1.4rem,2vw,1.8rem)] leading-snug text-bone">&ldquo;{t(footer.quote)}&rdquo;</p>
          <p className="mt-4 text-[13px] font-bold uppercase tracking-[0.2em] text-crimson-2">{t(footer.quoteBy)}</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1560px] flex-wrap items-center justify-between gap-4 px-[clamp(20px,3.7vw,58px)] py-6 font-body text-xs text-ash">
          <p>
            © <CurrentYear /> {t("Sagar Babar")}. {t("All rights reserved.")}
          </p>
          <p className="flex items-center gap-3">
            {footer.legal.map((l, n) => (
              <Fragment key={l.label}>
                {n > 0 && <span aria-hidden className="inline-block size-1.5 bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000)]" />}
                <Link href={l.href} className="transition hover:text-bone">
                  {t(l.label)}
                </Link>
              </Fragment>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
