"use client";

import { Fragment } from "react";
import { excellence } from "../../hero-section-2/sections/data";
import styles from "./Marquee.module.css";
import { useLanguage } from "../../i18n";

function Items({ outline = false }: { outline?: boolean }) {
  const { t } = useLanguage();
  return (
    <>
      {[0, 1].map((copy) => (
        <span key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
          {excellence.map((e) => (
            <Fragment key={e.title}>
              <span
                className={`whitespace-nowrap px-6 font-display text-[clamp(1.6rem,3vw,2.6rem)] uppercase leading-none sm:px-8 ${
                  outline ? styles.outline : "text-bone"
                }`}
              >
                {t(e.title)}
              </span>
              <span className={`inline-block size-3 shrink-0 ${outline ? "bg-crimson-2" : "bg-bone"}`} />
            </Fragment>
          ))}
        </span>
      ))}
    </>
  );
}

export default function Marquee() {
  return (
    <section id="excellence" aria-label="Trusted excellence" className="relative overflow-hidden py-16 sm:py-24">
      <div className={`${styles.band} relative z-0 -mx-4 rotate-[1deg] border-y border-white/10 bg-coal-2 py-5`}>
        <div className={`${styles.track} ${styles.reverse}`}>
          <Items outline />
        </div>
      </div>
      <div className={`${styles.band} relative z-10 -mx-4 -mt-6 -rotate-2 bg-[radial-gradient(80%_60%_at_75%_12%,rgba(255,61,90,0.28),transparent_70%),linear-gradient(160deg,#7a0f21_0%,#450814_50%,#2a060e_100%)] py-5`}>
        <div className={styles.track}>
          <Items />
        </div>
      </div>
    </section>
  );
}
