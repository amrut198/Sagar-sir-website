"use client";

import { useRef } from "react";
import Link from "@/components/shared/SiteLink";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRightCircle } from "lucide-react";
import { EASE, Magnetic, Particles, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useDesktopLayout } from "@/components/home/fx";
import { useLanguage } from "@/app/i18n";

const ACCESS_URL = "https://course.sagarbabar.com/s/authenticate?url=/t/activecourses";

type CtaLink = { label: string; href: string; external?: boolean };

export type ClosingCtaProps = {
  id: string;
  lead: string;
  title: string;
  primary: CtaLink;
  secondary?: CtaLink;
  kicker?: string;
  showAccess?: boolean;
};

function CtaAnchor({ link, className, children }: { link: CtaLink; className: string; children: React.ReactNode }) {
  return link.external ? (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <Link href={link.href} className={className}>
      {children}
    </Link>
  );
}

/* The site's closing call to action. Same design on every page; only the text and links change. */
export default function ClosingCta({ id, lead, title, primary, secondary, kicker = "The next episode is yours", showAccess = true }: ClosingCtaProps) {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const desktop = useDesktopLayout();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const spacing = useTransform(scrollYProgress, [0, 1], ["0.35em", "0em"]);
  const blur = useTransform(scrollYProgress, [0, 1], ["blur(12px)", "blur(0px)"]);
  const scrollLinked = desktop && !reduced;

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-8% 0px" },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <section ref={ref} aria-labelledby={id} className="relative isolate flex flex-col items-center overflow-hidden px-4 pb-16 pt-24 text-center lg:min-h-[80svh] lg:justify-center">
      <div aria-hidden className="absolute inset-0 -z-10 hidden bg-[radial-gradient(60%_50%_at_50%_55%,rgba(229,19,43,0.18),transparent_70%)] lg:block light:opacity-50" />
      {desktop && !reduced && <Particles count={30} className="-z-10" />}

      <motion.p
        className="text-[11px] font-bold uppercase text-crimson-2"
        initial={{ opacity: 0, letterSpacing: reduced ? "0.5em" : "1.2em" }}
        whileInView={{ opacity: 1, letterSpacing: "0.5em" }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: EASE }}
      >
        {t(kicker)}
      </motion.p>
      <motion.h2
        {...rise(0.08)}
        id={id}
        className="mt-6 font-display uppercase leading-[0.86] text-bone"
        style={{ fontSize: "clamp(3rem, 9vw, 8rem)", ...(scrollLinked ? { letterSpacing: spacing, filter: blur } : {}) }}
      >
        <span className="mb-1 block text-[0.42em] text-crimson-2 sm:mb-2">{t(lead)}</span>
        {t(title)}
      </motion.h2>

      <motion.div
        className="mt-10 flex flex-wrap justify-center gap-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
      >
        {[primary, secondary].filter((l): l is CtaLink => Boolean(l)).map((l, i) => (
          <motion.div
            key={l.label}
            variants={{
              hidden: { opacity: 0, y: reduced ? 0 : 20, scale: reduced ? 1 : 0.92 },
              show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } },
            }}
          >
            <Magnetic>
              <CtaAnchor
                link={l}
                className={
                  i === 0
                    ? "sb-slide-btn group flex min-h-12 items-center gap-2 rounded-full px-7 text-sm font-bold tracking-[0.12em] text-white transition lg:shadow-[0_0_50px_rgba(229,19,43,0.45)]"
                    : "group flex min-h-12 items-center gap-2 rounded-full border border-veil/25 px-7 text-sm font-bold tracking-[0.12em] text-bone transition hover:border-bone hover:bg-veil/10"
                }
              >
                {i === 0 && <span aria-hidden>▶</span>}
                {t(l.label).toUpperCase()}
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </CtaAnchor>
            </Magnetic>
          </motion.div>
        ))}
      </motion.div>

      {showAccess && (
        <motion.p {...rise(0.4)} className="mt-8 text-base text-mist">
          {t("Already a learner?")}{" "}
          <a
            href={ACCESS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 transition-colors hover:text-crimson-2"
          >
            {t("Access your courses")} <ArrowRightCircle className="size-4" aria-hidden />
          </a>
        </motion.p>
      )}
    </section>
  );
}
