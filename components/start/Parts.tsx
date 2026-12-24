"use client";

import { useLanguage } from "@/app/i18n";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { situations } from "./data";

export type Action = { time: string; k: string; v: string; link?: { label: string; href: string } };

/* The opening of every situation: the owner's own sentence as the title, and how you know that you are here. */
export function Opening({ n, children }: { n: number; children: string }) {
  const { t } = useLanguage();
  const s = situations[n - 1];
  return <SectionHeading kicker={t("Situation {n} of 5").replace("{n}", String(n))} title={`“${t(s.quote)}”`} aside={<p className="max-w-3xl text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("You are here if:")} </span>{children}</p>} />;
}

export function Matters({ items, className = "" }: { items: { k: string; v: string }[]; className?: string }) {
  const { t } = useLanguage();
  return (
    <div className={className}>
      <h3 className="font-serif text-3xl italic leading-none">{t("What matters now")}</h3>
      <ul className="mt-5 space-y-4">
        {items.map((m) => (
          <li key={m.k} className="text-base leading-relaxed"><span className="block text-lg font-semibold leading-snug">{t(m.k)}</span><span className="mt-1 block opacity-85">{t(m.v)}</span></li>
        ))}
      </ul>
    </div>
  );
}

/* Things to leave alone: each one is crossed out in large type. */
export function Ignore({ items, note, className = "" }: { items: string[]; note: string; className?: string }) {
  const { t } = useLanguage();
  return (
    <div className={className}>
      <h3 className="font-serif text-3xl italic leading-none">{t("Ignore for now")}</h3>
      <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-display text-[clamp(1.7rem,2.5vw,2.2rem)] leading-tight tracking-wide opacity-80">
        {items.map((i) => (
          <li key={i} className="line-through decoration-crimson-2 decoration-2">{t(i)}</li>
        ))}
      </ul>
      <p className="mt-4 text-base leading-relaxed opacity-85">{t(note)}</p>
    </div>
  );
}

export function ActionLink({ link, className = "text-bone" }: { link?: Action["link"]; className?: string }) {
  const { t } = useLanguage();
  if (!link) return null;
  return (
    <Link href={link.href} className={`inline-flex min-h-11 items-center gap-2 text-base font-semibold underline decoration-crimson-2 decoration-2 underline-offset-4 ${className}`}>
      {t(link.label)} <ArrowRight className="size-4 shrink-0" aria-hidden />
    </Link>
  );
}

export function SubHeading({ children }: { children: string }) {
  const { rise } = useRise();
  return <motion.h3 {...rise()} className="gutter mb-6 mt-14 font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-none tracking-wide text-bone">{children}</motion.h3>;
}

export function NextStep({ text, links }: { text: string; links: { label: string; href: string }[] }) {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <motion.div {...rise()} className="gutter mt-8">
      <div className="flex flex-col gap-4 border-t border-veil/20 pt-5 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-xl text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("When these are done:")} </span>{t(text)}</p>
        <div className="flex flex-wrap gap-3">
          {links.map((l, i) => (
            <Link key={l.href} href={l.href} className={`inline-flex min-h-12 items-center rounded-full px-6 text-sm font-bold tracking-[0.08em] transition ${i ? "border border-veil/30 text-bone hover:border-bone" : "bg-crimson text-white hover:bg-blaze-deep"}`}>{t(l.label)}</Link>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
