"use client";

import { type ReactNode } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export const EASE = [0.2, 0.8, 0.2, 1] as const;

/** Fade + rise on scroll, the hero-1 house reveal. */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 34, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** The red square full-stop from the hero's "SAGAR." */
export function Dot({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`ml-[0.04em] inline-block size-[0.17em] bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000)] align-baseline ${className}`} />;
}

/** The main screen hero's crimson + violet glow wash, reused behind every section. */
export function SectionGlow({ flip = false }: { flip?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className={`absolute top-[-20%] h-[70vh] w-[75vw] rounded-full blur-2xl bg-[radial-gradient(closest-side,rgba(229,19,43,0.32),rgba(229,19,43,0.07)_55%,transparent)] ${
          flip ? "left-[-15%]" : "right-[-15%]"
        }`}
      />
      <div
        className={`absolute bottom-[-25%] h-[55vh] w-[55vw] rounded-full blur-2xl bg-[radial-gradient(closest-side,rgba(90,20,120,0.22),transparent)] ${
          flip ? "right-[-10%]" : "left-[-10%]"
        }`}
      />
    </div>
  );
}

/**
 * Section heading: "02 / ABOUT" red label, optional brush-script line,
 * giant Anton uppercase title ending in the red square dot.
 */
export function SectionTitle({
  index,
  label,
  title,
  script,
  aside,
  align = "left",
}: {
  index: string;
  label: string;
  title: string;
  script?: string;
  aside?: ReactNode;
  align?: "left" | "center";
}) {
  const center = align === "center";
  return (
    <div className={`mb-12 flex flex-wrap items-end gap-6 sm:mb-16 ${center ? "flex-col items-center text-center" : "justify-between"}`}>
      <Reveal>
        <p className={`mb-4 flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.22em] text-crimson-2 ${center ? "justify-center" : ""}`}>
          <span className="inline-block size-2 bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000)]" />
          {index} <span className="text-bone/30">/</span> {label}
        </p>
        {script && <p className="font-brush text-[clamp(1.8rem,3vw,2.6rem)] leading-none text-bone -rotate-3 origin-left">{script}</p>}
        <h2 className="font-display text-[clamp(2.5rem,6.2vw,5.4rem)] uppercase leading-[0.95] text-bone">
          {title}
          <Dot />
        </h2>
      </Reveal>
      {aside && <Reveal delay={0.1}>{aside}</Reveal>}
    </div>
  );
}

/** Primary red CTA same shape as the hero's "Explore Courses". */
export function RedButton({ href, children, external = false }: { href: string; children: ReactNode; external?: boolean }) {
  const cls =
    "group inline-flex h-14 items-center justify-between gap-6 rounded-[4px] bg-[radial-gradient(closest-side,#e5132b52,#e5132b12_55%,#0000)] px-7 text-[17px] font-bold text-bone transition hover:-translate-y-0.5 hover:bg-[#ff3d5a]";
  const icon = external ? (
    <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2.2} />
  ) : (
    <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" strokeWidth={2.2} />
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {children}
      {icon}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
      {icon}
    </Link>
  );
}

/** Secondary outline button. */
export function GhostButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex h-14 items-center gap-2 rounded-[4px] border border-white/20 px-7 text-[17px] font-semibold text-bone transition hover:border-crimson-2 hover:text-crimson-2"
    >
      {children}
    </Link>
  );
}
