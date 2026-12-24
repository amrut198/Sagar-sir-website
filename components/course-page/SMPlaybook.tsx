"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useDesktopLayout, useReducedMotionPref } from "@/components/home/fx";
import { EASE } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { dailyReport, funnel, heroChat, monthlyNumbers } from "./sales-marketing";

const CUTOUT = "/images/sagar-cutout-bw.webp";
const big = "font-serif text-[clamp(1.35rem,1.9vw,1.75rem)] italic leading-snug";

function CountExample() {
  const { t } = useLanguage();
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-12">
      <ol className="grid grid-cols-4 gap-3">
        {["asked", "heard the price", "came to see", "paid"].map((step, i) => (
          <li key={step}>
            <span className={`block font-display text-[clamp(2.6rem,4.6vw,4.6rem)] leading-none ${i === 3 ? "lg:text-[#ff3d5a]" : ""}`}>{funnel[i].count}</span>
            <span className="mt-1 block text-sm leading-snug lg:text-base">{t(step)}</span>
          </li>
        ))}
      </ol>
      <p className="text-base leading-relaxed">{t("A computer repair business, one month. The owner thought he needed more enquiries. In fact ten people never got an answer, and thirty stopped after hearing the price.")}</p>
    </div>
  );
}

function CostlyExample() {
  const { t } = useLanguage();
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12">
      <p className="text-base leading-relaxed">{t("A customer at a tailoring boutique says that next door they stitch the blouse for ₹200 less. You can say:")}</p>
      <p className={big}>&ldquo;{t("Yes, theirs may be cheaper. Ours includes one free alteration within a month and delivery on the date we promise. If the date matters for your function, that is what the extra ₹200 covers.")}&rdquo;</p>
    </div>
  );
}

