"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useLenis } from "lenis/react";
import { EASE, Magnetic, Particles } from "./sectionFx";
import { useLanguage } from "@/app/i18n";

const ctas = [
  { label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0", primary: true, cursor: "play" },
  { label: "Find the right course", href: "/courses/which-course", cursor: "link" },
  { label: "Join the free WhatsApp community", href: "/growth", cursor: "link" },
];

export default function FinalCta() {
  const ref = useRef<HTMLElement>(null);
  const { t } = useLanguage();
  const lenis = useLenis();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.2"] });
  const spacing = useTransform(scrollYProgress, [0, 1], ["0.6em", "0.02em"]);
  const blur = useTransform(scrollYProgress, [0, 1], ["blur(16px)", "blur(0px)"]);
  const opacity = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

  const toTop = () => {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="contact" ref={ref} className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 sm:py-24 py-16 text-center">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_60%,rgba(229,19,43,0.18),transparent_70%)]" />
      <Particles count={36} />

      <motion.p
        className="relative mb-6 text-[11px] font-bold uppercase tracking-[0.5em] text-crimson-2"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        {t("The Next Episode")}
      </motion.p>
      <motion.h2
        className="relative font-display uppercase leading-[0.85] text-bone"
        style={{ fontSize: "clamp(3.2rem, 11vw, 10rem)", letterSpacing: spacing, filter: blur, opacity }}
      >
        <span className="mb-1 block text-[0.4em] text-crimson-2 sm:mb-2">{t("Ideas are common.")}</span>
        {t("Execution is rare.")}
      </motion.h2>

      <motion.div
        className="relative mt-10 max-w-2xl"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
      >
        <p className="text-2xl font-semibold tracking-[0.2em] text-bone sm:text-3xl">{t("SAGAR BABAR")}</p>
        <p className="mt-4 text-base leading-relaxed text-mist">
          {t("You don't need to fix everything at once. Choose the one problem that costs you the most money right now, and start there this week.")}
        </p>
      </motion.div>

      <motion.div
        className="relative mt-10 flex flex-wrap justify-center gap-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.08, delayChildren: 0.35 }}
      >
        {ctas.map((c) => {
          const external = c.href.startsWith("http");
          return (
            <motion.div key={c.label} variants={{ hidden: { opacity: 0, y: 20, scale: 0.9 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } } }}>
              <Magnetic>
                <a
                  href={c.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  data-cursor={c.cursor}
                  className={`flex min-h-12 items-center gap-2 rounded-full px-7 text-sm font-bold tracking-[0.12em] transition ${
                    c.primary ? "bg-crimson text-white shadow-[0_0_50px_rgba(229,19,43,0.5)] hover:bg-crimson-2" : "border border-veil/25 text-bone hover:border-bone hover:bg-veil/10"
                  }`}
                >
                  {c.primary && <span>▶</span>}
                  {t(c.label).toUpperCase()}
                  {external && <span className="text-mist">↗</span>}
                </a>
              </Magnetic>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="relative mt-16 flex flex-wrap justify-center gap-6 text-xs font-semibold tracking-[0.24em] text-smoke">
        <button type="button" onClick={toTop} className="hover:text-bone">
          ▲ {t("BACK TO TOP")}
        </button>
      </div>
    </section>
  );
}
