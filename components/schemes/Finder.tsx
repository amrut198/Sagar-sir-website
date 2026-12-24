"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLanguage } from "@/app/i18n";
import Link from "@/components/shared/SiteLink";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { crimson, ember, gold, rose } from "@/components/home/sections/data";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { byId, match, type Size, type Stage, type Tag } from "./data";

const stages: { id: Stage; label: string }[] = [
  { id: "new", label: "Not started yet" },
  { id: "running", label: "Already running" },
];
const sizes: { id: Size; label: string }[] = [
  { id: "10", label: "Up to ₹10 lakh" },
  { id: "50", label: "₹10 to ₹50 lakh" },
  { id: "100", label: "₹50 lakh to ₹1 crore" },
  { id: "more", label: "Above ₹1 crore" },
];
const tags: { id: Tag; label: string }[] = [
  { id: "woman", label: "I am a woman" },
  { id: "scst", label: "I am from SC or ST" },
  { id: "craft", label: "I work with my hands" },
  { id: "vendor", label: "I sell on the street" },
  { id: "startup", label: "DPIIT startup" },
];
const palettes = [crimson, ember, gold, rose];

/* 2. The finder: three questions with large buttons, and the answer below them as poster cards. The first card is the one to check first. Nothing is saved. */
export default function Finder() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const [stage, setStage] = useState<Stage>("new");
  const [size, setSize] = useState<Size>("10");
  const [mine, setMine] = useState<Tag[]>([]);
  const found = match(stage, size, mine);
  const chip = (on: boolean) => `inline-flex min-h-12 items-center gap-2 rounded-full px-5 text-base font-semibold ring-1 transition duration-300 ${on ? "bg-crimson text-white ring-crimson" : "text-bone ring-veil/25 hover:ring-bone"}`;

  return (
    <section aria-label={t("Find your scheme")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Three questions" title="Which Scheme Is for You?" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Do not begin with the biggest subsidy. Begin with the schemes that you are allowed to use. The answer below changes as you choose, and nothing is saved.")}</p>} />
      <div className="gutter">
        <div className="divide-y divide-veil/15 border-y border-veil/15">
          <fieldset className="grid gap-3 py-5 lg:grid-cols-[18rem_1fr] lg:items-center">
            <legend className="float-left font-display text-[1.9rem] leading-none tracking-wide text-bone">{t("1. My business is")}</legend>
            <div className="flex flex-wrap gap-2.5">
              {stages.map((s) => (
                <button key={s.id} type="button" aria-pressed={stage === s.id} onClick={() => setStage(s.id)} className={chip(stage === s.id)}>{t(s.label)}</button>
              ))}
            </div>
          </fieldset>
          <fieldset className="grid gap-3 py-5 lg:grid-cols-[18rem_1fr] lg:items-center">
            <legend className="float-left font-display text-[1.9rem] leading-none tracking-wide text-bone">{t("2. The project costs")}</legend>
            <div className="flex flex-wrap gap-2.5">
              {sizes.map((s) => (
                <button key={s.id} type="button" aria-pressed={size === s.id} onClick={() => setSize(s.id)} className={chip(size === s.id)}>{t(s.label)}</button>
              ))}
            </div>
          </fieldset>
          <fieldset className="grid gap-3 py-5 lg:grid-cols-[18rem_1fr] lg:items-center">
            <legend className="float-left font-display text-[1.9rem] leading-none tracking-wide text-bone">{t("3. True for me, if any")}</legend>
            <div className="flex flex-wrap gap-2.5">
              {tags.map((x) => {
                const on = mine.includes(x.id);
                return (
                  <button key={x.id} type="button" aria-pressed={on} onClick={() => setMine(on ? mine.filter((y) => y !== x.id) : [...mine, x.id])} className={chip(on)}>{on && <Check className="size-4" aria-hidden />}{t(x.label)}</button>
                );
              })}
            </div>
          </fieldset>
        </div>

        <p aria-live="polite" className="mt-7 text-lg text-bone">
          <span className="font-semibold">{found.length === 1 ? t("Look at this one:") : t("Look at these {n}, in this order:").replace("{n}", String(found.length))} </span>
          {found.map((f) => t(byId(f.id).name)).join(", ")}.
        </p>
        <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:flex">
          <AnimatePresence mode="popLayout" initial={false}>
            {found.map((f, i) => {
              const s = byId(f.id);
              return (
                <motion.li key={f.id} layout={!reduced} initial={{ opacity: 0, y: reduced ? 0 : 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.45, ease: EASE }} className={`relative isolate flex min-h-[23rem] flex-col overflow-hidden rounded-2xl p-6 text-paper ring-1 ring-white/10 lg:min-w-0 lg:basis-0 ${i === 0 ? "lg:grow-[1.35]" : "lg:grow"}`}>
                  <PosterBackdrop palette={palettes[i]} className="-z-10" />
                  <p className="text-base font-semibold text-paper/85">{i === 0 ? t("Check this first") : t("Then number {n}").replace("{n}", String(i + 1))}</p>
                  <h3 className="mt-2 font-display text-[clamp(2.3rem,3.2vw,3rem)] leading-[0.92] tracking-wide">{t(s.name)}</h3>
                  <p className="mt-2 text-lg font-semibold leading-snug">{t(s.amount)}</p>
                  <p className="mt-2.5 text-base leading-snug text-paper/90">{t(f.why)}</p>
                  <div className="mt-auto pt-5">
                    <p className="border-t border-white/25 pt-3 text-base"><span className="text-paper/75">{t("Now:")} </span><span className="font-semibold">{t(s.status)}</span></p>
                    {s.tool ? (
                      <Link href={s.tool.href} className="inline-flex min-h-11 items-center gap-2 text-base font-semibold underline decoration-[#ff3d5a] decoration-2 underline-offset-4">{t(s.tool.label)} <ArrowRight className="size-4 shrink-0" aria-hidden /></Link>
                    ) : (
                      <a href={`https://${s.portal}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-base font-semibold underline decoration-[#ff3d5a] decoration-2 underline-offset-4">{t("Official portal")} <ArrowUpRight className="size-4 shrink-0" aria-hidden /></a>
                    )}
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ol>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("A kirana store, a salon and a tailoring unit are small businesses, and not “startups”.")}</span> {t("In government language a startup needs DPIIT recognition. Applying under the wrong word wastes months. This finder is a first look, and the office that runs the scheme decides who is eligible.")}</p>
      </div>
    </section>
  );
}
