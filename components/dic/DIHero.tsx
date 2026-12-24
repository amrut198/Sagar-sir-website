"use client";

import Breadcrumb from "@/components/shared/Breadcrumb";
import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { EASE, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { PHONES_AS_ON, divisions, mapLink, offices, tel } from "./data";

/* 1. Hero: the directory itself. The title and one large district box are on the left; the office card stands over his photo at the desk on the right, with the phone number as the largest thing on it. */
export default function DIHero() {
  const reduced = useReducedMotionPref();
  const { lang, t } = useLanguage();
  const [name, setName] = useState("Pune");
  const o = offices.find((x) => x.name === name)!;
  const rise = (delay: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });
  return (
    <section aria-labelledby="di-title" className="pt-28 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-8 lg:pt-24">
      <div className="gutter grid w-full gap-9 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:items-center lg:gap-14">
        <div>
          <Breadcrumb parent={{ name: "Government Schemes", path: "/schemes" }} here="DIC Offices" />
          <motion.p {...rise(0)} lang={lang} className="flex items-center gap-3 text-base font-semibold text-crimson-2">
            <span aria-hidden className="h-px w-8 shrink-0 bg-crimson-2" />
            {t("All 36 districts of Maharashtra")}
          </motion.p>
          <motion.h1 {...rise(0.08)} id="di-title" className="mt-4 font-display text-[clamp(3.4rem,6.6vw,6.4rem)] leading-[0.88] tracking-wide text-bone">
            {t("District Industries Centre")} <span className="mt-1.5 block text-balance font-serif text-[0.52em] normal-case italic leading-[1.06] tracking-normal text-crimson-2">{t("call before you travel")}</span>
          </motion.h1>
          <motion.p {...rise(0.16)} className="mt-5 max-w-xl text-base leading-relaxed text-bone/85">
            {t("If you want a CMEGP loan, a large part of the road goes through this office. Many people go once, without papers, and never return. Find your office, call it, and go prepared.")}
          </motion.p>
          <motion.div {...rise(0.24)} className="mt-6 max-w-lg">
            <label htmlFor="di-pick" className="block text-lg font-semibold text-bone">{t("Where will your unit be?")}</label>
            <select id="di-pick" value={name} onChange={(e) => setName(e.target.value)} className="mt-2 min-h-14 w-full cursor-pointer rounded-xl border-0 bg-ink-2 px-4 text-xl font-semibold text-bone ring-1 ring-veil/30 focus:outline-none focus:ring-2 focus:ring-crimson-2">
              {divisions.map((d) => (
                <optgroup key={d.name} label={t("{name} division").replace("{name}", t(d.name))}>
                  {d.offices.map((x) => (
                    <option key={x.name} value={x.name}>{x.old ? `${t(x.name)} (${t(x.old)})` : t(x.name)}</option>
                  ))}
                </optgroup>
              ))}
            </select>
            <a href="#first-visit" className="mt-3 inline-flex min-h-11 items-center gap-2 text-base font-semibold text-bone underline decoration-crimson-2 decoration-2 underline-offset-4">{t("What to carry on the first visit")} <ArrowDown className="size-4" aria-hidden /></a>
          </motion.div>
        </div>

        <motion.div {...rise(0.2)} className="overflow-hidden rounded-2xl ring-1 ring-veil/15">
          <div className="relative h-56 sm:h-72 lg:h-[min(17rem,34svh)]">
            <Image src="/images/course-canvas.webp" alt="Sagar Babar at an office desk" fill preload sizes="(max-width: 1024px) 96vw, 60vw" quality={90} className="object-cover object-[50%_24%]" />
          </div>
          <div aria-live="polite" className="bg-crimson p-6 text-white sm:p-8">
            <p className="text-lg font-semibold">{t("{name} office").replace("{name}", t(o.name))}{o.old ? t(", earlier {name}").replace("{name}", t(o.old)) : ""}</p>
            <p className="mt-1 whitespace-nowrap font-display text-[clamp(2.7rem,5vw,4.6rem)] leading-none tracking-wide"><a href={tel(o.phones[0])}>{o.phones[0]}</a></p>
            {o.phones[1] && <p className="mt-1.5 text-lg">{t("or")} <a href={tel(o.phones[1])} className="font-semibold underline decoration-white/50 underline-offset-4">{o.phones[1]}</a></p>}
            <p className="mt-4 min-h-[3.2rem] border-t border-white/35 pt-4 text-base leading-snug">{t(o.address ?? "We could not confirm the street address of this office. Ask for it on the phone.")}{o.note ? ` ${t(o.note)}` : ""}</p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a href={tel(o.phones[0])} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-paper px-6 text-base font-bold text-[#0b0a0d] transition hover:bg-white"><Phone className="size-4" aria-hidden /> {t("Call")}</a>
              <a href={`mailto:${o.email}`} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/60 px-6 text-base font-bold transition hover:bg-white/10"><Mail className="size-4" aria-hidden /> {t("Email")}</a>
              <a href={mapLink(o)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/60 px-6 text-base font-bold transition hover:bg-white/10"><MapPin className="size-4" aria-hidden /> {t("Map")}</a>
            </div>
          </div>
          <p className="bg-ink-2 px-6 py-3.5 text-base leading-snug text-mist sm:px-8">{t("Phone numbers are from the government list of {date}. The addresses are older, so ask on the phone.").replace("{date}", t(PHONES_AS_ON))}</p>
        </motion.div>
      </div>
    </section>
  );
}
