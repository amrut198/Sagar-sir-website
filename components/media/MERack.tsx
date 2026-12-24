"use client";

import { useLanguage } from "@/app/i18n";
import { useState } from "react";
import { Kalam } from "next/font/google";
import Image from "next/image";
import { motion, type PanInfo } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useDesktopLayout } from "@/components/home/fx";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import Link from "@/components/shared/SiteLink";
import { photoAlt } from "@/lib/photo-alt";
import { promises } from "./data";
import { CopyButton } from "./METop";

const offers = [
  { name: "Growth community", price: "Free", what: "A WhatsApp community for business owners.", img: "/images/course-s4.webp", at: "object-[62%_50%]" },
  { name: "Business Canvas", price: "₹499", what: "A short course on putting a business model on one page.", img: "/images/course-canvas.webp", at: "object-[45%_50%]" },
  { name: "Business 1.0", price: "₹999", what: "A Marathi course you take at your own pace. It has 15 modules, from choosing an idea to cash flow and sales, with worksheets and templates.", img: "/images/course-business-1.webp", at: "object-[42%_50%]" },
  { name: "LinkedIn Playbook", price: "₹1,999", what: "Selling to other businesses through a personal profile. It can be refunded within 7 days.", img: "/images/course-linkedin.webp", at: "object-[35%_50%]" },
  { name: "Sales & Marketing", price: "₹2,999", what: "A Marathi course on finding customers and selling to them, including how to answer objections.", img: "/images/course-sales-marketing.webp", at: "object-[55%_50%]" },
  { name: "Ultimate Bundle", price: "₹3,499", what: "Business 1.0, Sales & Marketing and Business Canvas together.", img: "/images/course-bundle.webp", at: "object-[30%_50%]" },
  { name: "Mentorship", price: "By application", what: "Six months in a small batch, with six sessions, one-on-one time in each, and a review call every week.", img: "/images/course-s1.webp", at: "object-[18%_50%]" },
];

const guests = [
  { id: "C-20CxAVJwI", name: "Prathmesh Rane", topic: "Business lessons from Shivaji Maharaj’s forts" },
  { id: "N7OJhneW2BA", name: "Ashish Achlerkar", topic: "From Nagar to a business in the USA" },
  { id: "MNBSxvriNJg", name: "Atul Shirodkar", topic: "Building a real estate business as a first-generation owner" },
  { id: "Th8L-mwMXKM", name: "Sunil Kulkarni", topic: "Fidel Softech and working with Japan" },
  { id: "c_7NsnEfHLU", name: "Sundeep Waslekar", topic: "From Maharashtra to global influence" },
  { id: "KmK1s3d32Gc", name: "Dr. Prasad Pradhaan", topic: "Taking a company from ₹1 crore to ₹1,000 crore" },
];

