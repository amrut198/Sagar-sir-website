"use client";

import { useLanguage } from "@/app/i18n";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";
import { ArrowDown, Check, Crop, Download } from "lucide-react";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { bios, kitZip } from "./data";
import { CopyButton } from "./METop";

const PHOTO = "/press/sagar-babar-seated.jpg";
const W = 1600;
const H = 1004;

/* Crops of the same photo, in pixels. The top edge stays below the site header. */
const crops = [
  { name: "Magazine", shape: "3:4", x: 230, y: 140, w: 450, h: 600 },
  { name: "News story", shape: "16:9", x: 32, y: 165, w: 784, h: 441 },
  { name: "Social post", shape: "1:1", x: 176, y: 145, w: 580, h: 580 },
];
const pc = (n: number, of: number) => `${(n / of) * 100}%`;

async function saveCrop(c: (typeof crops)[number]) {
  const img = new window.Image();
  img.src = PHOTO;
  await img.decode();
  const canvas = document.createElement("canvas");
  canvas.width = c.w;
  canvas.height = c.h;
  canvas.getContext("2d")!.drawImage(img, c.x, c.y, c.w, c.h, 0, 0, c.w, c.h);
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", 0.95));
  if (!blob) throw new Error("no image");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `sagar-babar-${c.name.toLowerCase().replace(" ", "-")}.jpg`;
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

/* 1. Hero: the picture desk. A crop frame moves over one large photo, from magazine to news story to social post, and the chosen crop can be downloaded. */
export function MEHero() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const box = useRef<HTMLElement>(null);
  const seen = useInView(box);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(false);
  const [saved, setSaved] = useState<"idle" | "done" | "failed">("idle");
  const c = crops[i];

  useEffect(() => {
    if (picked || reduced || !seen) return;
    const timer = window.setInterval(() => setI((k) => (k + 1) % crops.length), 3200);
    return () => window.clearInterval(timer);
  }, [picked, reduced, seen]);

  const save = async () => {
    setPicked(true);
    try {
      await saveCrop(c);
      setSaved("done");
    } catch {
      setSaved("failed");
    }
    window.setTimeout(() => setSaved("idle"), 2500);
  };
  const fade = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: reduced ? 0 : d, ease: EASE } });
  const corner = "absolute size-7 border-white";

  return (
    <section ref={box} aria-labelledby="media-title" className="relative isolate overflow-hidden bg-[#07070a] text-paper lg:h-[100svh] lg:min-h-[44rem]">
      <div className="relative h-[30rem] overflow-hidden sm:h-[36rem] lg:absolute lg:inset-0 lg:h-auto">
        <div className="absolute left-0 top-0 aspect-[1600/1004] h-full min-w-full lg:h-auto lg:min-h-full">
          <Image src="/images/sagar-lounge.webp" alt="Sagar Babar sitting by a window above the city" fill preload sizes="(max-width: 1024px) 200vw, 110vw" quality={90} className="object-cover" />
          <motion.div
            aria-hidden
            initial={false}
            animate={{ left: pc(c.x, W), top: pc(c.y, H), width: pc(c.w, W), height: pc(c.h, H) }}
            transition={{ duration: reduced ? 0 : 0.9, ease: EASE }}
            className="absolute shadow-[0_0_0_200vmax_rgba(7,7,10,0.66)]"
          >
            <span className="absolute inset-0 border border-white/50" />
            <span className="absolute inset-y-0 left-1/3 w-px bg-white/25" />
            <span className="absolute inset-y-0 left-2/3 w-px bg-white/25" />
            <span className="absolute inset-x-0 top-1/3 h-px bg-white/25" />
            <span className="absolute inset-x-0 top-2/3 h-px bg-white/25" />
            <span className={`${corner} -left-0.5 -top-0.5 border-l-4 border-t-4`} />
            <span className={`${corner} -right-0.5 -top-0.5 border-r-4 border-t-4`} />
            <span className={`${corner} -bottom-0.5 -left-0.5 border-b-4 border-l-4`} />
            <span className={`${corner} -bottom-0.5 -right-0.5 border-b-4 border-r-4`} />
            <span className="absolute bottom-3 left-3 whitespace-nowrap rounded-full bg-paper px-3.5 py-1.5 text-sm font-semibold text-[#0b0a0d]">
              {t(c.name)}, {c.shape}
            </span>
          </motion.div>
        </div>
      </div>
      <div className="gutter relative py-8 lg:absolute lg:inset-y-0 lg:right-0 lg:flex lg:w-[45%] lg:flex-col lg:justify-end lg:pb-12 lg:pl-0 lg:pt-28">
        <h1 id="media-title">
          <motion.span {...fade(0.1)} className="block text-lg font-semibold">
            {t("Sagar Babar")}
          </motion.span>{" "}
          <motion.span {...fade(0.16)} className="hero-line mt-2 block font-display text-[clamp(4rem,8.4vw,8rem)] uppercase leading-[0.84] tracking-wide">
            {t("Press and Media")}
          </motion.span>
        </h1>
        <motion.p {...fade(0.24)} className="mt-5 max-w-md text-base leading-relaxed text-paper/90">
          {t("Writing about him on a deadline? Crop a photo to your page, copy a checked bio, and see which facts are safe to print.")}
        </motion.p>
        <motion.div {...fade(0.32)} className="mt-7 border-t border-white/25 pt-5">
          <div role="group" aria-label={t("Crop the photo for")} className="flex flex-wrap gap-2">
            {crops.map((x, k) => (
              <button
                key={x.name}
                type="button"
                aria-pressed={k === i}
                onClick={() => {
                  setPicked(true);
                  setI(k);
                }}
                className={`min-h-12 rounded-full px-5 text-base font-semibold transition-colors ${k === i ? "bg-paper text-[#0b0a0d]" : "border border-white/35 hover:border-white"}`}
              >
                {t(x.name)}
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={save} className="inline-flex min-h-14 items-center gap-2.5 rounded-full bg-crimson px-6 text-base font-bold text-white transition hover:bg-blaze-deep">
              {saved === "done" ? <Check className="size-5" aria-hidden /> : <Crop className="size-5" aria-hidden />}
              <span aria-live="polite">{t(saved === "done" ? "Downloaded" : saved === "failed" ? "Please use the press kit" : "Download this crop")}</span>
            </button>
            <a href={kitZip} download className="inline-flex min-h-14 items-center gap-2 rounded-full border border-white/35 bg-[#07070a]/50 px-6 text-base font-bold transition hover:border-white">
              <Download className="size-5" aria-hidden /> {t("Press kit")}
            </a>
            <a href="#bio" className="inline-flex min-h-14 items-center gap-2 rounded-full px-4 text-base font-bold underline decoration-[#ff3d5a] decoration-2 underline-offset-4">
              {t("Copy a bio")} <ArrowDown className="size-5" aria-hidden />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const words = (t: string) => t.split(/\s+/).length;

/* 2. Bios: the three lengths are printed where they will be used: a magazine page, a name strap on television and an event listing. */
export function MEBio() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const [line, short, long] = bios;
  return (
    <section aria-label={t("Bios")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Copy and paste" title="How Many Words Do You Have?" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("Three bios, checked by his team and shown where people use them. Copy the one that fits your space.")}</p>} />
      <div className="gutter grid gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)] lg:gap-5">
        <motion.article {...rise(0, 50)} className="flex flex-col overflow-hidden rounded-2xl bg-paper text-[#0b0a0d]">
          <div className="relative h-64 sm:h-80 lg:h-[22rem]">
            <Image src="/images/sagar-about.webp" alt="Portrait of Sagar Babar in a light blue blazer" fill sizes="(max-width: 1024px) 100vw, 55vw" quality={90} className="object-cover object-[50%_24%]" />
          </div>
          <div className="flex flex-1 flex-col p-6 sm:p-9">
            <h3 className="font-display text-[clamp(2.2rem,3.6vw,3.5rem)] leading-[0.9] tracking-wide">
              <span className="text-crimson">{words(t(long.text))} {t("words")}</span> {t("for a feature")}
            </h3>
            <p className="mt-2 text-base text-[#57555e]">{t(long.use)}</p>
            <p className="mt-5 font-serif text-[1.3rem] leading-[1.42] first-letter:float-left first-letter:mr-2.5 first-letter:pt-1 first-letter:font-display first-letter:text-[4.4rem] first-letter:leading-[0.74] first-letter:text-crimson sm:columns-2 sm:gap-9">{t(long.text)}</p>
            <div className="mt-auto pt-7">
              <CopyButton text={t(long.text)} label="Copy the long bio" className="bg-[#0b0a0d] text-paper hover:bg-[#34343c]" />
            </div>
          </div>
        </motion.article>
        <div className="grid gap-4 lg:grid-rows-[auto_1fr] lg:gap-5">
          <motion.article {...rise(0.08, 50)} className="relative isolate flex min-h-[27rem] flex-col justify-end overflow-hidden rounded-2xl bg-[#07070a] text-paper sm:min-h-[30rem]">
            <Image src="/images/videos/seVMcaoQ5JA.webp" alt="Sagar Babar speaking on the TEDxPune stage" fill sizes="(max-width: 1024px) 100vw, 45vw" quality={90} className="-z-10 object-cover object-[60%_30%] brightness-125" />
            <motion.div initial="off" whileInView="on" viewport={{ once: true, margin: "-20% 0px" }} className="mr-5 sm:mr-10">
              <motion.div variants={{ off: { x: "-104%" }, on: { x: 0 } }} transition={{ duration: 0.8, delay: 0.3, ease: EASE }}>
              <p className="inline-block bg-crimson px-5 pb-1.5 pt-2.5 font-display text-[clamp(1.8rem,2.6vw,2.4rem)] leading-none tracking-wide text-white">{t("Sagar Babar")}</p>
              <p className="bg-paper px-5 py-3.5 text-base font-semibold leading-snug text-[#0b0a0d]">{t(line.text)}</p>
              </motion.div>
            </motion.div>
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#07070a]/85 p-5">
              <h3 className="font-display text-[clamp(1.8rem,2.4vw,2.3rem)] leading-none tracking-wide">
                <span className="text-[#ff3d5a]">{words(t(line.text))} {t("words")}</span> {t("for an anchor")}
              </h3>
              <CopyButton text={t(line.text)} label="Copy the line" className="!min-h-12 bg-paper !px-5 text-[#0b0a0d] hover:bg-white" />
            </div>
          </motion.article>
          <motion.article {...rise(0.14, 50)} className="flex flex-col rounded-2xl bg-[#6e0d1d] p-6 text-paper sm:p-8">
            <h3 className="font-display text-[clamp(2.2rem,3vw,2.9rem)] leading-[0.9] tracking-wide">{words(t(short.text))} {t("words")} {t("for a listing")}</h3>
            <p className="mt-2 text-base text-paper/80">{t(short.use)}</p>
            <p className="mt-4 text-lg leading-[1.6]">{t(short.text)}</p>
            <div className="mt-auto pt-6">
              <CopyButton text={t(short.text)} label="Copy the short bio" className="bg-paper text-[#0b0a0d] hover:bg-white" />
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
