"use client";

import { useState } from "react";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { GraduationCap, Landmark, RotateCw, Store, type LucideIcon } from "lucide-react";
import { audience, audienceIntro } from "./data";
import { EASE, SectionHeading, useFinePointer, useReducedMotionPref } from "./sectionFx";
import { useLanguage } from "@/app/i18n";

const icons: LucideIcon[] = [GraduationCap, Store, Landmark];
const scale = ["Individuals", "Businesses", "Ecosystems"];
const heights = ["lg:h-[400px]", "lg:h-[460px]", "lg:h-[520px]"];
const ctas = [
  { label: "Start Business 1.0", href: "/courses/business-1.0" },
  { label: "Apply for Mentorship", href: "/mentorship" },
  { label: "Talk to us", href: "/contact" },
];

export default function Audience() {
  const reduced = useReducedMotionPref();
  const { t } = useLanguage();

  return (
    <>
      <SectionHeading kicker={t("3 Pathways")} title={t("Who I Work With")} aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t(audienceIntro)}</p>} />

      <div className="gutter relative">
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-x-[var(--gutter)] bottom-6 hidden h-[78%] w-[calc(100%-2*var(--gutter))] lg:block"
          viewBox="0 0 1000 400"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="audienceGrowth" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#ff7a45" />
              <stop offset="0.5" stopColor="#d9b46a" />
              <stop offset="1" stopColor="#ff6f91" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 20 380 C 260 370, 330 260, 500 230 S 800 60, 985 20"
            fill="none"
            stroke="url(#audienceGrowth)"
            strokeWidth="2"
            strokeDasharray="1 0"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: reduced ? 1 : 0, opacity: 0.25 }}
            whileInView={{ pathLength: 1, opacity: 0.55 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 2, delay: 0.6, ease: EASE }}
          />
        </svg>

        <div className="relative grid gap-5 md:grid-cols-3 lg:items-end lg:gap-6">
          {audience.map((a, i) => (
            <FlipCard key={a.title} index={i} />
          ))}
        </div>
      </div>
    </>
  );
}

function FlipCard({ index }: { index: number }) {
  const a = audience[index];
  const Icon = icons[index];
  const hue = a.palette.accent;
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const { t } = useLanguage();
  const [flipped, setFlipped] = useState(false);
  const toggle = () => setFlipped((f) => !f);

  return (
    <motion.div
      className={`relative h-[380px] [perspective:1400px] ${heights[index]}`}
      initial={{ opacity: 0, y: 90 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.9, delay: index * 0.18, ease: EASE }}
      onPointerEnter={(e) => fine && e.pointerType === "mouse" && setFlipped(true)}
      onPointerLeave={(e) => fine && e.pointerType === "mouse" && setFlipped(false)}
    >
      <motion.div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${t(a.title)}. ${t(a.tagline)}. ${t("Approach")}: ${t(a.approach)}`}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        }}
        className="relative h-full w-full cursor-pointer rounded-2xl outline-none [transform-style:preserve-3d] focus-visible:ring-2 focus-visible:ring-crimson-2"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={reduced ? { duration: 0 } : { duration: 0.85, ease: EASE }}
      >
        {/* front */}
        <div
          className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl p-6 ring-1 ring-white/10 [backface-visibility:hidden] sm:p-7"
          style={{
            background: `radial-gradient(120% 70% at 20% 0%, ${a.palette.via} 0%, ${a.palette.from} 50%, ${a.palette.to} 100%)`,
          }}
        >
          <div aria-hidden className="absolute -right-20 -top-20 size-64 rounded-full blur-3xl" style={{ background: hue, opacity: 0.22 }} />
          <div aria-hidden className="absolute inset-0 opacity-[0.15] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" />

          <div className="relative flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: hue }}>
              {t("Pathway")} 0{index + 1}
            </span>
            <span className="rounded-full border border-white/15 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.22em] text-paper/70">
              {t(scale[index])}
            </span>
          </div>

          <motion.span
            className="relative mt-8 grid size-16 place-items-center rounded-2xl"
            style={{ background: `${hue}1f`, color: hue, boxShadow: `inset 0 0 0 1px ${hue}55, 0 0 40px ${hue}40` }}
            animate={reduced ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden
          >
            <Icon className="size-7" strokeWidth={1.7} />
          </motion.span>

          <div className="relative mt-auto">
            <h3 className="font-display text-[clamp(1.9rem,2.6vw,2.6rem)] leading-[0.95] tracking-wide text-paper">{t(a.title)}</h3>
            <span className="mt-3 inline-flex rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0b0a0d]" style={{ background: hue }}>
              {t(a.tagline)}
            </span>
            <span className="mt-5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-haze">
              <RotateCw className="size-3.5" strokeWidth={2} aria-hidden />
              {t(fine ? "Hover to see the approach" : "Tap to see the approach")}
            </span>
          </div>
        </div>

        {/* back */}
        <div
          className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl bg-ink-2 p-6 [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-7"
          style={{ boxShadow: `inset 0 0 0 1px ${hue}66, 0 30px 80px -30px ${hue}80` }}
        >
          <div aria-hidden className="absolute -bottom-24 -left-16 size-72 rounded-full blur-3xl" style={{ background: hue, opacity: 0.16 }} />
          <div className="relative flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl" style={{ background: `${hue}1f`, color: hue }} aria-hidden>
              <Icon className="size-5" strokeWidth={1.8} />
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: hue }}>
              {t("Approach")}
            </span>
          </div>

          <p className="relative mt-6 font-serif text-[clamp(1.5rem,2.1vw,2rem)] italic leading-[1.2] text-bone">&ldquo;{t(a.approach)}&rdquo;</p>

          <div className="relative mt-auto">
            <p className="mb-4 text-base leading-relaxed text-mist">
              <span className="font-semibold text-bone/90">{t(a.title)}</span> {t(a.tagline)}
            </p>
            <Link
              href={ctas[index].href}
              onClick={(e) => e.stopPropagation()}
              tabIndex={flipped ? 0 : -1}
              className="group/cta inline-flex min-h-11 items-center gap-2 rounded-md px-5 text-sm font-bold text-[#0b0a0d] transition hover:brightness-110"
              style={{ background: hue }}
            >
              {t(ctas[index].label)}
              <span className="transition-transform group-hover/cta:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