/* 10. Reference: his courses stand like covers on a rack, cheapest to dearest. The one in front faces you, with a line that is ready to print. */
export function MEReference() {
  const { t } = useLanguage();
  const { rise, reduced } = useRise();
  const wide = useDesktopLayout();
  const [at, setAt] = useState(2);
  const go = (d: number) => setAt((a) => Math.min(offers.length - 1, Math.max(0, a + d)));
  const near = wide ? 17.5 : 9.5;
  const step = wide ? 7 : 3.2;
  const arrow = "grid size-12 place-items-center rounded-full border border-veil/30 text-bone transition-colors hover:border-bone disabled:opacity-30";
  return (
    <section aria-label={t("Courses and podcast, for reference")} className="overflow-clip pt-16 lg:pt-24">
      <SectionHeading kicker="For your reference" title="His Courses and His Podcast" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("One accurate line for each thing he offers. The prices are from the course platform in December 2026. Please check the courses page before you print one, because prices can change.")}</p>} />
      <motion.ul
        {...rise(0, 40)}
        onPanEnd={(_: unknown, i: PanInfo) => {
          if (Math.abs(i.offset.x) > 50 && Math.abs(i.offset.x) > Math.abs(i.offset.y)) go(i.offset.x < 0 ? 1 : -1);
        }}
        className="relative h-[24rem] touch-pan-y select-none [perspective:1500px] lg:h-[33rem]"
      >
        {offers.map((o, k) => {
          const d = k - at;
          const side = Math.sign(d);
          return (
            <motion.li
              key={o.name}
              initial={false}
              animate={{ x: `${side ? side * (near + (Math.abs(d) - 1) * step) : 0}rem`, rotateY: side * -52, scale: side ? 0.86 : 1 }}
              transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 170, damping: 24 }}
              style={{ zIndex: 20 - Math.abs(d) }}
              className="absolute left-1/2 top-2 -ml-[8rem] w-64 lg:-ml-[12rem] lg:w-96"
            >
              <button type="button" aria-pressed={!side} onClick={() => setAt(k)} className="relative block h-[22rem] w-full overflow-hidden rounded-2xl bg-[#0e0e13] text-left text-paper ring-1 ring-black/30 lg:h-[31rem]">
                <Image src={o.img} alt={photoAlt(o.img)} fill sizes="(max-width: 1024px) 480px, 520px" quality={90} draggable={false} className={`object-cover ${o.at}`} />
                <span aria-hidden className={`absolute inset-0 transition-colors duration-500 ${side ? "bg-[#07070a]/45" : "bg-gradient-to-t from-black/90 via-black/35 via-40% to-transparent to-65%"}`} />
                <span className={`absolute inset-x-5 bottom-5 lg:inset-x-7 lg:bottom-7 transition-opacity duration-300 ${side > 0 ? "text-right" : ""} ${Math.abs(d) > 1 ? "opacity-0" : ""}`}>
                  <span className="block font-display text-[clamp(2.1rem,3.4vw,3.2rem)] leading-[0.88] tracking-wide">{t(o.name)}</span>
                  <span className="mt-2 block text-lg font-semibold">{t(o.price)}</span>
                </span>
              </button>
            </motion.li>
          );
        })}
      </motion.ul>
      <div className="gutter mt-4 flex items-start justify-center gap-4 lg:mt-7 lg:gap-8">
        <button type="button" onClick={() => go(-1)} disabled={at === 0} aria-label={t("Previous")} className={`${arrow} shrink-0`}>
          <ArrowLeft className="size-5" aria-hidden />
        </button>
        <div aria-live="polite" className="grid w-full max-w-2xl text-center">
          {offers.map((o, k) => {
            const text = `${t(o.name)}: ${t(o.what)} ${o.price.startsWith("₹") ? t("It costs {price} (December 2026).").replace("{price}", o.price) : t(o.price === "Free" ? "It is free." : "Entry is by application.")}`;
            return (
              <div key={o.name} className={`col-start-1 row-start-1 transition-opacity duration-300 ${k === at ? "" : "invisible opacity-0"}`}>
                <p className="text-balance font-serif text-[clamp(1.35rem,2vw,1.8rem)] leading-[1.3] text-bone">{text}</p>
                <CopyButton text={text} label="Copy this line" className="mt-4 !min-h-12 bg-bone !px-5 text-ink hover:opacity-90" />
              </div>
            );
          })}
        </div>
        <button type="button" onClick={() => go(1)} disabled={at === offers.length - 1} aria-label={t("Next")} className={`${arrow} shrink-0`}>
          <ArrowRight className="size-5" aria-hidden />
        </button>
      </div>
      <motion.div {...rise(0, 40)} className="gutter mt-14 lg:mt-20">
        <div className="grid gap-8 border-t border-veil/15 pt-9 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div>
            <h3 className="font-display text-[clamp(2.2rem,3.6vw,3.5rem)] leading-[0.9] tracking-wide text-bone">{t("Conversations That Matter")}</h3>
            <p className="mt-3 text-base leading-[1.7] text-mist">{t("This is his own Marathi interview show. He talks to people who have built something themselves, and most of the time goes into how they did it. The conversations usually last about an hour. These are some of the early guests.")}</p>
            <Link href="/podcast" className="mt-3 inline-flex min-h-11 items-center text-base font-bold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">
              {t("See every conversation")}
            </Link>
          </div>
          <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {guests.map((g) => (
              <li key={g.id} className="flex items-center gap-4">
                <Image src={`/images/podcast-guests/round-${g.id}.webp`} alt="" width={88} height={88} className="size-20 shrink-0 rounded-xl object-cover" />
                <p className="text-base leading-snug text-mist">
                  <span className="block text-lg font-semibold text-bone">{t(g.name)}</span>
                  {t(g.topic)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}

const hand = Kalam({ subsets: ["latin", "devanagari"], weight: ["400", "700"], display: "swap", preload: false });

/* A wrong fact in the draft: a red pen rings it and the right one is written above. */
function Fix({ wrong, right, delay }: { wrong: string; right: string; delay: number }) {
  const { t } = useLanguage();
  const { reduced } = useRise();
  const seen = { once: true, margin: "-25% 0px" } as const;
  return (
    <span className="relative inline-block">
      {t(wrong)}
      <svg aria-hidden viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute -inset-x-2 -inset-y-1 h-[calc(100%+0.5rem)] w-[calc(100%+1rem)] overflow-visible">
        <motion.path
          d="M52 3 C18 1 1 10 2 21 C3 34 30 39 58 37 C86 35 99 28 98 18 C97 7 74 1 40 5"
          fill="none"
          stroke="#e5132b"
          strokeWidth="2.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: reduced ? 1 : 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={seen}
          transition={{ duration: 0.8, delay: reduced ? 0 : delay }}
        />
      </svg>
      <motion.span
        initial={{ opacity: reduced ? 1 : 0 }}
        whileInView={{ opacity: 1 }}
        viewport={seen}
        transition={{ duration: 0.3, delay: reduced ? 0 : delay + 0.7 }}
        className={`${hand.className} absolute bottom-[88%] left-1/2 -translate-x-1/2 whitespace-nowrap text-[0.85em] font-bold leading-none text-crimson`}
      >
        <span className="sr-only">, {t("corrected to")} </span>
        {t(right)}
      </motion.span>
    </span>
  );
}

/* 11. The promise, shown on a draft: the pen corrects two facts and leaves the writer's criticism alone. */
export function MEPromise() {
  const { t } = useLanguage();
  const { rise, reduced } = useRise();
  return (
    <section aria-labelledby="me-promise" className="pt-20 lg:pt-32">
      <div className="gutter grid gap-9 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
        <motion.figure {...rise(0, 60)} className="bg-paper p-6 pt-9 text-[#0b0a0d] shadow-[1rem_1rem_0_0_#6e0d1d] max-lg:mr-3 sm:p-11 lg:p-14">
          <figcaption className="text-base text-[#57555e]">{t("A sample draft, after our fact check")}</figcaption>
          <p className="mt-12 font-serif text-[clamp(1.6rem,2.7vw,2.5rem)] leading-[2.3]">
            {t("Sagar")} <Fix wrong="Babbar" right="Babar" delay={0.2} /> {t("co-founded Comsense Technologies in 2014. It now has")} <Fix wrong="200" right="100+" delay={1.3} /> {t("clients in five countries.")}
          </p>
          <p className="mt-7 border-l-4 border-[#0b0a0d] pl-5 font-serif text-[clamp(1.6rem,2.7vw,2.5rem)] leading-[1.4]">{t("His course costs only ₹999, but I am not convinced that a busy shop owner will finish it.")}</p>
          <motion.p initial={{ opacity: reduced ? 1 : 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-15% 0px" }} transition={{ duration: 0.5, delay: reduced ? 0 : 0.6 }} className={`${hand.className} mt-5 pl-6 text-[clamp(1.4rem,2vw,1.8rem)] font-bold leading-snug text-crimson`}>
            {t("Your opinion. It stays as you wrote it.")}
          </motion.p>
        </motion.figure>
        <div>
          <motion.h2 {...rise()} id="me-promise" className="text-balance font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.88] tracking-wide text-bone">
            {t("Your Article Stays Yours")}
          </motion.h2>
          <p className="mt-5 text-base leading-[1.75] text-mist">{t("You do not need our approval before you publish. We may ask to check the facts and figures about his companies or courses, only so that a wrong number does not get printed. If you want to speak to people who have learned from him, tell us. We share contact details only with their permission.")}</p>
        </div>
      </div>
      <ul className="gutter mt-12 grid gap-x-16 lg:mt-16 lg:grid-cols-2">
        {promises.map((p, k) => (
          <motion.li key={p.head} {...rise((k % 2) * 0.08)} className="grid gap-2 border-t border-veil/15 py-6 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-7">
            <h3 className="font-display text-[clamp(1.8rem,2.2vw,2.1rem)] leading-[0.95] tracking-wide text-bone">{t(p.head)}</h3>
            <p className="text-base leading-relaxed text-mist">{t(p.text)}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
