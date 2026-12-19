"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { animate, motion, useInView } from "motion/react";
import { Check } from "lucide-react";
import { courses, framework } from "./data";
import { EASE, SectionHeading, useReducedMotionPref } from "./sectionFx";
import { RailButtons } from "./Rail";

const photos: Record<string, { src: string; position: string }> = {
  "business-1": { src: "/images/course-s1.png", position: "22% 30%" },
  "sales-marketing": { src: "/images/course-s3.png", position: "36% 20%" },
  "ultimate-bundle": { src: "/images/course-s4.png", position: "70% 25%" },
  "business-canvas": { src: "/images/sagar-sb3.png", position: "50% 25%" },
  "linkedin-growth": { src: "/images/sagar-portrait.png", position: "45% 15%" },
};

const stats = [
  { value: courses.length, suffix: "", pad: true, label: "Courses" },
  { value: 5000, suffix: "+", label: "Learners" },
  { value: 100, suffix: "+", label: "Talks" },
  { value: 200, suffix: "M+", label: "Reach" },
];

function CountUp({ value, suffix, pad }: { value: number; suffix: string; pad?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = useReducedMotionPref();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduced) return;
    const fmt = (v: number) => (pad ? String(Math.round(v)).padStart(2, "0") : Math.round(v).toLocaleString("en-IN")) + suffix;
    const c = animate(0, value, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => (el.textContent = fmt(v)) });
    return () => c.stop();
  }, [inView, reduced, value, suffix, pad]);

  return <span ref={ref}>{(pad ? String(value).padStart(2, "0") : value.toLocaleString("en-IN")) + suffix}</span>;
}

export default function Framework() {
  const rail = useRef<HTMLDivElement>(null);

  return (
    <>
      <SectionHeading
        kicker={framework.kicker}
        title={framework.title}
        aside={
          <div className="max-w-sm">
            <p className="text-sm leading-relaxed text-mist">{framework.description}</p>
            <Link
              href={framework.cta.href}
              className="group mt-4 inline-flex min-h-11 items-center gap-2 rounded-md bg-crimson px-5 text-sm font-bold text-white transition hover:bg-crimson-2"
            >
              {framework.cta.label}
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        }
      />

      <div className="gutter -mt-2 mb-2 flex flex-wrap gap-2">
        {framework.pillars.map((p) => (
          <span key={p.title} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-bone">
            <Check className="size-3.5 text-crimson-2" strokeWidth={2.5} />
            {p.title} {p.sub}
          </span>
        ))}
        <span className="inline-flex items-center rounded-full px-3 py-1.5 text-xs font-medium text-mist">Taught in simple Marathi · Online</span>
      </div>

      <div className="group/rail relative">
        <div ref={rail} className="rail gutter flex snap-x snap-mandatory gap-2 overflow-x-auto py-6">
          {courses.map((c, i) => {
            const photo = photos[c.id];
            return (
              <motion.div
                key={c.id}
                className="group relative flex h-[320px] shrink-0 snap-start items-end sm:h-[380px]"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px -5% 0px 0px" }}
                transition={{ duration: 0.7, delay: i * 0.06, ease: EASE }}
              >
                <span
                  aria-hidden
                  className="text-outline -mr-6 select-none font-display leading-[0.78] transition duration-500 group-hover:[-webkit-text-stroke-color:rgba(255,61,90,0.85)] sm:-mr-8"
                  style={{ fontSize: "clamp(13rem, 29vw, 23rem)" }}
                >
                  {i + 1}
                </span>
                <Link
                  href={c.href}
                  className="relative z-10 block h-[85%] w-[200px] overflow-hidden rounded-lg shadow-[-12px_0_30px_rgba(0,0,0,0.7)] ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-white/30 sm:w-[250px]"
                >
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                    <Image src={photo.src} alt="" fill sizes="260px" className="object-cover" style={{ objectPosition: photo.position }} />
                    <div aria-hidden className="absolute inset-0" style={{ background: c.palette.accent, mixBlendMode: "color", opacity: 0.18 }} />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />
                  </div>
                  <div className="absolute inset-0 flex flex-col justify-between p-4">
                    <span className="flex items-center justify-between">
                      <span className="text-[9px] font-bold uppercase tracking-[0.26em] text-bone/80">Course 0{i + 1}</span>
                      <span className="flex items-center gap-1 text-[9px] font-bold tracking-[0.22em] text-bone/70">
                        <span className="font-display text-sm leading-none text-crimson-2">S</span>
                        ORIGINAL
                      </span>
                    </span>
                    <span>
                      <span className="block font-display text-[2.1rem] leading-[0.92] tracking-wide text-bone">{c.title}</span>
                      <span className="mt-2 block text-[12px] leading-snug text-bone/75">{c.logline}</span>
                      <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.2em] text-crimson-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        View course →
                      </span>
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
        <RailButtons rail={rail} />
      </div>

      <dl className="gutter mt-6 grid grid-cols-2 gap-px lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            className="border-t border-white/10 px-2 py-6 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
          >
            <dd className="font-display text-[clamp(2.8rem,5vw,4.4rem)] leading-none text-bone">
              <CountUp value={s.value} suffix={s.suffix} pad={s.pad} />
            </dd>
            <dt className="mt-2 text-[10px] font-bold uppercase tracking-[0.3em] text-crimson-2">{s.label}</dt>
          </motion.div>
        ))}
      </dl>
    </>
  );
}
