"use client";

import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import {
  AlertTriangle,
  BadgeCheck,
  Bell,
  Bike,
  Camera,
  Check,
  ChefHat,
  Flame,
  Home,
  IndianRupee,
  LayoutGrid,
  ListOrdered,
  MessageCircle,
  ShoppingBag,
  Store,
  Target,
  Truck,
  User,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { DragRail } from "@/components/home/sections/Rail";
import { useLanguage } from "@/app/i18n";
import { blocks, outcomes, week } from "./business-canvas";

type Area = (typeof blocks)[number]["area"];

const AREAS = `"par par act act val val rel rel seg seg" "par par res res val val cha cha seg seg" "cos cos cos cos cos rev rev rev rev rev"`;

/* A small Business Model Canvas. Filled blocks are tinted, the hot block is crimson, a danger block pulses. */
export function MiniCanvas({ filled = [], hot, danger, numbers = true, className = "" }: { filled?: readonly string[]; hot?: string; danger?: string; numbers?: boolean; className?: string }) {
  const reduced = useReducedMotionPref();
  return (
    <div aria-hidden className={`grid grid-cols-10 grid-rows-[1fr_1fr_0.8fr] gap-1 ${className}`} style={{ gridTemplateAreas: AREAS }}>
      {blocks.map((b) => {
        const isHot = b.area === hot;
        const isDanger = b.area === danger;
        const isFilled = filled.includes(b.area);
        return (
          <motion.span
            key={b.key}
            style={{ gridArea: b.area }}
            className={`relative flex items-start rounded-md p-1.5 transition-colors duration-500 ${
              isHot ? "bg-crimson" : isDanger ? "bg-crimson-2/25 ring-1 ring-crimson-2" : isFilled ? "bg-crimson-2/20" : "bg-veil/[0.07]"
            }`}
            animate={isDanger && !reduced ? { opacity: [1, 0.45, 1] } : undefined}
            transition={isDanger ? { duration: 1.4, repeat: Infinity } : undefined}
          >
            {numbers && <span className={`font-display text-sm leading-none ${isHot ? "text-white" : isFilled || isDanger ? "text-crimson-2" : "text-smoke"}`}>{b.n}</span>}
            {isFilled && !isHot && !isDanger && <Check className="absolute bottom-1 right-1 size-3 text-crimson-2" />}
          </motion.span>
        );
      })}
    </div>
  );
}

/* The stage every block illustration sits on. */
function Stage({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`relative overflow-hidden rounded-2xl bg-ink-3/60 p-5 ring-1 ring-veil/10 sm:p-6 ${className}`}>{children}</div>;
}

function useShow() {
  const reduced = useReducedMotionPref();
  return (delay = 0, from: { x?: number; y?: number; scale?: number } = { y: 10 }) => ({
    initial: { opacity: 0, x: reduced ? 0 : (from.x ?? 0), y: reduced ? 0 : (from.y ?? 0), scale: reduced ? 1 : (from.scale ?? 1) },
    whileInView: { opacity: 1, x: 0, y: 0, scale: 1 },
    viewport: { once: true, margin: "-15% 0px" },
    transition: { duration: 0.5, delay: reduced ? 0 : delay, ease: EASE },
  });
}

/* One small animated picture per block, drawn from the bakery example. */
function BlockArt({ area }: { area: Area }) {
  const { t } = useLanguage();
  const show = useShow();
  const chip = "inline-flex items-center gap-2 rounded-full bg-ink-2 px-3 py-1.5 text-xs font-semibold text-bone ring-1 ring-veil/15";

  switch (area) {
    case "seg":
      return (
        <Stage>
          <div className="grid grid-cols-8 gap-2">
            {Array.from({ length: 24 }, (_, i) => {
              const picked = [9, 10, 17, 18].includes(i);
              return (
                <motion.span key={i} {...show(picked ? 0.6 + i * 0.02 : i * 0.015, { scale: 0.6 })} className={`grid aspect-square place-items-center rounded-full ${picked ? "bg-crimson text-white" : "bg-veil/10 text-smoke"}`}>
                  <User className="size-3.5" />
                </motion.span>
              );
            })}
          </div>
          <motion.p {...show(0.9)} className="mt-4 text-xs text-mist">
            {t("Not “everyone”:")} <span className="font-semibold text-bone">{t("working parents in two societies")}</span>
          </motion.p>
        </Stage>
      );
    case "val":
      return (
        <Stage className="space-y-3">
          <motion.div {...show(0.1, { x: -16 })} className="flex items-center justify-between rounded-xl bg-veil/[0.05] px-4 py-3 ring-1 ring-veil/10">
            <span className="text-sm text-mist line-through decoration-crimson-2">{t("Good quality, fair price")}</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-smoke">{t("Every shop")}</span>
          </motion.div>
          <motion.div {...show(0.45, { x: 16 })} className="flex items-center justify-between gap-3 rounded-xl bg-crimson px-4 py-3">
            <span className="text-sm font-semibold text-white">{t("Eggless, made to order, same evening")}</span>
            <Check className="size-4 shrink-0 text-white" />
          </motion.div>
        </Stage>
      );
    case "cha":
      return (
        <Stage>
          <div className="flex items-center gap-4">
            <div className="flex flex-col gap-2">
              {[
                [MessageCircle, "Society WhatsApp"],
                [Camera, "Instagram page"],
                [Users, "Word of mouth"],
              ].map(([Icon, label], i) => {
                const I = Icon as typeof Camera;
                return (
                  <motion.span key={label as string} {...show(i * 0.15, { x: -14 })} className={chip}>
                    <I className="size-3.5 text-crimson-2" /> {t(label as string)}
                  </motion.span>
                );
              })}
            </div>
            <motion.span {...show(0.5)} className="h-0.5 flex-1 origin-left bg-gradient-to-r from-crimson-2/20 to-crimson-2" />
            <motion.span {...show(0.7, { scale: 0.6 })} className="grid size-14 shrink-0 place-items-center rounded-2xl bg-crimson text-white">
              <Store className="size-6" />
            </motion.span>
          </div>
        </Stage>
      );
    case "rel":
      return (
        <Stage>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">{t("Loyalty card")}</p>
          <div className="mt-3 flex gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <motion.span key={n} {...show(0.15 * n, { scale: 0.5 })} className={`grid size-11 place-items-center rounded-full text-sm font-bold ${n === 5 ? "bg-crimson text-white" : "bg-crimson-2/20 text-crimson-2"}`}>
                {n === 5 ? "%" : <Check className="size-4" />}
              </motion.span>
            ))}
          </div>
          <motion.span {...show(0.9)} className={`${chip} mt-4`}>
            <Bell className="size-3.5 text-crimson-2" /> {t("Birthday reminder list")}
          </motion.span>
        </Stage>
      );
    case "rev":
      return (
        <Stage className="space-y-3">
          {[
            ["Custom cakes", "100%", "Most income"],
            ["Cookie boxes", "42%", ""],
            ["Festive hampers", "28%", "Diwali season"],
          ].map(([label, w, tag], i) => (
            <div key={label}>
              <p className="flex justify-between text-xs text-mist">
                <span className="font-semibold text-bone">{t(label)}</span>
                <span>{t(tag)}</span>
              </p>
              <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-veil/10">
                <motion.span {...show(0.2 + i * 0.15)} className="block h-full origin-left rounded-full bg-crimson" style={{ width: w }} />
              </div>
            </div>
          ))}
          <p className="pt-1 text-[11px] text-smoke">{t("Bar lengths are illustrative.")}</p>
        </Stage>
      );
    case "res":
      return (
        <Stage>
          <ul className="grid grid-cols-2 gap-2">
            {[
              [Flame, "Oven"],
              [Home, "Kitchen space"],
              [BadgeCheck, "FSSAI registration"],
              [ChefHat, "Baking skill"],
              [Bike, "Delivery helper"],
            ].map(([Icon, label], i) => {
              const I = Icon as typeof Flame;
              return (
                <motion.li key={label as string} {...show(i * 0.1)} className="flex items-center gap-2 rounded-lg bg-ink-2 px-3 py-2 text-xs font-semibold text-bone ring-1 ring-veil/10">
                  <I className="size-3.5 text-crimson-2" /> {t(label as string)}
                </motion.li>
              );
            })}
            <motion.li {...show(0.7)} className="flex items-center gap-2 rounded-lg border border-dashed border-crimson-2/60 bg-crimson-2/10 px-3 py-2 text-xs font-semibold text-crimson-2">
              <AlertTriangle className="size-3.5" /> {t("Working capital?")}
            </motion.li>
          </ul>
        </Stage>
      );
    case "act":
      return (
        <Stage>
          <ul className="space-y-2">
            {[
              ["Baking to order", true],
              ["Logo redesign", false],
              ["Taking orders on WhatsApp", true],
              ["New menu every week", false],
              ["Timely delivery", true],
            ].map(([label, key], i) => (
              <motion.li key={label as string} {...show(i * 0.1, { x: -10 })} className={`flex items-center gap-3 text-sm ${key ? "font-semibold text-bone" : "text-smoke line-through"}`}>
                <span className={`grid size-6 place-items-center rounded-full ${key ? "bg-crimson text-white" : "bg-veil/10 text-smoke"}`}>{key ? <Check className="size-3.5" /> : <X className="size-3.5" />}</span>
                {t(label as string)}
              </motion.li>
            ))}
          </ul>
        </Stage>
      );
    case "par":
      return (
        <Stage>
          <div className="relative mx-auto h-40 max-w-xs">
            <motion.span {...show(0, { scale: 0.6 })} className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl bg-crimson text-white">
              <ChefHat className="size-7" />
            </motion.span>
            {[
              ["left-0 top-0", ShoppingBag, "Flour & cream", false],
              ["right-0 top-0", Truck, "Delivery, per trip", false],
              ["left-1/2 bottom-0 -translate-x-1/2", ShoppingBag, "Backup supplier?", true],
            ].map(([pos, Icon, label, dashed], i) => {
              const I = Icon as typeof Truck;
              return (
                <motion.span
                  key={label as string}
                  {...show(0.3 + i * 0.15, { scale: 0.7 })}
                  className={`absolute ${pos as string} inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold ${
                    dashed ? "border border-dashed border-crimson-2 text-crimson-2" : "bg-ink-2 text-bone ring-1 ring-veil/15"
                  }`}
                >
                  <I className="size-3.5" /> {t(label as string)}
                </motion.span>
              );
            })}
          </div>
        </Stage>
      );
    case "cos":
      return (
        <Stage>
          <div className="flex h-12 overflow-hidden rounded-xl">
            {[
              ["Ingredients", "28%", "bg-veil/25"],
              ["Gas & power", "14%", "bg-veil/20"],
              ["Packaging", "12%", "bg-veil/15"],
              ["Delivery", "12%", "bg-veil/10"],
              ["Her own time", "34%", "bg-crimson"],
            ].map(([label, w, c], i) => (
              <motion.span key={label} {...show(0.1 + i * 0.15, { x: -8 })} title={t(label)} className={`${c} h-full border-r border-ink`} style={{ width: w }} />
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-mist">
            {["Ingredients", "Gas & power", "Packaging", "Delivery"].map((l) => (
              <span key={l}>{t(l)}</span>
            ))}
            <span className="font-bold text-crimson-2">{t("Her own time")}</span>
          </div>
          <p className="mt-2 text-[11px] text-smoke">{t("Proportions are illustrative.")}</p>
        </Stage>
      );
  }
}

/* 4. The nine blocks as a scroll story: a canvas stays pinned and lights up the block you are reading. */
export function BCSteps() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const show = useShow();
  const current = blocks[active];

  return (
    <section id="nine-blocks" aria-label={t("The nine blocks")} className="scroll-mt-28 pt-24">
      <SectionHeading
        kicker="The 9 steps"
        title="Nine Blocks. One Page. Your Whole Business."
        aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Each block with what it asks, the mistake people most often make in it, and what a home bakery in Nashik wrote. The bakery is an illustration written for this page.")}</p>}
      />
      <div className="gutter grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="hidden lg:block">
          <div className="sticky top-28 rounded-3xl bg-ink-2 p-5 ring-1 ring-veil/10">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-smoke">{t("The canvas")}</span>
              <span className="font-display text-2xl leading-none text-crimson-2">
                {current.n} <span className="text-smoke">/ 9</span>
              </span>
            </div>
            <MiniCanvas className="aspect-[10/7]" filled={blocks.slice(0, active).map((b) => b.area)} hot={current.area} />
            <p className="mt-4 font-display text-3xl leading-none tracking-wide text-bone">{t(current.title)}</p>
            <div className="mt-4 h-1 overflow-hidden rounded-full bg-veil/10">
              <motion.span className="block h-full origin-left rounded-full bg-crimson" animate={{ scaleX: (active + 1) / 9 }} transition={{ duration: 0.5, ease: EASE }} />
            </div>
          </div>
        </div>

        <ol className="space-y-16 lg:space-y-28 lg:py-10">
          {blocks.map((b, i) => (
            <motion.li key={b.key} onViewportEnter={() => setActive(i)} viewport={{ margin: "-45% 0px -45% 0px" }} className="scroll-mt-32">
              <motion.div {...show(0)}>
                <p className="flex items-baseline gap-3">
                  <span className="font-display text-6xl leading-none text-crimson-2">{String(b.n).padStart(2, "0")}</span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-smoke">{t("Block {n} of 9").replace("{n}", String(b.n))}</span>
                </p>
                <h3 className="mt-3 font-display text-[clamp(2.4rem,4vw,3.4rem)] leading-[0.92] tracking-wide text-bone">{t(b.title)}</h3>
                <p className="mt-3 max-w-xl text-lg leading-relaxed text-bone/85">{t(b.asks)}</p>
              </motion.div>
              <div className="mt-6">
                <BlockArt area={b.area} />
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <motion.div {...show(0.1)} className="rounded-xl bg-crimson-2/[0.08] p-4 ring-1 ring-crimson-2/25">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-crimson-2">
                    <AlertTriangle className="size-4" aria-hidden /> {t("Common mistake")}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-bone/90">{t(b.mistake)}</p>
                </motion.div>
                <motion.div {...show(0.2)} className="rounded-xl bg-ink-2 p-4 ring-1 ring-veil/10">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-smoke">{t("The bakery wrote")}</p>
                  <p className="mt-2 text-sm leading-relaxed text-bone/85">{t(b.bakery)}</p>
                </motion.div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* Which blocks are done at the end of each day of the week plan. */
const weekFill: { filled: Area[]; hot?: Area; danger?: Area; label: string }[] = [
  { filled: [], hot: "seg", label: "Segment" },
  { filled: ["seg"], hot: "val", label: "Value + channels" },
  { filled: ["seg", "val", "cha"], hot: "rev", label: "Relationships + revenue" },
  { filled: ["seg", "val", "cha", "rel", "rev"], hot: "res", label: "Resources, activities, partners" },
  { filled: ["seg", "val", "cha", "rel", "rev", "res", "act", "par"], hot: "cos", label: "Costs + your salary" },
  { filled: ["seg", "val", "cha", "rel", "rev", "res", "act", "par", "cos"], label: "Three checks" },
  { filled: ["seg", "val", "rel", "rev", "res", "act", "par", "cos"], danger: "cha", label: "Change one thing" },
];

/* The one-week plan: seven cards in a drag rail, each showing how much of the canvas is done by that evening. */
export function BCWeekPlan() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  return (
    <section aria-label={t("How to use this course in one week")} className="pt-24">
      <SectionHeading
        kicker="A suggested pace"
        title="How to Use This Course in One Week"
        aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Each card shows how much of your canvas is done by that evening. Drag to see the whole week.")}</p>}
      />
      <motion.div initial={{ opacity: 0, x: reduced ? 0 : 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-8% 0px" }} transition={{ duration: 0.9, ease: EASE }}>
        <DragRail label={t("The week plan")} slideClassName="w-[80vw] sm:w-[44vw] md:w-[34vw] lg:w-[20rem]">
          {week.map((d, i) => {
            const f = weekFill[i];
            const last = i === week.length - 1;
            const done = f.filled.length + (f.hot ? 1 : 0);
            return (
              <article key={d.d} className={`flex h-full flex-col rounded-2xl p-5 ring-1 ${last ? "bg-ink-2 ring-2 ring-crimson" : "bg-ink-2 ring-veil/10"}`}>
                <div className="flex items-baseline justify-between">
                  <span className={`font-display text-5xl leading-none ${last ? "text-crimson-2" : "text-bone"}`}>{t(`Day ${d.d}`)}</span>
                  <span className={`text-[10px] font-bold uppercase tracking-[0.2em] text-crimson-2`}>{done} / 9 {t("blocks")}</span>
                </div>
                <div className={`mt-4 rounded-xl p-2.5 bg-ink-3/60`}>
                  <MiniCanvas className="aspect-[10/6]" numbers={false} filled={f.filled} hot={f.hot} danger={f.danger} />
                </div>
                <p className={`mt-4 text-xs font-bold uppercase tracking-[0.18em] ${last ? "text-crimson-2" : "text-smoke"}`}>{t(f.label)}</p>
                <p className={`mt-1 text-sm leading-relaxed text-bone/85`}>{t(d.t)}</p>
              </article>
            );
          })}
        </DragRail>
      </motion.div>
    </section>
  );
}

/* What you will have: four deliverables, each with a small picture of the thing itself. */
export function BCOutcomes() {
  const { t } = useLanguage();
  const show = useShow();
  const arts: ReactNode[] = [
    <MiniCanvas key="a" className="aspect-[10/6]" numbers={false} filled={blocks.map((b) => b.area)} />,
    <ol key="b" className="space-y-1.5">
      {["Will the society groups keep allowing posts?", "Is the price covering her time?", "One supplier, no backup"].map((r, i) => (
        <li key={r} className="flex items-center gap-2 rounded-md bg-veil/[0.06] px-2.5 py-1.5 text-[11px] text-bone/85">
          <span className={`grid size-5 shrink-0 place-items-center rounded-full text-[10px] font-bold ${i === 0 ? "bg-crimson text-white" : "bg-crimson-2/20 text-crimson-2"}`}>{i + 1}</span>
          {t(r)}
        </li>
      ))}
    </ol>,
    <div key="c" className="grid place-items-center py-2">
      <span className="relative grid size-24 place-items-center rounded-full ring-1 ring-veil/20">
        <span className="grid size-16 place-items-center rounded-full ring-1 ring-veil/25">
          <span className="grid size-9 place-items-center rounded-full bg-crimson text-white">
            <User className="size-4" />
          </span>
        </span>
      </span>
    </div>,
    <ul key="d" className="space-y-1.5 text-[11px]">
      {[
        ["Ingredients", false],
        ["Gas and electricity", false],
        ["Packaging and delivery", false],
        ["Owner's salary", true],
      ].map(([l, hot]) => (
        <li key={l as string} className={`flex items-center justify-between rounded-md px-2.5 py-1.5 ${hot ? "bg-crimson font-semibold text-white" : "bg-veil/[0.06] text-bone/85"}`}>
          {t(l as string)} <IndianRupee className="size-3" />
        </li>
      ))}
    </ul>,
  ];
  const icons = [LayoutGrid, ListOrdered, Target, Wallet];

  return (
    <section aria-label={t("What you will have at the end")} className="pt-24">
      <SectionHeading kicker="At the end" title="What You Will Have" />
      <div className="gutter">
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {outcomes.map((o, i) => {
            const Icon = icons[i];
            return (
              <motion.li key={o} {...show(i * 0.1, { y: 24 })} className="flex flex-col rounded-2xl bg-ink-2 p-5 ring-1 ring-veil/10">
                <div className="rounded-xl bg-ink-3/60 p-3 ring-1 ring-veil/10">{arts[i]}</div>
                <span className="mt-5 grid size-9 place-items-center rounded-full bg-crimson text-white">
                  <Icon className="size-4" aria-hidden />
                </span>
                <p className="mt-3 text-base leading-relaxed text-bone/90">{t(o)}</p>
              </motion.li>
            );
          })}
        </ul>
        <motion.p {...show(0.1)} className="mt-6 font-serif text-xl italic text-bone">
          {t("None of this needs special software. A printout, a pencil and an honest evening are enough.")}
        </motion.p>
      </div>
    </section>
  );
}

/* Small pictures for the problem cards: a plan that never ends, and a plan that is not there. */
export function TooLongArt() {
  const { t } = useLanguage();
  const show = useShow();
  return (
    <div aria-hidden className="relative mt-6 h-28 overflow-hidden rounded-xl bg-ink-3/60 p-4 ring-1 ring-veil/10">
      {Array.from({ length: 9 }, (_, i) => (
        <motion.span key={i} {...show(i * 0.05, { x: -10 })} className="mb-2 block h-1.5 rounded-full bg-veil/15" style={{ width: `${[92, 80, 88, 60, 95, 75, 85, 70, 90][i]}%` }} />
      ))}
      <span className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-ink-2 to-transparent" />
      <span className="absolute right-3 top-3 rounded-full bg-ink-2 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-smoke ring-1 ring-veil/15">{t("Page 1 of many")}</span>
    </div>
  );
}

export function MissingArt() {
  const reduced = useReducedMotionPref();
  return (
    <div aria-hidden className="mt-6 grid h-28 place-items-center rounded-xl border-2 border-dashed border-veil/20">
      <motion.span
        className="font-display text-5xl leading-none text-veil/30"
        animate={reduced ? undefined : { opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2.2, repeat: Infinity }}
      >
        ?
      </motion.span>
    </div>
  );
}

/* Pictures for the three checks: money in against money out, a channel reaching its segment, one block everything leans on. */
export function CheckArt({ i }: { i: number }) {
  const { t } = useLanguage();
  const show = useShow();
  if (i === 0)
    return (
      <div aria-hidden className="flex h-28 items-end gap-4 rounded-xl bg-ink-3/60 px-5 pb-4 pt-5 ring-1 ring-veil/10">
        {[
          ["Revenue after delays", "48px", "bg-crimson"],
          ["All costs + salary", "68px", "bg-veil/25"],
        ].map(([l, h, c], k) => (
          <div key={l} className="flex h-full flex-1 flex-col justify-end">
            <motion.span {...show(0.2 + k * 0.2, { y: 20 })} className={`block rounded-t-md ${c}`} style={{ height: h }} />
            <span className="mt-1.5 text-[10px] leading-tight text-mist">{t(l)}</span>
          </div>
        ))}
      </div>
    );
  if (i === 1)
    return (
      <div aria-hidden className="flex h-28 items-center gap-3 rounded-xl bg-ink-3/60 px-5 ring-1 ring-veil/10">
        <motion.span {...show(0.1, { x: -10 })} className="inline-flex items-center gap-1.5 rounded-full bg-ink-2 px-3 py-1.5 text-[11px] font-semibold text-bone ring-1 ring-veil/15">
          <MessageCircle className="size-3.5 text-crimson-2" /> {t("Channel")}
        </motion.span>
        <motion.span {...show(0.35)} className="h-0.5 flex-1 bg-crimson-2" />
        <motion.span {...show(0.6, { scale: 0.6 })} className="inline-flex items-center gap-1.5 rounded-full bg-crimson px-3 py-1.5 text-[11px] font-semibold text-white">
          <Users className="size-3.5" /> {t("Segment")} <Check className="size-3.5" />
        </motion.span>
      </div>
    );
  return (
    <div aria-hidden className="h-28 rounded-xl bg-ink-3/60 p-3 ring-1 ring-veil/10">
      <MiniCanvas className="h-full" numbers={false} filled={["seg", "val", "rel", "rev", "res", "act", "par", "cos"]} danger="cha" />
    </div>
  );
}

export const testIcons = [Users, MessageCircle, ShoppingBag, IndianRupee, BadgeCheck];
