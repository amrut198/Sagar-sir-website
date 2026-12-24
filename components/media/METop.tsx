"use client";

import { photoAlt } from "@/lib/photo-alt";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, Check, Copy, Download } from "lucide-react";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { bios, kitLogos, kitPhotos, kitZip } from "./data";

export function CopyButton({ text, label, className = "" }: { text: string; label: string; className?: string }) {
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
      <span aria-live="polite">{state === "done" ? "Copied" : state === "failed" ? "Select the text to copy it" : label}</span>
    </button>
  );
}

/* 1. Hero: his name in giant letters on both sides of the portrait. The middle b is marked, because it is often printed twice. */
export function MEHero() {
  const reduced = useReducedMotionPref();
  const fade = (d: number, y = 24) => ({ initial: { opacity: 0, y: reduced ? 0 : y }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: reduced ? 0 : d, ease: EASE } });
  const slide = (x: number) => ({ initial: { opacity: 0, x: reduced ? 0 : x }, animate: { opacity: 1, x: 0 }, transition: { duration: 1, delay: reduced ? 0 : 0.15, ease: EASE } });
  return (
    <section aria-labelledby="media-title" className="relative isolate overflow-hidden bg-[#07070a] text-paper lg:h-[100svh] lg:min-h-[44rem]">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(45%_60%_at_50%_42%,rgba(229,19,43,0.42),rgba(110,13,29,0.18)_60%,transparent)]" />
      <motion.div {...fade(0.05, 50)} className="relative mx-auto mt-20 h-[21rem] w-full sm:h-[28rem] lg:absolute lg:inset-x-0 lg:bottom-0 lg:z-10 lg:mt-0 lg:h-[84%]">
        <Image src="/images/sagar-blazer.webp" alt="Sagar Babar in a navy blazer and white shirt" fill preload sizes="(max-width: 1024px) 90vw, 50vw" quality={90} className="object-contain object-bottom" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#07070a] to-transparent lg:h-2/5" />
      </motion.div>
      <h1 id="media-title" className="gutter relative -mt-10 lg:absolute lg:inset-x-0 lg:top-[26%] lg:mt-0">
        <span className="flex justify-between font-display text-[min(19.4vw,11rem)] uppercase leading-[0.8] tracking-wide lg:text-[min(12.4vw,11rem)]">
          <motion.span {...slide(-60)}>Sagar</motion.span> <motion.span {...slide(60)}>Ba<span className="text-[#ff3d5a]">b</span>ar</motion.span>
        </span>
        <span className="mt-3 flex items-baseline justify-between gap-4 font-serif text-[clamp(1.3rem,2.3vw,2.2rem)] italic leading-tight lg:mt-4">
          <span> Press and media</span>
          <span data-note="one b in the middle" className="text-right text-[#ff3d5a] after:content-[attr(data-note)]" />
        </span>
      </h1>
      <motion.div {...fade(0.4)} className="gutter relative z-20 pb-10 pt-6 lg:absolute lg:inset-x-0 lg:bottom-0 lg:flex lg:items-end lg:justify-between lg:gap-12">
        <p className="max-w-sm text-base leading-relaxed text-paper/90 lg:text-lg">Writing about him on a deadline? Copy a checked bio, download photos, and see which facts are safe to print.</p>
        <div className="mt-6 flex flex-wrap gap-3 lg:mt-0">
          <a href={kitZip} download className="inline-flex min-h-14 items-center gap-2 rounded-full bg-crimson px-7 text-base font-bold text-white transition hover:bg-blaze-deep">
            <Download className="size-5" aria-hidden /> Press kit
          </a>
          <a href="#bio" className="inline-flex min-h-14 items-center gap-2 rounded-full border border-white/35 bg-[#07070a]/60 px-7 text-base font-bold transition hover:border-white">
            Copy a bio <ArrowDown className="size-5" aria-hidden />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

