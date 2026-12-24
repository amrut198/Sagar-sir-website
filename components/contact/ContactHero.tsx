"use client";

import { motion } from "motion/react";
import { ArrowUpRight, LogIn, Mail, PenLine, PlayCircle, type LucideIcon } from "lucide-react";
import { EASE, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { CONTACT_EMAIL } from "@/lib/site-config";
import { socialLinks } from "@/lib/navigation";
import { ACCESS_URL } from "./data";

const youtube = socialLinks.find((s) => s.label === "YouTube")!.href;

const channels: { title: string; text: string; href: string; icon: LucideIcon; external?: boolean }[] = [
  { title: "Email", text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, icon: Mail },
  { title: "Write to us", text: "Use the form below", href: "#contact-form", icon: PenLine },
  { title: "Course login", text: "course.sagarbabar.com", href: ACCESS_URL, icon: LogIn, external: true },
  { title: "Follow Sagar", text: "Short lessons on YouTube", href: youtube, icon: PlayCircle, external: true },
];

export default function ContactHero() {
  const reduced = useReducedMotionPref();
  const { lang, t } = useLanguage();
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <section aria-labelledby="contact-title" className="relative isolate overflow-hidden pb-6 pt-28 lg:pt-36">
      <div aria-hidden className="absolute -top-40 left-1/2 -z-10 hidden size-[44rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(229,19,43,0.18),transparent)] lg:block light:opacity-50" />

      <div className="gutter flex flex-col items-center text-center">
        <motion.p {...rise(0)} lang={lang} className="flex items-center gap-3 text-sm font-semibold text-crimson-2">
          <span className="h-px w-8 bg-crimson-2" />
          {lang === "mr" ? "प्रश्न आहे? आधी हे पान वाचा, उत्तर लवकर मिळेल." : "Have a question? Read this page first and you will get an answer faster."}
          <span className="h-px w-8 bg-crimson-2" />
        </motion.p>
        <motion.h1 {...rise(0.08)} id="contact-title" className="mt-5 max-w-5xl font-display text-[clamp(3rem,8vw,7rem)] leading-[0.88] tracking-wide text-bone">
          {t("Contact Sagar Babar's")} <span className="font-serif text-[0.8em] normal-case italic tracking-normal text-crimson-2">{t("team")}</span>
        </motion.h1>
        <motion.p {...rise(0.16)} className="mt-6 max-w-3xl text-base leading-relaxed text-mist sm:text-lg">
          {t("Most messages fall into six types. Send yours to the right place with the right details, and you will get a useful reply instead of a “please share more information” reply.")}
        </motion.p>
      </div>

      <ul className="gutter mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {channels.map((c, i) => {
          const Icon = c.icon;
          return (
            <motion.li key={c.title} {...rise(0.24 + i * 0.06)}>
              <a
                href={c.href}
                target={c.external ? "_blank" : undefined}
                rel={c.external ? "noopener noreferrer" : undefined}
                className="group flex h-full flex-col items-center rounded-2xl bg-ink-2 px-1 py-6 text-center sm:px-4 ring-1 ring-veil/10 transition duration-300 hover:-translate-y-1 hover:ring-crimson-2/40"
              >
                <span className="grid size-12 place-items-center rounded-full bg-crimson-2/10 text-crimson-2 ring-1 ring-crimson-2/30 transition group-hover:bg-crimson group-hover:text-white">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="mt-4 flex items-center gap-1 text-base font-semibold text-bone">
                  {t(c.title)}
                  {c.external && <ArrowUpRight className="size-4 text-smoke" aria-hidden />}
                </span>
                <span className="mt-1 text-xs text-mist [overflow-wrap:anywhere] sm:text-sm">{t(c.text)}</span>
              </a>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
