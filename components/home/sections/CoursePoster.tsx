import { photoAlt } from "@/lib/photo-alt";
import type { ReactNode } from "react";
import Image from "next/image";
import type { Course, Palette } from "./data";

export function PosterBackdrop({ palette, children, className = "" }: { palette: Palette; children?: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, ${palette.via} 0%, transparent 60%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] opacity-40 blur-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}55, transparent)` }}
      />
      <div aria-hidden className="absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" />
      {children}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
    </div>
  );
}

export function CourseArt({ course, className = "", sizes = "(max-width: 1024px) 84vw, 46vw" }: { course: Course; className?: string; sizes?: string }) {
  const a = course.palette.accent;
  return (
    <PosterBackdrop palette={course.palette} className={className}>
      {course.image ? (
        <>
          <Image src={course.image.src} alt={`${course.title} course cover: ${photoAlt(course.image.src)}`} fill sizes={sizes} quality={90} className="object-cover opacity-90" style={{ objectPosition: course.image.position ?? "50% 50%" }} />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />
        </>
      ) : (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <radialGradient id={`g-${course.id}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={a} stopOpacity="0.55" />
              <stop offset="100%" stopColor={a} stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="290" cy="120" r="130" fill={`url(#g-${course.id})`} />
          {course.id === "business-canvas" && (
            <g fill="none" stroke={a}>
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => (
                  <rect
                    key={`${r}-${c}`}
                    x={206 + c * 52}
                    y={44 + r * 52}
                    width="44"
                    height="44"
                    rx="6"
                    strokeWidth="1.6"
                    strokeOpacity={0.3 + ((r + c) % 3) * 0.22}
                    fill={(r * 3 + c) % 4 === 0 ? a : "none"}
                    fillOpacity="0.22"
                  />
                )),
              )}
              <text x="330" y="226" textAnchor="middle" fontFamily="Inter" fontSize="11" letterSpacing="3" fill={a} stroke="none" fillOpacity="0.8">
                9 STEPS
              </text>
            </g>
          )}
          {course.id === "linkedin-growth" && (
            <g fill="none" stroke={a}>
              <polyline points="190,220 236,184 272,196 312,140 356,96" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M340 92 l18 2 l-4 18" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              {[
                [236, 184],
                [272, 196],
                [312, 140],
              ].map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill={a} fillOpacity="0.8" stroke="none" />
              ))}
              <circle cx="250" cy="76" r="18" strokeWidth="2" strokeOpacity="0.6" />
              <circle cx="300" cy="56" r="12" strokeWidth="2" strokeOpacity="0.4" />
              <path d="M266 72 L290 60" strokeWidth="1.5" strokeOpacity="0.4" />
            </g>
          )}
        </svg>
      )}
    </PosterBackdrop>
  );
}
