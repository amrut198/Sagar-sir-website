"use client";

import { useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { photoAlt } from "@/lib/photo-alt";
import { useLanguage } from "@/app/i18n";
import { modules } from "./business-1";

const photos: { src: string; pos: string }[] = [
  { src: "/images/women/masala.webp", pos: "60% 50%" },
  { src: "/images/women/mehndi.webp", pos: "50% 45%" },
  { src: "/images/gallery/reci-07.webp", pos: "45% 60%" },
  { src: "/images/women/sewing.webp", pos: "50% 50%" },
  { src: "/images/sagar-lounge.webp", pos: "38% 40%" },
  { src: "/images/course-canvas.webp", pos: "50% 35%" },
  { src: "/images/sagar-office-team.webp", pos: "50% 25%" },
  { src: "/images/msme/press.webp", pos: "50% 45%" },
  { src: "/images/msme/calculator.webp", pos: "55% 45%" },
  { src: "/images/msme/reports.webp", pos: "50% 42%" },
  { src: "/images/gallery/mea-08.webp", pos: "45% 50%" },
  { src: "/images/course-sales-marketing.webp", pos: "50% 22%" },
  { src: "/images/msme/sparks.webp", pos: "35% 45%" },
  { src: "/images/women/thali.webp", pos: "65% 50%" },
  { src: "/images/course-s1.webp", pos: "35% 40%" },
];

const COLS = 5;
const ROWS = 4;
const OPEN_W = 3;
const OPEN_H = 2;

/** Cell of every tile on the 5 x 4 wall. The open one takes six cells, so the other fourteen always fill the rest. */
function wall(open: number) {
  const row = Math.min(Math.floor(open / COLS), ROWS - OPEN_H);
  const col = Math.min(Math.max((open % COLS) - 1, 0), COLS - OPEN_W);
  const free: { c: number; r: number }[] = [];
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) if (r < row || r >= row + OPEN_H || c < col || c >= col + OPEN_W) free.push({ c, r });
  return modules.map((_, i) => (i === open ? { c: col, r: row, w: OPEN_W, h: OPEN_H } : { ...free[i < open ? i : i - 1], w: 1, h: 1 }));
}

const pct = (n: number, of: number) => `${(n / of) * 100}%`;
const two = (n: number) => String(n).padStart(2, "0");
const MOVE = "ease-[cubic-bezier(0.22,1,0.36,1)] lg:duration-700 motion-reduce:transition-none";

