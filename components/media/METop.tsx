"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Check, Copy, Download } from "lucide-react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { kitLogos, kitPhotos, kitZip } from "./data";

export function CopyButton({ text, label, className = "" }: { text: string; label: string; className?: string }) {
  const { t } = useLanguage();
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("done");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2500);
  };
  return (
    <button type="button" onClick={copy} className={`inline-flex min-h-14 items-center gap-3 rounded-full px-7 text-base font-bold transition ${className}`}>
      {state === "done" ? <Check className="size-5" aria-hidden /> : <Copy className="size-5" aria-hidden />}
      <span aria-live="polite">{t(state === "done" ? "Copied" : state === "failed" ? "Select the text to copy it" : label)}</span>
    </button>
  );
}

/* 3. Press kit: four photos that download one by one, the logos, and everything in one ZIP. */
export function MEKit() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Press kit")} className="pt-16 lg:pt-24">
      <SectionHeading
        kicker="Press kit"
        title="Take the Photos"
        aside={
          <a href={kitZip} download className="inline-flex min-h-14 items-center gap-2 rounded-full bg-crimson px-7 text-base font-bold text-white transition hover:bg-blaze-deep">
            <Download className="size-5" aria-hidden /> {t("Download everything (ZIP)")}
          </a>
        }
      />
      <div className="gutter grid grid-cols-2 gap-3 lg:grid-cols-12 lg:gap-4">
        {kitPhotos.map((p, k) => (
          <motion.a key={p.file} {...rise((k % 2) * 0.08, 40)} href={p.file} download className={`group relative h-[18rem] overflow-hidden rounded-2xl text-paper ring-1 ring-white/10 sm:h-[24rem] lg:h-[27rem] ${p.span}`}>
            <Image src={p.img} alt={p.alt} fill sizes="(max-width: 1024px) 96vw, 60vw" quality={90} style={{ objectPosition: p.pos }} className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent to-50%" />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 lg:p-7">
              <span className="font-display text-[clamp(2.2rem,3.6vw,3.6rem)] leading-[0.9] tracking-wide">{t(p.name)}</span>
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-paper text-[#0b0a0d] transition group-hover:bg-crimson group-hover:text-white">
                <Download className="size-5" aria-hidden />
                <span className="sr-only">{t("Download this photo")}</span>
              </span>
            </span>
          </motion.a>
        ))}
        {kitLogos.map((l, k) => (
          <a key={l.file} href={l.file} download className={`group relative h-[9rem] overflow-hidden rounded-2xl ring-1 lg:col-span-6 lg:h-[13rem] ${k ? "bg-white text-[#0b0a0d] ring-black/15" : "bg-black text-paper ring-white/15"}`}>
            <Image src={l.file} alt={photoAlt(l.file)} fill sizes="(max-width: 1024px) 50vw, 30vw" className="object-contain p-8 pb-12 lg:p-12 lg:pb-14" />
            <span className="absolute inset-x-0 bottom-0 flex items-center justify-between p-3 text-sm font-semibold lg:p-5 lg:text-base">
              {t(l.name)} <Download className="size-4" aria-hidden />
            </span>
          </a>
        ))}
      </div>
      <p className="gutter mt-5 max-w-3xl text-base leading-relaxed text-mist">{t("Please credit “Photo: Sagar Babar”. The ZIP also has the bios and the fact sheet as a text file, so you can keep everything for the story in one folder. If you need a larger photo for print, or one of him at a particular event, write to us and we will look for it.")}</p>
    </section>
  );
}
