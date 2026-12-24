"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { MessageSquare, Repeat2, Search, Send, ThumbsUp } from "lucide-react";
import { EASE, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { photoAlt } from "@/lib/photo-alt";
import { useLanguage } from "@/app/i18n";
import { moduleArt as art } from "./linkedin-growth";

const BACKS = ["/images/gallery/conclave-05.webp", "/images/gallery/conclave-02.webp", "/images/msme/press.webp"];
const sheet = "w-full max-w-[25rem] overflow-hidden rounded-2xl bg-paper text-[#0b0a0d]";

function Photo({ src, sizes, className = "", alt = photoAlt(src) }: { src: string; sizes: string; className?: string; alt?: string }) {
  return <Image src={src} alt={alt} fill sizes={sizes} quality={90} className={`object-cover ${className}`} />;
}

/* Module 1: a finished profile, using Sagar's own photos and roles. */
function Profile() {
  const { t } = useLanguage();
  const p = art.profile;
  return (
    <div className={sheet}>
      <div className="relative h-24">
        <Photo src="/images/course-s1.webp" sizes="400px" className="object-[50%_8%]" />
      </div>
      <div className="px-5 pb-5">
        <div className="relative -mt-12 size-24 overflow-hidden rounded-full ring-4 ring-paper">
          <Photo src="/images/sagar-about.webp" sizes="96px" className="scale-125 object-[50%_10%]" />
        </div>
        <p className="mt-2 text-lg font-semibold leading-tight">{t(p.name)}</p>
        <p className="mt-1 text-sm leading-snug">{t(p.headline)}</p>
        <p className="mt-3 border-t border-black/15 pt-3 text-sm font-semibold">About</p>
        <p className="mt-0.5 text-sm leading-snug">{t(p.about)}</p>
        <p className="mt-3 border-t border-black/15 pt-3 text-sm font-semibold">Featured</p>
        <ul className="mt-2 grid grid-cols-3 gap-2">
          {p.featured.map((f) => (
            <li key={f.src}>
              <div className="relative h-16 overflow-hidden rounded-md">
                <Photo src={f.src} sizes="120px" className="object-[50%_15%]" />
              </div>
              <p className="mt-1 text-xs">{t(f.label)}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* Module 2: Friday's post from the four-week plan, written by the packaging supplier used as the example on this page. */
function Post() {
  const { t } = useLanguage();
  const p = art.post;
  const actions = [
    { Icon: ThumbsUp, label: "Like" },
    { Icon: MessageSquare, label: "Comment" },
    { Icon: Repeat2, label: "Repost" },
    { Icon: Send, label: "Send" },
  ];
  return (
    <div className={sheet}>
      <div className="flex items-center gap-3 px-5 pt-4">
        <span className="relative size-11 shrink-0 overflow-hidden rounded-full">
          <Photo src="/images/msme/warehouse.webp" sizes="44px" alt="" />
        </span>
        <p className="text-sm leading-snug">
          <span className="block font-semibold">{t(p.author)}</span>
          {t(p.when)}
        </p>
      </div>
      <p className="px-5 py-3 text-sm leading-relaxed">{t(p.text)}</p>
      <div className="relative h-44">
        <Photo src="/images/msme/stock.webp" sizes="400px" />
      </div>
      <ul className="grid grid-cols-4 border-b border-black/15 py-2.5">
        {actions.map(({ Icon, label }) => (
          <li key={label} className="flex flex-col items-center gap-1 text-xs">
            <Icon className="size-4" aria-hidden /> {t(label)}
          </li>
        ))}
      </ul>
      <p className="px-5 py-3 text-sm leading-snug">
        <span className="font-semibold">{t(p.commenter)}</span> {t(p.comment)}
      </p>
    </div>
  );
}

/* Module 3: a buyer search with its results, and which posts brought buyers. */
function Buyers() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const s = art.search;
  return (
    <div className={sheet}>
      <p className="flex items-center gap-2 border-b border-black/15 px-5 py-3.5 text-sm font-semibold">
        <Search className="size-4 text-crimson" strokeWidth={2.5} aria-hidden /> {t(s.query)}
      </p>
      <ul className="divide-y divide-black/15 px-5">
        {s.results.map((r) => (
          <li key={r.place} className="flex items-center gap-3 py-2.5">
            <span className="relative size-12 shrink-0 overflow-hidden rounded-md">
              <Photo src={r.src} sizes="48px" alt="" />
            </span>
            <span className="min-w-0 flex-1 text-sm leading-snug">
              <span className="block font-semibold">{t(r.role)}</span>
              {t(r.place)}
            </span>
            <span className="rounded-full border border-crimson px-3 py-1 text-xs font-semibold text-crimson">{t("Save")}</span>
          </li>
        ))}
      </ul>
      <div className="bg-[#0b0a0d] px-5 py-4 text-paper">
        <p className="text-sm font-semibold">{t(s.chartTitle)}</p>
        <ul className="mt-3 space-y-2.5">
          {s.bars.map((b, i) => (
            <li key={b.label} className="grid grid-cols-[7.5rem_minmax(0,1fr)_2.5rem] items-center gap-3 text-xs">
              <span>{t(b.label)}</span>
              <motion.span
                className={`h-3 origin-left rounded-sm ${b.keep ? "bg-crimson" : "bg-haze/50"}`}
                style={{ width: `${b.size}%` }}
                initial={{ scaleX: reduced ? 1 : 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: reduced ? 0 : 0.4 + i * 0.12, ease: EASE }}
              />
              <span className={b.keep ? "font-semibold" : "text-haze"}>{t(b.keep ? "Keep" : "Stop")}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* The right side of each module card: a photo filling the panel, with the thing the module builds in front of it. */
export function ModuleArt({ n }: { n: number }) {
  const reduced = useReducedMotionPref();
  return (
    <>
      <Photo src={BACKS[n - 1]} alt="" sizes="(max-width: 1024px) 100vw, 45vw" className="brightness-50 grayscale" />
      <motion.div
        className="relative flex w-full justify-center"
        initial={{ y: reduced ? 0 : 70 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        {n === 1 ? <Profile /> : n === 2 ? <Post /> : <Buyers />}
      </motion.div>
    </>
  );
}
