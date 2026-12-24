"use client";

import { useRef, type ReactNode } from "react";
import { Kalam } from "next/font/google";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useLanguage } from "@/app/i18n";
import { useRise } from "@/components/mentorship/MT";
import { photoAlt } from "@/lib/photo-alt";

const hand = Kalam({ subsets: ["latin", "devanagari"], weight: ["400", "700"], display: "swap", preload: false });

const speech: { text: string; keep?: boolean }[] = [
  { text: "The businesses that last begin with " },
  { text: "mindset", keep: true },
  { text: ", where the owner stops blaming the market and owns the result. Then comes the " },
  { text: "foundation", keep: true },
  { text: ": you know your numbers, your customer and your cash. After that it is " },
  { text: "execution", keep: true },
  { text: ", with one review every week and systems simple enough for a new person to follow." },
];

const shops = [
  { src: "/images/women/tiffin.webp", name: "Tiffin service" },
  { src: "/images/msme/workshop.webp", name: "MIDC workshop" },
  { src: "/images/women/sewing.webp", name: "Tailoring unit" },
  { src: "/images/women/spice-box.webp", name: "Masala business" },
  { src: "/images/msme/stock.webp", name: "Wholesaler" },
  { src: "/images/women/cake.webp", name: "Home baker" },
];

const jobs = ["List everyone who owes me money", "Call five old customers", "Raise the price of one item"];

function Lane({ head, text, children }: { head: string; text: string; children: ReactNode }) {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <li className="grid items-center gap-7 border-t border-black/15 py-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-16 lg:py-14">
      <motion.div {...rise(0, 30)} className="pr-(--gutter) lg:pr-0">
        <h3 className="text-balance font-display text-[clamp(2.2rem,3.6vw,3.5rem)] leading-[0.92] tracking-wide">{t(head)}</h3>
        <p className="mt-3 max-w-md text-base leading-[1.7] text-[#57555e]">{t(text)}</p>
      </motion.div>
      {children}
    </li>
  );
}

/* As the passage moves up the screen, everything fades except the three words people will repeat a month later. */
function Speech() {
  const { t } = useLanguage();
  const { reduced } = useRise();
  const box = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: box, offset: ["start 0.75", "end 0.5"] });
  const fading = useTransform(scrollYProgress, [0.15, 1], [1, 0.32]);
  const staying = useTransform(scrollYProgress, [0.15, 1], ["#0b0a0d", "#e5132b"]);
  return (
    <p ref={box} className="pr-(--gutter) text-pretty font-serif text-[clamp(1.6rem,2.7vw,2.5rem)] leading-[1.28]">
      {speech.map((s) => (
        <motion.span key={s.text} style={s.keep ? { color: reduced ? "#e5132b" : staying } : { opacity: reduced ? 0.4 : fading }}>
          {t(s.text)}
        </motion.span>
      ))}
    </p>
  );
}

/* 5. After the applause: a bright band with three lanes, and each lane shows what stays with people: three words, shops they know, and jobs in their own writing. */
export function SPApplause() {
  const { t } = useLanguage();
  const { rise, reduced } = useRise();
  return (
    <section aria-labelledby="sp-applause-title" className="pt-16 lg:pt-24">
      <div className="overflow-clip bg-paper pb-4 pt-14 text-[#0b0a0d] lg:pb-8 lg:pt-20">
        <motion.div {...rise()} className="gutter flex flex-wrap items-end justify-between gap-5">
          <h2 id="sp-applause-title">
            <span className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson">
              <span aria-hidden className="h-px w-8 bg-crimson" /> {t("After the applause")}
            </span>{" "}
            <span className="mt-3 block text-balance font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide">{t("What Your People Go Home With")}</span>
          </h2>
          <p className="max-w-md text-base leading-relaxed text-[#57555e]">{t("People clap for an inspiring talk and forget it by the weekend. Three things in every session help it last longer.")}</p>
        </motion.div>
        <ul className="mt-9 pl-(--gutter) lg:mt-12">
          <Lane head="One idea they can remember" text="Every session is built around one simple framework that people can recall without notes. If they remember only that a month later, it was still worth the hour.">
            <Speech />
          </Lane>
          <Lane head="Examples from shops they know" text="He talks about kirana shops, tiffin services, agencies, farms and small workshops in an MIDC area. Stories about large global companies are easy to enjoy and hard to use on Monday.">
            <div className="overflow-hidden">
              <ul aria-label={t("Businesses from his examples")} className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
                {[...shops, ...shops].map((s, k) => (
                  <li key={k} aria-hidden={k >= shops.length} className="mr-4 w-60 lg:w-80">
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl">
                      <Image src={s.src} alt={k < shops.length ? photoAlt(s.src) : ""} fill sizes="320px" quality={90} className="object-cover" />
                    </span>
                    <span className="mt-3 block text-lg font-semibold leading-snug">{t(s.name)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Lane>
          <Lane head="Two or three things to do" text="Before people leave the hall they have two or three actions on a slide or a printed sheet, small enough to finish within a week. For example:">
            <ol className={`${hand.className} pr-(--gutter)`}>
              {jobs.map((j, k) => (
                <li key={j} className="border-b border-black/20 py-3 text-[clamp(1.6rem,3vw,2.7rem)] leading-[1.25] text-[#0b0a0d] lg:py-4">
                  <motion.span
                    className="block"
                    initial={{ clipPath: reduced ? "inset(-30% 0% -30% 0%)" : "inset(-30% 100% -30% 0%)" }}
                    whileInView={{ clipPath: "inset(-30% 0% -30% 0%)" }}
                    viewport={{ once: true, margin: "-12% 0px" }}
                    transition={{ duration: 1.1, delay: reduced ? 0 : k * 0.75, ease: "linear" }}
                  >
                    <span className="mr-4 text-crimson">{k + 1}.</span>
                    {t(j)}
                  </motion.span>
                </li>
              ))}
            </ol>
          </Lane>
        </ul>
      </div>
    </section>
  );
}
