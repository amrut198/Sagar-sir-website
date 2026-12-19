"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Brain, Layers, Target, type LucideIcon } from "lucide-react";
import { help, type Palette } from "./data";
import { EASE, SectionHeading, useReducedMotionPref } from "./sectionFx";

const DURATION = 5.5;
const icons: LucideIcon[] = [Brain, Layers, Target];
const labels = ["Pillar One", "Pillar Two", "Pillar Three"];

function useDesktop() {
  return useSyncExternalStore(
    (cb) => {
      const mql = window.matchMedia("(min-width: 1024px)");
      mql.addEventListener("change", cb);
      return () => mql.removeEventListener("change", cb);
    },
    () => window.matchMedia("(min-width: 1024px)").matches,
    () => true,
  );
}

function Backdrop({ palette, active }: { palette: Palette; active: boolean }) {
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, ${palette.via} 0%, transparent 60%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      <motion.div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] blur-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}66, transparent)` }}
        animate={{ opacity: active ? 0.55 : 0.2, x: active ? "-12%" : "0%" }}
        transition={{ duration: 1.2, ease: EASE }}
      />
      <div aria-hidden className="absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
    </div>
  );
}

export default function HowIHelp() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const desktop = useDesktop();
  const reduced = useReducedMotionPref();
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { amount: 0.4 });
  const playing = inView && !paused && !reduced;

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % help.length), DURATION * 1000);
    return () => clearTimeout(t);
  }, [playing, active]);

  return (
    <>
      <SectionHeading
        kicker="Top 3 · pillars"
        title="How I Help"
        aside={
          <div className="flex items-center gap-4 font-display text-2xl tracking-wide text-mist" aria-hidden>
            <span className="text-bone">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={active}
                  className="inline-block"
                  initial={{ y: "60%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-60%", opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  {String(active + 1).padStart(2, "0")}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="h-px w-10 bg-white/25" />
            <span>{String(help.length).padStart(2, "0")}</span>
          </div>
        }
      />

      <div
        ref={wrap}
        className="gutter flex flex-col gap-3 lg:h-[540px] lg:flex-row"
        onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {help.map((pillar, i) => {
          const isActive = i === active;
          const Icon = icons[i];
          return (
            <motion.button
              key={pillar.title}
              type="button"
              aria-expanded={isActive}
              aria-label={`${pillar.title}: ${pillar.description}`}
              onClick={() => setActive(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onFocus={() => setActive(i)}
              className="group relative overflow-hidden rounded-xl text-left ring-1 ring-white/10 transition-shadow duration-500 hover:ring-white/25"
              style={{ boxShadow: isActive ? `0 30px 80px -30px ${pillar.palette.accent}80` : "none" }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              animate={desktop ? { flexGrow: isActive ? 5 : 1, height: "100%" } : { flexGrow: 0, height: isActive ? 340 : 92 }}
              transition={{
                flexGrow: { duration: 0.8, ease: EASE },
                height: { duration: 0.7, ease: EASE },
                opacity: { duration: 0.7, delay: i * 0.1, ease: EASE },
                y: { duration: 0.7, delay: i * 0.1, ease: EASE },
              }}
            >
              <motion.div className="absolute inset-0" animate={{ scale: isActive ? 1.06 : 1 }} transition={{ duration: 1.4, ease: EASE }}>
                <Backdrop palette={pillar.palette} active={isActive} />
              </motion.div>

              <span
                aria-hidden
                className="text-outline pointer-events-none absolute -bottom-6 right-3 select-none font-display leading-none transition-[-webkit-text-stroke-color] duration-500"
                style={{
                  fontSize: "clamp(9rem, 16vw, 15rem)",
                  WebkitTextStrokeColor: isActive ? `${pillar.palette.accent}cc` : "rgba(244,241,236,0.18)",
                }}
              >
                {i + 1}
              </span>

              {/* collapsed label */}
              <motion.div
                aria-hidden
                className="absolute inset-0 flex items-center gap-4 px-5 lg:flex-col lg:justify-between lg:px-0 lg:py-7"
                animate={{ opacity: isActive ? 0 : 1 }}
                transition={{ duration: 0.35, delay: isActive ? 0 : 0.35 }}
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 text-bone/80">
                  <Icon className="size-4" strokeWidth={1.8} />
                </span>
                <span className="font-display text-2xl tracking-wide text-bone/85 lg:rotate-180 lg:[writing-mode:vertical-rl] lg:text-3xl">
                  {pillar.title}
                </span>
                <span className="ml-auto font-display text-xl text-mist lg:ml-0">0{i + 1}</span>
              </motion.div>

              {/* expanded content */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    key="open"
                    className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 lg:p-10"
                    initial="hidden"
                    animate="show"
                    exit={{ opacity: 0, transition: { duration: 0.2 } }}
                    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.25 } } }}
                  >
                    {[
                      <span
                        key="k"
                        className="mb-4 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em]"
                        style={{ color: pillar.palette.accent }}
                      >
                        <span
                          className="grid size-11 place-items-center rounded-full border"
                          style={{ borderColor: `${pillar.palette.accent}66`, background: `${pillar.palette.accent}1a` }}
                        >
                          <Icon className="size-5" strokeWidth={1.8} />
                        </span>
                        {labels[i]}
                      </span>,
                      <span key="t" className="block max-w-xl font-display text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[0.9] tracking-wide text-bone">
                        {pillar.title}
                      </span>,
                      <span key="d" className="mt-4 block max-w-lg text-[15px] leading-relaxed text-bone/80 sm:text-base">
                        {pillar.description}
                      </span>,
                    ].map((node, n) => (
                      <motion.div
                        key={n}
                        variants={{
                          hidden: { opacity: 0, y: 22, filter: "blur(8px)" },
                          show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: EASE } },
                        }}
                      >
                        {node}
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* progress */}
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10">
                {isActive && (
                  <motion.span
                    key={`${active}-${playing}`}
                    className="absolute inset-y-0 left-0 w-full origin-left"
                    style={{ background: pillar.palette.accent }}
                    initial={{ scaleX: playing ? 0 : 1 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: playing ? DURATION : 0, ease: "linear" }}
                  />
                )}
              </span>
            </motion.button>
          );
        })}
      </div>
    </>
  );
}
