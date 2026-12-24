"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { crimson, ember, gold, rose } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { DragRail } from "@/components/home/sections/Rail";
import { EASE, SectionHeading } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useLanguage } from "@/app/i18n";
import { useRise } from "@/components/mentorship/MT";
import { gaFaqs, more, next, reci, satara, type Photo } from "./data";
import { PhotoTile } from "./Viewer";

/* 4. Colleges: a mosaic around one poster that says what the initiative is. */
export function GAColleges() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const tile = (photo: Photo, className: string, sizes: string, big = false) => (
    <motion.div {...rise(0, 40)} className={className}>
      <PhotoTile photo={photo} album="reci" sizes={sizes} big={big} className="h-full" />
    </motion.div>
  );
  const third = "(max-width: 1024px) 70vw, 40vw";
  return (
    <section aria-label={t("Rural Entrepreneur's Connect Initiative and college visits")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="RECI India Foundation" title="Inside the Colleges" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("The Rural Entrepreneur’s Connect Initiative takes business learning to students outside the big cities. In March 2026 the team was at NMIET, where agreements were signed and students filled the hall.")}</p>} />
      <div className="gutter grid auto-rows-[15rem] grid-cols-2 gap-3 sm:auto-rows-[19rem] lg:auto-rows-[clamp(15rem,20vw,21rem)] lg:grid-cols-12 lg:gap-4">
        {tile(reci.launch, "col-span-2 lg:col-span-7 lg:row-span-2", "(max-width: 1024px) 100vw, 60vw", true)}
        <motion.div {...rise(0.08, 40)} className="relative col-span-2 flex flex-col justify-end overflow-hidden rounded-2xl p-5 ring-1 ring-white/10 sm:p-7 lg:col-span-5">
          <PosterBackdrop palette={crimson} />
          <h3 className="relative font-display text-[clamp(2.2rem,3.7vw,3.9rem)] leading-[0.9] tracking-wide text-paper">{t("Rural Entrepreneur's Connect Initiative")}</h3>
          <p className="relative mt-3 text-base leading-snug text-paper/90">{t("Education, financing, technology and market access for rural Maharashtra.")}</p>
        </motion.div>
        {tile(reci.mou, "col-span-2 lg:col-span-5", "(max-width: 1024px) 100vw, 45vw")}
        {tile(reci.talk, "col-span-1 lg:col-span-3", "(max-width: 1024px) 60vw, 30vw")}
        {tile(reci.lab, "col-span-1 lg:col-span-4", "(max-width: 1024px) 70vw, 34vw")}
        {tile(reci.hall, "col-span-2 lg:col-span-5", "(max-width: 1024px) 100vw, 45vw")}
        {tile(reci.students, "col-span-2 lg:col-span-12", "(max-width: 1024px) 144vw, 100vw", true)}
        {tile(reci.joshi, "col-span-2 lg:col-span-4", "(max-width: 1024px) 100vw, 40vw")}
        {tile(reci.nmiet, "col-span-1 lg:col-span-4", third)}
        {tile(reci.pawar, "col-span-1 lg:col-span-4", third)}
      </div>
    </section>
  );
}

