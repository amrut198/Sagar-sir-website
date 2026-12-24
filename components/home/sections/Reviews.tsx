"use client";

import { photoAlt } from "@/lib/photo-alt";
import { useRef } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { reviews, reviewsIntro } from "./data";
import { RailButtons } from "./Rail";
import { EASE, SectionHeading, Tilt } from "./sectionFx";
import { useLanguage } from "@/app/i18n";

export default function Reviews() {
  const rail = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  return (
    <div>
      <SectionHeading
        kicker={t("Rated by learners")}
        title={t("What Learners Say")}
        aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t(reviewsIntro)}</p>}
      />
      <div className="group/rail relative pl-14">
        <RailButtons rail={rail} />
        <div ref={rail} className="rail gutter flex snap-x snap-mandatory gap-4 overflow-x-auto py-8 sm:gap-5">
          {reviews.map((r, i) => (
            <motion.article
              key={r.name}
              className="w-[82vw] shrink-0 snap-start sm:w-[54vw] md:w-[40vw] lg:w-[31vw] xl:w-[27vw]"
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-6% 0px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
            >
              <Tilt max={5} className="group h-full rounded-xl">
                <div className="glass flex h-full flex-col rounded-xl p-6 transition duration-500 group-hover:border-crimson-2/50">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-crimson-2" aria-label={t("Rated 5 out of 5")}>
                      {Array.from({ length: 5 }, (_, k) => (
                        <svg key={k} viewBox="0 0 20 20" className="h-4 w-4 fill-current" aria-hidden>
                          <path d="M10 1.5l2.6 5.3 5.9.9-4.25 4.1 1 5.85L10 14.9l-5.25 2.75 1-5.85L1.5 7.7l5.9-.9z" />
                        </svg>
                      ))}
                    </div>
                    <span aria-hidden className="font-serif text-6xl italic leading-none text-crimson-2/40">&ldquo;</span>
                  </div>
                  <p className="mt-2 flex-1 text-base leading-relaxed text-bone/85">{t(r.quote)}</p>
                  <div className="mt-6 flex items-center gap-3 border-t border-veil/10 pt-5">
                    {r.avatar ? (
                      <Image src={r.avatar} alt={photoAlt(r.avatar) || t(r.name)} width={44} height={44} className="h-11 w-11 rounded-full object-cover ring-2 ring-crimson-2/40" />
                    ) : (
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-crimson to-ink-3 font-display text-xl text-bone ring-2 ring-crimson-2/40">
                        {t(r.name).charAt(0)}
                      </span>
                    )}
                    <div>
                      <p className="text-base font-semibold text-bone">{t(r.name)}</p>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-mist">
                        {t(r.place)} · {t(r.business)}
                      </p>
                    </div>
                  </div>
                </div>
              </Tilt>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
