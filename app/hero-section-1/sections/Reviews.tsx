"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { reviews, reviewsIntro } from "../../hero-section-2/sections/data";
import { EASE, SectionTitle } from "./ui";
import { useLanguage } from "../../i18n";

const pad = (n: number) => String(n).padStart(2, "0");

function Avatar({ src, name, size }: { src: string | null; name: string; size: number }) {
  return src ? (
    <Image src={src} alt="" width={size} height={size} className="rounded-[4px] object-cover" style={{ width: size, height: size }} />
  ) : (
    <span className="grid place-items-center rounded-[4px] bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000)] font-display text-bone" style={{ width: size, height: size, fontSize: size * 0.45 }}>
      {name[0]}
    </span>
  );
}

export default function Reviews() {
  const reduced = useReducedMotion();
  const { t } = useLanguage();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const r = reviews[i];
  const go = (n: number) => setI((n + reviews.length) % reviews.length);

  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setTimeout(() => setI((n) => (n + 1) % reviews.length), 7000);
    return () => clearTimeout(timer);
  }, [i, paused, reduced]);

  return (
    <section id="reviews" className="mx-auto max-w-[1560px] px-[clamp(20px,3.7vw,58px)] pt-16">
      <SectionTitle
        index="08"
        label={t("Testimonials")}
        title={t("What Learners Say")}
        aside={<p className="max-w-sm font-body text-base leading-relaxed text-ash">{t(reviewsIntro)}</p>}
      />

      <div
        className="relative border-y border-white/10 py-12 sm:py-16"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <span aria-hidden className="pointer-events-none absolute -top-6 left-0 select-none font-brush text-[9rem] leading-none text-crimson-2 sm:text-[12rem]">
          &ldquo;
        </span>

        <div className="min-h-[300px] pl-0 sm:pl-24" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.figure
              key={r.name}
              initial={reduced ? false : { opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <blockquote className="max-w-4xl font-body text-[clamp(1.3rem,2.2vw,2rem)] font-medium leading-[1.45] text-bone">{t(r.quote)}</blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                <Avatar src={r.avatar} name={t(r.name)} size={56} />
                <span>
                  <span className="block font-display text-2xl uppercase leading-none text-bone">{t(r.name)}</span>
                  <span className="mt-1.5 block text-sm text-ash">
                    {t(r.place)} · {t(r.business)}
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 sm:pl-24">
          <div className="flex items-center gap-3">
            {reviews.map((rv, n) => (
              <button
                key={rv.name}
                type="button"
                onClick={() => go(n)}
                aria-label={`Show review from ${rv.name}`}
                aria-current={n === i}
                className={`rounded-[4px] p-0.5 transition ${n === i ? "ring-2 ring-crimson-2" : "opacity-50 ring-1 ring-white/10 hover:opacity-100"}`}
              >
                <Avatar src={rv.avatar} name={t(rv.name)} size={40} />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <span className="font-display text-2xl text-bone">
              {pad(i + 1)} <span className="text-bone/30">/ {pad(reviews.length)}</span>
            </span>
            <button
              type="button"
              onClick={() => go(i - 1)}
              aria-label="Previous review"
              className="grid size-12 place-items-center rounded-[4px] border border-white/20 text-bone transition hover:border-crimson-2 hover:bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000)]"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(i + 1)}
              aria-label="Next review"
              className="grid size-12 place-items-center rounded-[4px] border border-white/20 text-bone transition hover:border-crimson-2 hover:bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000)]"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