/* 5. Satara: one workshop told by the clock. The time stays on screen while the photos pass. */
export function GASatara() {
  const { t } = useLanguage();
  const { reduced } = useRise();
  const [i, setI] = useState(0);
  const now = satara[i];
  return (
    <section aria-label={t("One workshop day in Satara")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="17 January 2026" title="One Day in Satara" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("A one-day workshop on the entrepreneurship mindset, at Yashavantrao Chavan Institute of Science. Scroll through it in the order it happened, from the first guests taking their seats to the afternoon session.")}</p>} />
      <div className="gutter lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-12">
        <div className="hidden lg:block">
          <div aria-hidden className="sticky top-[24vh] flex h-[56vh] flex-col justify-center">
            <div className="relative h-[clamp(9rem,17vw,17rem)] overflow-hidden">
              <AnimatePresence initial={false}>
                <motion.p
                  key={now.time}
                  className="absolute inset-x-0 top-0 font-display text-[clamp(9rem,17vw,17rem)] leading-none text-bone"
                  initial={{ y: reduced ? 0 : "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: reduced ? 0 : "-100%", opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.55, ease: EASE }}
                >
                  {now.time}
                </motion.p>
              </AnimatePresence>
            </div>
            <p className="font-serif text-4xl italic leading-tight text-crimson-2">{t(now.title)}</p>
            <p className="mt-3 min-h-14 max-w-sm text-lg leading-relaxed text-bone/85">{t(now.line)}</p>
            <div className="mt-6 flex max-w-sm gap-1.5">
              {satara.map((s, k) => (
                <span key={s.id} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${k <= i ? "bg-crimson" : "bg-veil/20"}`} />
              ))}
            </div>
          </div>
        </div>
        <ol className="space-y-9 lg:space-y-[14vh] lg:py-[10vh]">
          {satara.map((s, k) => (
            <motion.li key={s.id} onViewportEnter={() => setI(k)} viewport={{ margin: "-45% 0px -45% 0px" }}>
              <div className="mb-3 lg:sr-only">
                <p className="font-display text-6xl leading-none text-crimson-2">{s.time}</p>
                <p className="mt-1.5 text-base leading-relaxed text-bone/85">{t(s.line)}</p>
              </div>
              <PhotoTile photo={s} album="satara" sizes="(max-width: 1024px) 100vw, 60vw" className="aspect-[1280/672]" />
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 6. Expo, podcast and guest visits: one strip to drag, every photo in its own shape. */
export function GAStrip() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Expo, podcast and guest visits")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="MEA Expo, podcast and guest visits" title="Everyone Who Stopped to Talk" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("An expo puts owners, suppliers and service providers under one roof for a few days. Drag the strip to see the people who came to the stand, along with a few visits further from home.")}</p>} />
      <DragRail label={t("Expo, podcast and guest visit photos")}>
        {more.map((p) => (
          <div key={p.id} className="h-[19rem] max-w-[86vw] sm:h-[26rem] lg:h-[clamp(24rem,62vh,38rem)]" style={{ aspectRatio: `${p.w} / ${p.h}` }}>
            <PhotoTile photo={p} album="more" cursor="drag" sizes="(max-width: 640px) 96vw, 70vw" className="h-full" />
          </div>
        ))}
      </DragRail>
    </section>
  );
}

/* 7. Come to the next one: the full hall, and what to do before, during and after. */
export function GANext() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const palettes = [ember, rose, gold];
  return (
    <section aria-labelledby="ga-next-title" className="pt-16 lg:pt-24">
      <div className="relative isolate overflow-hidden bg-[#07070a]">
        <div className="absolute inset-x-0 top-0 -z-10 h-[24rem] lg:h-[88%]">
          <Image src="/images/gallery/conclave-02.webp" alt="Rows of founders filling the hall at the Global Entrepreneurs Conclave in Dubai" fill sizes="(max-width: 1024px) 130vw, 100vw" quality={90} className="object-cover object-[50%_60%]" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-[#07070a]/60 to-[#07070a]/40" />
        </div>
        <div className="gutter pb-10 pt-32 lg:pb-14 lg:pt-[26vh]">
          <motion.div {...rise()} className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-serif text-2xl italic text-[#ff9aa8] lg:text-3xl">{t("There is an empty chair")}</p>
              <h2 id="ga-next-title" className="mt-1 font-display text-[clamp(3.4rem,9vw,9rem)] leading-[0.86] tracking-wide text-paper">
                {t("Be in the Next Photo")}
              </h2>
            </div>
            <Link href="/growth" className="inline-flex min-h-14 items-center gap-2 rounded-full bg-paper px-7 text-sm font-bold text-[#0b0a0d] transition hover:bg-white">
              {t("Hear about the next one")} <ArrowRight className="size-4" aria-hidden />
            </Link>
          </motion.div>
          <ol className="mt-8 grid gap-4 lg:mt-12 lg:grid-cols-3">
            {next.map((n, k) => (
              <motion.li key={n.when} {...rise(k * 0.1, 50)} className="relative flex min-h-[15rem] flex-col justify-between overflow-hidden rounded-2xl p-6 ring-1 ring-white/15 lg:min-h-[19rem] lg:p-8">
                <PosterBackdrop palette={palettes[k]} />
                <h3 className="relative font-display text-[clamp(3.6rem,6.4vw,6.4rem)] leading-[0.86] tracking-wide text-paper">{t(n.when)}</h3>
                <p className="relative mt-6 text-base leading-relaxed text-paper/90 lg:text-lg">{t(n.text)}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* The site's standard FAQ. */
export function GAFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions about events and photos")} className="pt-16 lg:pt-24">
      <Faq items={gaFaqs} kicker="Before you come, or share" title="Questions About Events and Photos" intro="How to attend, how to invite Sagar, and how these photos may be used." />
    </section>
  );
}