/* 2. Bios: pick a length by its word count, read it at full size, copy it. */
export function MEBio() {
  const { reduced, rise } = useRise();
  const [i, setI] = useState(1);
  const words = (t: string) => t.split(/\s+/).length;
  return (
    <section aria-label="Bios" className="pt-16 lg:pt-24">
      <SectionHeading kicker="Copy and paste" title="How Many Words Do You Have?" />
      <div className="gutter">
        <div role="group" aria-label="Length of the bio" className="grid grid-cols-3 gap-2 lg:gap-4">
          {bios.map((b, k) => (
            <button key={b.name} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`rounded-2xl p-4 text-left transition-colors duration-300 lg:px-8 lg:py-6 ${k === i ? "bg-crimson text-white" : "bg-ink-2 text-bone ring-1 ring-inset ring-veil/10 hover:bg-ink-3"}`}>
              <span className="block font-display text-[clamp(3.2rem,8vw,7.5rem)] leading-[0.82] tracking-wide">{words(b.text)}</span>
              <span className="mt-2 block text-base font-semibold">{b.name}</span>
            </button>
          ))}
        </div>
        <motion.div {...rise(0, 30)} className="mt-8 lg:mt-12">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={i} initial={{ opacity: 0, y: reduced ? 0 : 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.35, ease: EASE }}>
              <p className="text-base font-semibold text-crimson-2">{bios[i].use}</p>
              <p className={`mt-3 max-w-6xl font-serif leading-[1.25] text-bone ${i === 2 ? "text-[clamp(1.35rem,2.1vw,2.1rem)]" : "text-[clamp(1.55rem,2.8vw,2.8rem)]"}`}>{bios[i].text}</p>
            </motion.div>
          </AnimatePresence>
          <CopyButton key={`copy-${i}`} text={bios[i].text} label="Copy this bio" className="mt-7 bg-bone text-ink hover:opacity-90" />
        </motion.div>
      </div>
    </section>
  );
}

/* 3. Press kit: four photos that download one by one, the logos, and everything in one ZIP. */
export function MEKit() {
  const { rise } = useRise();
  return (
    <section aria-label="Press kit" className="pt-16 lg:pt-24">
      <SectionHeading
        kicker="Press kit"
        title="Take the Photos"
        aside={
          <a href={kitZip} download className="inline-flex min-h-14 items-center gap-2 rounded-full bg-crimson px-7 text-base font-bold text-white transition hover:bg-blaze-deep">
            <Download className="size-5" aria-hidden /> Download everything (ZIP)
          </a>
        }
      />
      <div className="gutter grid grid-cols-2 gap-3 lg:grid-cols-12 lg:gap-4">
        {kitPhotos.map((p, k) => (
          <motion.a key={p.file} {...rise((k % 2) * 0.08, 40)} href={p.file} download className={`group relative h-[18rem] overflow-hidden rounded-2xl text-paper ring-1 ring-white/10 sm:h-[24rem] lg:h-[27rem] ${p.span}`}>
            <Image src={p.img} alt={p.alt} fill sizes="(max-width: 1024px) 96vw, 60vw" quality={90} style={{ objectPosition: p.pos }} className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent to-50%" />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 lg:p-7">
              <span className="font-display text-[clamp(2.2rem,3.6vw,3.6rem)] leading-[0.9] tracking-wide">{p.name}</span>
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-paper text-[#0b0a0d] transition group-hover:bg-crimson group-hover:text-white">
                <Download className="size-5" aria-hidden />
                <span className="sr-only">Download this photo</span>
              </span>
            </span>
          </motion.a>
        ))}
        {kitLogos.map((l, k) => (
          <a key={l.file} href={l.file} download className={`group relative h-[9rem] overflow-hidden rounded-2xl ring-1 lg:col-span-6 lg:h-[13rem] ${k ? "bg-white text-[#0b0a0d] ring-black/15" : "bg-black text-paper ring-white/15"}`}>
            <Image src={l.file} alt={photoAlt(l.file)} fill sizes="(max-width: 1024px) 50vw, 30vw" className="object-contain p-8 pb-12 lg:p-12 lg:pb-14" />
            <span className="absolute inset-x-0 bottom-0 flex items-center justify-between p-3 text-sm font-semibold lg:p-5 lg:text-base">
              {l.name} <Download className="size-4" aria-hidden />
            </span>
          </a>
        ))}
      </div>
      <p className="gutter mt-5 max-w-3xl text-base leading-relaxed text-mist">Please credit “Photo: Sagar Babar”. The ZIP also has the bios and the fact sheet as a text file, so you can keep everything for the story in one folder. If you need a larger photo for print, or one of him at a particular event, write to us and we will look for it.</p>
    </section>
  );
}