function ReportExample() {
  const { t } = useLanguage();
  return (
    <dl className="grid gap-5 lg:grid-cols-2 lg:gap-12">
      {dailyReport.map((r) => {
        const values: Record<string, string | number> = { ...r, lost: t(r.lost.replace(":", ", reason:")) };
        return (
          <div key={r.day} className="grid grid-cols-[minmax(4rem,max-content)_minmax(0,1fr)] items-baseline gap-4">
            <dt className="font-display text-[clamp(2.2rem,3.6vw,3.4rem)] leading-none">{t(r.day)}</dt>
            <dd className="text-base leading-relaxed lg:text-lg">
              {t("{enquiries} enquiries, {followed} followed up, {quotes} quotes sent, {closed} closed for ₹{amount}. Lost {lost}.").replace(/\{(\w+)\}/g, (_, k) => String(values[k]))}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

function CallExample() {
  const { t } = useLanguage();
  return (
    <ol className="grid gap-4 lg:grid-cols-3 lg:gap-10">
      {heroChat.flatMap((m) =>
        m.from === "you" ? (
          <li key={m.day}>
            <span className="font-display text-2xl leading-none lg:text-3xl">{t(m.day)}</span>
            <span className="mt-1.5 block text-base leading-relaxed">&ldquo;{t(m.text)}&rdquo;</span>
          </li>
        ) : (
          []
        ),
      )}
    </ol>
  );
}

function NumbersExample() {
  const { t } = useLanguage();
  return (
    <ol className="grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
      {monthlyNumbers.map((n, i) => (
        <li key={n} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-2 text-base leading-snug">
          <span className="font-display text-2xl leading-none">{i + 1}</span> {t(n)}
        </li>
      ))}
    </ol>
  );
}

const notes: { title: string; text: string; photo: string; pos: string; example: ReactNode }[] = [
  { title: "Where customers leave", text: "Count people at each step and the weak step shows itself.", photo: "/images/gallery/reci-07.webp", pos: "40% 50%", example: <CountExample /> },
  { title: "What to say to “too costly”", text: "Answer the worry behind the words and keep your price.", photo: "/images/women/sewing.webp", pos: "55% 50%", example: <CostlyExample /> },
  { title: "How today really went", text: "One line in a notebook every evening. It takes five minutes.", photo: "/images/msme/bills.webp", pos: "50% 45%", example: <ReportExample /> },
  { title: "When to call again", text: "Most lost sales are silence. Three polite messages, then stop.", photo: "/images/msme/chair.webp", pos: "50% 55%", example: <CallExample /> },
  { title: "Which numbers matter", text: "Six of them on one page, once a month.", photo: "/images/msme/reports.webp", pos: "50% 42%", example: <NumbersExample /> },
];

/* 5. The playbook: an off-white art screen. Sagar stands in black and white in front of a tall crimson photo, with five notes around him. The chosen note changes the photo behind him and the example on the black strip. */
export function SMPlaybook() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const desktop = useDesktopLayout();
  const [at, setAt] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hover, setHover] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const seen = useInView(stage, { amount: 0.5 });
  const arrived = useInView(stage, { once: true, amount: 0.2 });
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const run = auto && seen && desktop && !hover && !reduced;

  useEffect(() => {
    if (!run) return;
    const timer = setTimeout(() => setAt((i) => (i + 1) % notes.length), 6000);
    return () => clearTimeout(timer);
  }, [run, at]);

  const note = (i: number, side: "left" | "right") => {
    const n = notes[i];
    const on = at === i;
    return (
      <li key={n.title} className="border-t border-black/15 lg:border-0">
        <button
          type="button"
          aria-pressed={on}
          onClick={() => {
            setAuto(false);
            setAt(i);
          }}
          className={`group flex w-full items-start gap-4 py-4 text-left lg:py-0 ${side === "right" ? "lg:flex-row-reverse" : ""}`}
        >
          <span className="min-w-0 flex-1 lg:w-60 lg:flex-none">
            <span className={`flex items-baseline gap-3 font-display text-[1.7rem] leading-none tracking-wide transition-colors ${on ? "text-crimson" : "group-hover:text-crimson"}`}>
              <span className="text-lg">0{i + 1}</span> {t(n.title)}
            </span>
            <span className="mt-1.5 block text-base leading-snug text-[#0b0a0d]/75">{t(n.text)}</span>
          </span>
          <span aria-hidden className={`mt-3 hidden min-w-0 flex-1 items-center lg:flex ${side === "right" ? "flex-row-reverse" : ""}`}>
            <span className={`h-0 flex-1 border-t-2 border-dotted transition-colors ${on ? "border-crimson" : "border-black/25"}`} />
            <span className={`rounded-full transition-all duration-300 ${on ? "size-3.5 bg-crimson" : "size-2 bg-black/35"}`} />
          </span>
        </button>
        {on && <div className="pb-5 lg:hidden">{n.example}</div>}
      </li>
    );
  };

  return (
    <section aria-labelledby="sm-see" data-nav-light className="mt-24 bg-paper pt-16 text-[#0b0a0d] lg:pt-20" onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}>
      <div ref={stage} className="gutter relative grid lg:h-[43rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)_minmax(0,1fr)]">
        <div className="relative z-20 flex flex-col">
          <p className="mb-2 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em]">
            <span aria-hidden className="h-px w-8 bg-crimson" /> {t("The playbook")}
          </p>
          <h2 id="sm-see" className="font-display text-[clamp(2.4rem,5vw,5rem)] leading-[0.9] tracking-wide">
            {t("What the course teaches you")} <span className="text-crimson">{t("to see")}</span>
          </h2>
          <ol className="hidden flex-1 flex-col justify-center gap-10 pb-10 lg:flex">{[0, 1].map((i) => note(i, "left"))}</ol>
        </div>

        <div className="relative mx-auto mt-8 h-[27rem] w-full max-w-[24rem] lg:mt-0 lg:h-full lg:max-w-none">
          <motion.div
            className="absolute inset-x-[8%] bottom-0 top-0 overflow-hidden bg-crimson lg:inset-x-6"
            initial={{ clipPath: reduced ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
            animate={arrived || reduced ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
            transition={{ duration: 1.1, ease: EASE }}
          >
            <motion.div className="absolute -inset-y-16 inset-x-0" style={desktop && !reduced ? { y: drift } : undefined}>
              {notes.map((n, i) => (
                <Image
                  key={n.photo}
                  src={n.photo}
                  alt={photoAlt(n.photo)}
                  fill
                  sizes="(max-width: 1024px) 200vw, 90vw"
                  quality={90}
                  style={{ objectPosition: n.pos }}
                  className={`object-cover brightness-125 contrast-125 grayscale transition-[opacity,scale] duration-1000 motion-reduce:transition-none ${at === i ? "" : "scale-110 opacity-0"}`}
                />
              ))}
            </motion.div>
            <div aria-hidden className="absolute inset-0 bg-crimson mix-blend-multiply" />
          </motion.div>
          <motion.div
            className="absolute inset-x-0 bottom-0 top-10 z-10 lg:-inset-x-8 lg:top-20"
            initial={{ y: reduced ? 0 : 70, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, delay: reduced ? 0 : 0.35, ease: EASE }}
          >
            <Image src={CUTOUT} alt={photoAlt(CUTOUT)} fill sizes="(max-width: 1024px) 80vw, 40vw" quality={90} className="object-contain object-bottom" />
          </motion.div>
        </div>

        <ol className="relative z-20 hidden flex-col justify-between py-10 lg:flex">{[2, 3, 4].map((i) => note(i, "right"))}</ol>
        <ol className="relative z-20 bg-paper pb-10 lg:hidden">{notes.map((_, i) => note(i, "left"))}</ol>
      </div>

      <div className="relative z-20 hidden bg-[#0b0a0d] text-paper lg:block">
        <div className="gutter grid min-h-48 items-center py-9">
          {notes.map((n, i) => (
            <div key={n.title} aria-hidden={i !== at} className={`[grid-area:1/1] transition-[opacity,translate,visibility] duration-500 motion-reduce:transition-none ${i === at ? "delay-150" : "invisible translate-y-4 opacity-0"}`}>
              {n.example}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
