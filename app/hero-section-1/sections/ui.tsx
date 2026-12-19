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
  return <span aria-hidden className={`ml-[0.04em] inline-block size-[0.17em] bg-blaze align-baseline ${className}`} />;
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
          <span className="inline-block size-2 bg-blaze" />
          {index} <span className="text-bone/30">/</span> {label}
        </p>
        {script && <p className="font-brush text-[clamp(1.8rem,3vw,2.6rem)] leading-none text-bone -rotate-3 origin-left">{script}</p>}
        <h2 className="font-poster text-[clamp(2.8rem,7vw,6.2rem)] uppercase leading-[0.95] text-bone">
          {title}
          <Dot />
        </h2>
      </Reveal>
      {aside && <Reveal delay={0.1}>{aside}</Reveal>}
    </div>
  );
}

/** Primary red CTA — same shape as the hero's "Explore Courses". */
export function RedButton({ href, children, external = false }: { href: string; children: ReactNode; external?: boolean }) {
  const cls =
    "group inline-flex h-14 items-center justify-between gap-6 rounded-[4px] bg-blaze px-7 text-[17px] font-bold text-bone shadow-[0_10px_30px_-8px_rgba(229,19,43,0.6)] transition hover:-translate-y-0.5 hover:bg-[#ff3d5a]";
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
