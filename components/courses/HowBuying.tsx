"use client";

import { motion } from "motion/react";
import { ArrowRightCircle, Mail } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";

const ACCESS_URL = "https://course.sagarbabar.com/s/authenticate?url=/t/activecourses";

const steps = [
  { title: "Choose a course", text: "Pick one on this page and open its details." },
  { title: "Click the enrol button", text: "You go to the checkout on course.sagarbabar.com, my course platform." },
  { title: "Pay online", text: "The checkout page shows the current price and payment options before you pay." },
  { title: "Log in", text: "Use the details you gave at checkout.", access: true },
  { title: "Start with the first lesson", text: "Download the worksheets from inside the course as you go." },
];

export default function HowBuying() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  return (
    <section aria-label={t("How buying works")} className="pt-16">
      <SectionHeading kicker="Five steps" title="How Buying Works" />

      <div className="gutter">
        <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-6">
          <motion.span
            aria-hidden
            className="absolute bottom-6 left-[1.4rem] top-6 w-px bg-gradient-to-b from-crimson-2/70 to-veil/15 lg:bottom-auto lg:left-6 lg:right-6 lg:top-[1.4rem] lg:h-px lg:w-auto lg:bg-gradient-to-r"
            initial={{ clipPath: reduced ? "inset(0% 0% 0% 0%)" : "inset(0% 100% 100% 0%)" }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1.4, delay: 0.2, ease: EASE }}
          />
          {steps.map((s, i) => (
            <motion.li
              key={s.title}
              className="relative grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 lg:block"
              initial={{ opacity: 0, y: reduced ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-6% 0px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
            >
              <motion.span
                className="relative grid size-11 place-items-center rounded-full bg-crimson font-display text-xl leading-none text-white ring-4 ring-ink"
                initial={{ scale: reduced ? 1 : 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-6% 0px" }}
                transition={{ duration: 0.45, delay: reduced ? 0 : 0.2 + i * 0.12, ease: EASE }}
              >
                {i + 1}
              </motion.span>
              <div className="lg:mt-5">
                <p className="text-lg font-semibold text-bone">{t(s.title)}</p>
                <p className="mt-1.5 text-base leading-relaxed text-mist">{t(s.text)}</p>
                {s.access && (
                  <a
                    href={ACCESS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 transition-colors hover:text-crimson-2"
                  >
                    {t("Access your courses")} <ArrowRightCircle className="size-4" aria-hidden />
                  </a>
                )}
              </div>
            </motion.li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col gap-4 rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/10 sm:flex-row sm:items-center sm:gap-6 sm:p-7">
          <span className="grid size-12 shrink-0 place-items-center rounded-full border border-veil/15 text-crimson-2">
            <Mail className="size-5" aria-hidden />
          </span>
          <p className="flex-1 text-base leading-relaxed text-mist">
            <span className="font-semibold text-bone">{t("Problem with payment or login?")}</span> {t("Write to us with your name, the course, and the phone number or email used at checkout.")}
          </p>
          <a
            href="mailto:contact@sagarbabar.com"
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full border border-veil/25 px-6 text-sm font-bold text-bone transition hover:border-bone hover:bg-veil/10"
          >
            contact@sagarbabar.com
          </a>
        </div>
      </div>
    </section>
  );
}