/* 5. All 15 modules as one wall of black-and-white photos. The chosen one grows into colour with a crimson panel, and the rest of the wall moves around it. */
export function B1Modules() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const [open, setOpen] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const cells = wall(open);

  // On phones the wall reflows without animation, so the page is moved to keep the tapped photo under the finger.
  const choose = (i: number) => {
    const tile = list.current?.children[i];
    if (!tile || window.matchMedia("(min-width: 1024px)").matches) return setOpen(i);
    const before = tile.getBoundingClientRect().top;
    flushSync(() => setOpen(i));
    window.scrollBy({ top: tile.getBoundingClientRect().top - before, behavior: "instant" });
  };
  const step = (by: number) => setOpen((o) => (o + by + modules.length) % modules.length);
  const arrow = "grid size-11 place-items-center rounded-full border border-veil/25 text-bone transition-colors hover:bg-veil/10";

  return (
    <section id="modules" aria-label={t("The 15 modules")} className="scroll-mt-40 pt-24">
      <SectionHeading
        kicker="15 modules"
        title="In the Order a Real Business Grows"
        aside={
          <div className="flex items-end gap-10">
            <p className="max-w-md text-base leading-relaxed text-mist">{t("Choose a module to see what it covers, the exercise on its worksheet, and the mistake it is meant to prevent.")}</p>
            <div className="hidden shrink-0 items-center gap-3 lg:flex">
              <button type="button" onClick={() => step(-1)} aria-label={t("Previous module")} className={arrow}>
                <ArrowLeft className="size-5" aria-hidden />
              </button>
              <button type="button" onClick={() => step(1)} aria-label={t("Next module")} className={arrow}>
                <ArrowRight className="size-5" aria-hidden />
              </button>
            </div>
          </div>
        }
      />
      <div className="gutter">
        <div className="[container-type:inline-size]">
          <ol ref={list} className="relative -m-1 grid grid-flow-dense grid-cols-2 [overflow-anchor:none] lg:block lg:h-[60rem] xl:h-[52rem]">
            {modules.map((m, i) => {
              const on = i === open;
              const at = cells[i];
              const place = { "--x": pct(at.c, COLS), "--y": pct(at.r, ROWS), "--w": pct(at.w, COLS), "--h": pct(at.h, ROWS) } as CSSProperties;
              return (
                <li
                  key={m.title}
                  style={place}
                  className={`p-1 transition-[left,top,width,height] lg:absolute lg:left-(--x) lg:top-(--y) lg:h-(--h) lg:w-(--w) ${MOVE} ${on ? "z-10 col-span-2" : ""}`}
                >
                  <motion.div
                    initial={{ opacity: 0, y: reduced ? 0 : 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-4% 0px" }}
                    transition={{ duration: 0.7, delay: reduced ? 0 : (i % COLS) * 0.06, ease: EASE }}
                    className="relative h-full overflow-hidden rounded-xl bg-[#0e0e13]"
                  >
                    <button
                      type="button"
                      onClick={() => choose(i)}
                      aria-expanded={on}
                      aria-controls={`module-${i + 1}`}
                      className={`group relative block w-full overflow-hidden bg-[#0e0e13] text-left transition-[width] focus-visible:!-outline-offset-4 lg:h-full ${MOVE} ${on ? "h-60 sm:h-80 lg:w-[42%]" : "h-36 sm:h-48 lg:w-full"}`}
                    >
                      <Image
                        src={photos[i].src}
                        alt={photoAlt(photos[i].src)}
                        fill
                        sizes={on ? "(max-width: 1024px) 100vw, 45vw" : "(max-width: 1024px) 50vw, 25vw"}
                        quality={90}
                        style={{ objectPosition: photos[i].pos }}
                        className={`object-cover transition-[filter,scale] duration-700 motion-reduce:transition-none ${on ? "" : "brightness-75 grayscale group-hover:scale-105 group-hover:brightness-100 group-hover:grayscale-0"}`}
                      />
                      <span aria-hidden className="absolute inset-0 bg-linear-to-t from-black/90 via-black/25 to-transparent" />
                      <span className={`absolute inset-x-0 bottom-0 flex flex-col font-display tracking-wide text-paper ${on ? "p-5 sm:p-6" : "p-3 sm:p-4"}`}>
                        <span className={`leading-none text-[#ff3d5a] ${on ? "text-4xl" : "text-xl"}`}>{two(i + 1)}</span>
                        <span className={`mt-1 leading-[0.95] ${on ? "text-[clamp(2.4rem,3.6vw,3.4rem)]" : "text-2xl"}`}>{t(m.title)}</span>
                      </span>
                    </button>
                    <div
                      id={`module-${i + 1}`}
                      className={`flex-col justify-center gap-5 bg-blaze-deep p-5 text-paper sm:p-7 lg:absolute lg:inset-y-0 lg:right-0 lg:flex lg:w-[35cqw] lg:p-6 xl:p-8 lg:transition-[opacity,translate,visibility] ${MOVE} ${on ? "flex lg:delay-150" : "hidden lg:invisible lg:translate-x-1/3 lg:opacity-0"}`}
                    >
                      <p className="text-sm">{t(`Week ${Math.floor(i / 5) + 1} of the study plan`)}</p>
                      <p className="text-lg font-semibold leading-snug">{t(m.covers)}</p>
                      <p className="border-t border-paper/30 pt-4 text-base leading-relaxed">
                        <span className="block text-sm font-semibold">{t("You do")}</span>
                        {t(m.does)}
                      </p>
                      <p className="border-t border-paper/30 pt-4 text-base leading-relaxed">
                        <span className="block text-sm font-semibold">{t("The mistake it prevents")}</span>
                        {t(m.prevents)}
                      </p>
                    </div>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
