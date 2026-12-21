"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { animate, motion, useInView } from "motion/react";
import { about } from "./data";
import { EASE, SectionHeading, Tilt, useReducedMotionPref } from "./sectionFx";
import { useLanguage } from "@/app/i18n";

function Counter({ value, suffix, delay }: { value: number; suffix: string; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = useReducedMotionPref();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduced) return;
    const controls = animate(0, value, {
      duration: 1.8,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = Math.round(v).toLocaleString("en-IN") + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, reduced, value, suffix, delay]);

  return (
    <span ref={ref} className="block font-display text-4xl leading-none tracking-wide text-bone sm:text-5xl">
      {value.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export default function About() {
  const { t } = useLanguage();

  return (
    <>
      <SectionHeading kicker={t("The Pilot")} title={t("About Sagar")} />
      <div className="gutter grid items-center gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <motion.div
          className="mx-auto w-full max-w-md lg:max-w-none"
          initial={{ opacity: 0, scale: 0.88, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.2, ease: EASE }}
        >
          <Tilt max={5} className="rounded-2xl">
            <div className="relative aspect-square overflow-hidden rounded-2xl ring-1 ring-white/10">
              <Image
                src={about.image.src}
                width={about.image.width}
                height={about.image.height}
                sizes="(max-width: 1024px) 90vw, 35vw"
                quality={90}
                alt={about.image.alt}
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
              
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.3em] text-crimson-2">{t("STARRING")}</p>
                  <p className="font-display text-3xl leading-none text-bone">{t("Sagar Babar")}</p>
                </div>
                <span className="rounded border border-white/30 px-1.5 text-[10px] font-bold text-bone">TOP 100</span>
              </div>
            </div>
          </Tilt>
        </motion.div>

        <div>
          <motion.p
            className="font-serif text-[clamp(1.6rem,3.2vw,2.6rem)] italic leading-[1.15] text-bone"
            initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE }}
          >
            “{t(about.quote)}”
          </motion.p>
          <p className="mt-4 text-base text-mist">{t(about.quoteBy)}</p>

          <motion.div
            className="mt-8 space-y-4"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.1 }}
          >
            {about.paragraphs.map((p) => (
              <motion.p
                key={p}
                className="max-w-2xl text-base leading-relaxed text-bone/80"
                variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}
              >
                {t(p)}
              </motion.p>
            ))}
          </motion.div>

          <motion.dl
            className="mt-10 grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-3"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.08 }}
          >
            {about.counters.map((c, i) => (
              <motion.div
                key={c.label}
                className="bg-ink-2 p-5"
                variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
              >
                <dd>
                  <Counter value={c.value} suffix={c.suffix} delay={0.2 + i * 0.12} />
                </dd>
                <dt className="mt-2 text-[10px] font-bold uppercase tracking-[0.28em] text-smoke">{t(c.label)}</dt>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </div>
    </>
  );
}
