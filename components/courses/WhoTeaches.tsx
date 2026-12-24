"use client";

import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";

const road = [
  { place: "Junnar and Pune", text: "Junnar is home. Pune University is where I did my BCS and MCS." },
  { place: "IBM, USA and UK", text: "About ten years with IBM, and an Executive MBA from Steinbeis in Germany, sponsored by IBM." },
  { place: "Comsense Technologies", text: "The company I co-founded and now lead as President and Chief AI Officer. 100+ clients, five countries." },
  { place: "Today", text: "I also lead AI and IT at MEDC, and give time to TiE Pune and the Global Entrepreneurs Forum." },
];

export default function WhoTeaches() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const rise = (delay = 0) => ({
    initial: { opacity: 0, y: reduced ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-8% 0px" },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <section aria-label={t("Who teaches these courses")} className="pt-16">
      <SectionHeading kicker="Who teaches these courses" title="Taught by Sagar Babar" />

      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <figure className="lg:sticky lg:top-28 lg:self-start">
          <motion.div
            className="relative aspect-[16/11] overflow-hidden rounded-2xl ring-1 ring-white/10 lg:aspect-[4/5]"
            initial={{ clipPath: reduced ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1.1, ease: EASE }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: reduced ? 1 : 1.15 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 1.6, ease: EASE }}
            >
              <Image
                src="/images/sagar-lounge.webp"
                alt="Sagar Babar seated by a window in his office"
                fill
                sizes="(max-width: 1024px) 92vw, 38vw"
                quality={90}
                className="object-cover object-[28%_40%]"
              />
            </motion.div>
          </motion.div>
          <motion.figcaption {...rise(0.3)} className="mt-4 flex items-baseline justify-between gap-4 border-t border-veil/10 pt-4">
            <span className="font-display text-2xl leading-none tracking-wide text-bone">{t("Sagar Babar")}</span>
            <span className="text-right text-sm text-mist">{t("Marathi business coach")}</span>
          </motion.figcaption>
        </figure>

        <div>
          <motion.p {...rise()} className="font-serif text-[clamp(1.6rem,3vw,2.5rem)] italic leading-[1.15] text-bone">
            {t("These courses exist because business basics are rarely taught in the language most owners in Maharashtra think in.")}
          </motion.p>
          <motion.p {...rise(0.1)} className="mt-5 max-w-[62ch] text-base leading-relaxed text-bone/80">
            {t("A shopkeeper in Beed, a tiffin owner in Thane and a young engineer planning a startup in Pune all face the same questions about customers, pricing and cash. They deserve answers they can follow without translating every second word in their heads, and examples from the kind of businesses they see on their own street.")}
          </motion.p>

          <motion.h3 {...rise()} className="mt-10 text-[11px] font-bold uppercase tracking-[0.28em] text-smoke">
            {t("The road here")}
          </motion.h3>
          <ol className="mt-5">
            {road.map((r, i) => (
              <motion.li
                key={r.place}
                className="relative grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4 pb-7 last:pb-0"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-12% 0px" }}
              >
                {i < road.length - 1 && (
                  <motion.span
                    aria-hidden
                    className="absolute bottom-0 left-[0.8rem] top-7 w-px origin-top bg-veil/15"
                    variants={{ hidden: { scaleY: reduced ? 1 : 0 }, show: { scaleY: 1, transition: { duration: 0.9, delay: 0.35, ease: EASE } } }}
                  />
                )}
                <motion.span
                  aria-hidden
                  className={`relative mt-1 grid size-7 place-items-center rounded-full font-display text-sm leading-none ${
                    i === road.length - 1 ? "bg-crimson text-white ring-4 ring-crimson/20" : "border border-veil/25 bg-ink text-mist"
                  }`}
                  variants={{ hidden: { scale: reduced ? 1 : 0 }, show: { scale: 1, transition: { duration: 0.45, ease: EASE } } }}
                >
                  {i + 1}
                </motion.span>
                <motion.div variants={{ hidden: { opacity: 0, x: reduced ? 0 : 20 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, delay: 0.1, ease: EASE } } }}>
                  <p className="font-display text-2xl leading-none tracking-wide text-bone">{t(r.place)}</p>
                  <p className={`mt-1.5 max-w-[60ch] text-base leading-relaxed ${i === road.length - 1 ? "font-semibold text-bone" : "text-mist"}`}>{t(r.text)}</p>
                </motion.div>
              </motion.li>
            ))}
          </ol>

          <motion.p {...rise()} className="mt-10 max-w-[62ch] border-t border-veil/10 pt-6 text-base leading-relaxed text-mist">
            {t("Many people first hear how I teach through my Marathi videos and my podcast,")} <em className="font-serif text-lg text-bone">{t("Conversations That Matter")}</em>.
          </motion.p>
          <motion.div {...rise(0.1)}>
            <Link
              href="/#about"
              className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-bone underline decoration-crimson-2/60 underline-offset-4 transition-colors hover:text-crimson-2"
            >
              {t("Read the full story")} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
