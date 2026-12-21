"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useTrackProgress } from "./progress";
import { useDesktopLayout, useReducedMotionPref } from "../fx";

export default function Scene({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useTrackProgress(id, ref);
  const desktop = useDesktopLayout();
  const reduced = useReducedMotionPref();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.75"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.4, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.97, 1]);

  return (
    <motion.section
      id={id}
      ref={ref}
      style={desktop && !reduced ? { opacity, scale } : undefined}
      className={`relative scroll-mt-16 sm:py-16 py-8   ${className}`}
    >
      {children}
    </motion.section>
  );
}
