"use client";

import { useState } from "react";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { Compass, Mail, MessageCircleQuestion, Plus } from "lucide-react";
import { faqs } from "./data";
import { EASE, SectionHeading, useReducedMotionPref } from "./sectionFx";
import { CONTACT_EMAIL } from "@/lib/site-config";
import { useLanguage } from "@/app/i18n";

type FaqItem = { q: string; a: string; link?: { label: string; href: string } };

type FaqProps = { items?: FaqItem[]; kicker?: string; title?: string; intro?: string };

export default function Faq({
  items = faqs,
  kicker = "Before you decide",
  title = "Common Questions",
  intro = "Straight answers to what Marathi business owners ask most before they start.",
}: FaqProps = {}) {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <SectionHeading
        kicker={t(kicker)}
        title={t(title)}
        aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t(intro)}</p>}
      />

      <div className="gutter grid gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-10">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="relative isolate overflow-hidden rounded-2xl p-6 ring-1 ring-white/10 sm:p-7">
            <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_100%_0%,rgba(229,19,43,0.28),transparent_60%),linear-gradient(160deg,#1a0a0e,#0b0a0d_75%)]" />
            <span className="grid size-12 place-items-center rounded-xl bg-crimson-2/15 text-crimson-2 ring-1 ring-crimson-2/40" aria-hidden>
              <MessageCircleQuestion className="size-6" strokeWidth={1.7} />
            </span>
            <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.28em] text-crimson-2">{t("Still deciding?")}</p>
            <h3 className="mt-2 font-display text-[2.2rem] leading-[0.95] tracking-wide text-paper">{t("Find your first step")}</h3>
            <p className="mt-3 text-base leading-relaxed text-paper/75">
              {t("Answer three quick questions about your business and see which course to start with.")}
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/courses/which-course"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-crimson px-5 text-sm font-bold text-white transition hover:bg-crimson-2"
              >
                <Compass className="size-4" aria-hidden />
                {t("Find the right course")}
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/25 px-5 text-sm font-bold text-paper transition hover:border-paper hover:bg-white/5"
              >
                {t("Ask us a question")} →
              </Link>
            </div>
            <p className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-sm text-haze">
              <Mail className="size-4 shrink-0" aria-hidden />
              <span>
                {t("Or email")} <span className="font-semibold text-paper">{CONTACT_EMAIL}</span>
              </span>
            </p>
          </div>
        </aside>

        <ul className="space-y-3">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.li
                key={f.q}
                className={`relative overflow-hidden rounded-2xl ring-1 transition-colors duration-300 ${
                  isOpen ? "bg-veil/[0.05] ring-crimson-2/40" : "bg-veil/[0.02] ring-veil/10 hover:bg-veil/[0.04] hover:ring-veil/20"
                }`}
                initial={{ opacity: 0, y: reduced ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-6% 0px" }}
                transition={{ duration: 0.6, delay: reduced ? 0 : i * 0.06, ease: EASE }}
              >
                <motion.span
                  aria-hidden
                  className="absolute inset-y-0 left-0 w-1 origin-top bg-crimson-2"
                  initial={false}
                  animate={{ scaleY: isOpen ? 1 : 0 }}
                  transition={{ duration: reduced ? 0 : 0.35, ease: EASE }}
                />
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center gap-4 px-5 py-5 text-left sm:gap-6 sm:px-7"
                  >
                    <span className={`font-display text-2xl leading-none transition-colors sm:text-3xl ${isOpen ? "text-crimson-2" : "text-smoke"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`flex-1 text-lg font-semibold leading-snug transition-colors ${isOpen ? "text-bone" : "text-bone/85"}`}>{t(f.q)}</span>
                    <motion.span
                      className={`grid size-10 shrink-0 place-items-center rounded-full border transition-colors ${
                        isOpen ? "border-crimson-2 bg-crimson-2 text-white" : "border-veil/20 text-bone"
                      }`}
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: reduced ? 0 : 0.35, ease: EASE }}
                      aria-hidden
                    >
                      <Plus className="size-4" />
                    </motion.span>
                  </button>
                </h3>
                <motion.div
                  id={`faq-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className="overflow-hidden"
                  inert={!isOpen}
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: reduced ? 0 : 0.4, ease: EASE }}
                >
                  <p className="max-w-3xl pb-6 pl-5 pr-5 text-base leading-relaxed text-bone/75 sm:pl-[5.25rem] sm:pr-7">
                    {t(f.a)}
                    {f.link && (
                      <>
                        {" "}
                        <Link href={f.link.href} className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">
                          {t(f.link.label)}
                        </Link>
                      </>
                    )}
                  </p>
                </motion.div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
