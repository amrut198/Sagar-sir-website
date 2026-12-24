"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import Link from "@/components/shared/SiteLink";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useLenis } from "lenis/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { courses } from "@/components/home/sections/data";
import { CourseArt } from "@/components/home/sections/CoursePoster";
import { useMouseDrag } from "@/components/home/sections/Rail";
import { EASE, RevealText, Tilt, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { books } from "./worksheet-books";

/* The books section, built like the home page's "Our Courses": pinned and scrolled sideways on desktop, a swipe rail elsewhere. */

function useDesktop() {
  return useSyncExternalStore(
    (cb) => {
      const mql = window.matchMedia("(min-width: 1024px)");
      mql.addEventListener("change", cb);
      return () => mql.removeEventListener("change", cb);
    },
    () => window.matchMedia("(min-width: 1024px)").matches,
    () => false,
  );
}

function SlideButtons({ onPrev, onNext, canPrev, canNext }: { onPrev: () => void; onNext: () => void; canPrev: boolean; canNext: boolean }) {
  const { t } = useLanguage();
  const cls =
    "grid size-12 place-items-center rounded-full border border-veil/25 text-bone transition hover:border-bone hover:bg-veil/10 disabled:pointer-events-none disabled:opacity-30";
  return (
    <div className="flex gap-2">
      <button type="button" onClick={onPrev} disabled={!canPrev} aria-label={t("Previous book")} className={cls}>
        <ArrowLeft className="size-5" />
      </button>
      <button type="button" onClick={onNext} disabled={!canNext} aria-label={t("Next book")} className={cls}>
        <ArrowRight className="size-5" />
      </button>
    </div>
  );
}

function Intro({ hint, buttons }: { hint: string; buttons: ReactNode }) {
  const { t } = useLanguage();
  return (
    <div className="flex w-full shrink-0 flex-col justify-center lg:w-[34vw]">
      <p className="mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson-2">
        <span className="h-px w-8 bg-crimson-2" /> {books.length} {t("Books")}
      </p>
      <RevealText as="h2" text={t("The Books")} className="font-display text-[clamp(3.5rem,9vw,8rem)] leading-[0.85] text-bone" />
      <p className="mt-4 max-w-sm text-base leading-relaxed text-mist">{t("One printed book for each course, sold to people who have bought the matching course.")}</p>
      <div className="mt-6 flex items-center gap-4">
        {buttons}
        <p className="text-xs tracking-[0.24em] text-smoke">{t(hint)}</p>
      </div>
    </div>
  );
}

function BookCard({ b, index }: { b: (typeof books)[number]; index: number }) {
  const { t } = useLanguage();
  const course = courses.find((c) => c.id === b.id)!;
  return (
    <motion.article
      className="w-[84vw] shrink-0 snap-start sm:w-[62vw] lg:w-[46vw] xl:w-[42vw]"
      initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px -10% 0px 0px" }}
      transition={{ duration: 0.9, delay: index * 0.08, ease: EASE }}
    >
      <Tilt max={5} className="group rounded-2xl">
        <a
          href={b.url}
          target="_blank"
          rel="noopener noreferrer"
          draggable={false}
          data-cursor="view"
          aria-label={`${t("Order the book")}: ${t(b.title)}, ${b.price}`}
          className="relative block aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/10 transition duration-500 group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] group-hover:ring-white/25 sm:aspect-[16/12] lg:aspect-auto lg:h-[66vh]"
        >
          <div className="absolute inset-0 overflow-hidden rounded-2xl">
            <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]">
              <CourseArt course={course} />
            </div>
          </div>

          <div className="absolute left-5 top-5 flex items-center gap-2 sm:left-7 sm:top-7">
            <span className="font-display text-xl leading-none text-crimson-2">S</span>
            <span className="text-[10px] font-bold tracking-[0.34em] text-paper/80">{t("WORKSHEET BOOK")}</span>
          </div>
          <span className="absolute right-5 top-5 rounded border border-white/30 px-1.5 py-px text-[10px] font-bold text-paper sm:right-7 sm:top-7">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 [transform:translateZ(40px)]">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-haze">{b.meta ? t(b.meta) : t("Goes with {course}").replace("{course}", t(b.goesWith))}</p>
            <h3 className="font-display text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.88] tracking-wide text-paper">{t(b.title)}</h3>
            <p className="mt-3 max-w-md text-base leading-relaxed text-paper/75">{t(b.text)}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="flex min-h-11 items-center gap-2 rounded-md bg-paper px-5 text-sm font-bold text-[#0b0a0d] transition group-hover:bg-white">▶ {t("Order the book")}</span>
              <span className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-paper">{b.price}</span>
                <s className="text-sm text-haze">{b.mrp}</s>
              </span>
              {b.meta && <span className="rounded-full border border-white/25 bg-black/40 px-3 py-1 text-[11px] font-semibold text-paper backdrop-blur">{t("Goes with {course}").replace("{course}", t(b.goesWith))}</span>}
            </div>
          </div>
        </a>
      </Tilt>
    </motion.article>
  );
}

function Outro() {
  const { t } = useLanguage();
  return (
    <Link
      href="/courses/which-course"
      data-cursor="link"
      className="group flex aspect-[3/4] w-[70vw] shrink-0 snap-start flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-veil/15 p-6 text-center transition hover:border-crimson-2/60 sm:w-[44vw] lg:aspect-auto lg:h-[66vh] lg:w-[24vw]"
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-veil/25 text-2xl text-bone transition group-hover:scale-110 group-hover:border-crimson-2 group-hover:text-crimson-2">↗</span>
      <span className="font-display text-3xl tracking-wide text-bone">{t("No course yet?")}</span>
      <span className="text-sm text-mist">{t("The books follow the lessons. Find the right course first.")}</span>
    </Link>
  );
}

/* Desktop: page scroll moves the track sideways. Arrows and drag scroll the page to the matching point. */
function PinnedBooks() {
  const { t } = useLanguage();
  const lenis = useLenis();
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const distMV = useMotionValue(0);
  const dragStartY = useRef(0);
  const [edges, setEdges] = useState({ prev: false, next: true });

  useLayoutEffect(() => {
    const measure = () => {
      if (!track.current) return;
      const d = Math.max(0, track.current.scrollWidth - window.innerWidth);
      setDist(d);
      distMV.set(d);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [distMV]);

  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const raw = useTransform([scrollYProgress, distMV], ([p, d]: number[]) => -p * d);
  const x = useSpring(raw, { stiffness: 120, damping: 30, mass: 0.4 });

  useEffect(
    () =>
      scrollYProgress.on("change", (p) => {
        setEdges({ prev: p > 0.01, next: p < 0.99 });
      }),
    [scrollYProgress],
  );

  const wrapTop = () => {
    let y = 0;
    for (let n: HTMLElement | null = wrap.current; n; n = n.offsetParent as HTMLElement | null) y += n.offsetTop;
    return y;
  };
  const shift = () => Math.min(dist, Math.max(0, window.scrollY - wrapTop()));
  const stops = () => {
    const el = track.current;
    if (!el) return [0];
    const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    return [...el.querySelectorAll<HTMLElement>("[data-slide]")].map((s) => Math.min(dist, Math.max(0, s.offsetLeft - pad)));
  };
  const scrollToShift = (s: number, immediate = false) => {
    const y = wrapTop() + s;
    if (lenis) lenis.scrollTo(y, { immediate, duration: 0.9 });
    else window.scrollTo({ top: y, behavior: immediate ? "auto" : "smooth" });
  };
  const page = (dir: 1 | -1) => {
    const cur = shift();
    const all = stops();
    const target = dir === 1 ? (all.find((s) => s > cur + 8) ?? dist) : ([...all].reverse().find((s) => s < cur - 8) ?? 0);
    scrollToShift(target);
  };

  const dragHandlers = useMouseDrag(
    (dx) => scrollToShift(Math.min(dist, Math.max(0, dragStartY.current - dx)), true),
    () => {
      dragStartY.current = shift();
    },
    () => {
      const cur = shift();
      const nearest = stops().reduce((a, b) => (Math.abs(b - cur) < Math.abs(a - cur) ? b : a), 0);
      scrollToShift(nearest);
    },
  );

  return (
    <div ref={wrap} style={{ height: `calc(100vh + ${dist}px)` }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden" {...dragHandlers}>
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(50%_60%_at_70%_50%,rgba(229,19,43,0.10),transparent_70%)]" />
        <motion.div ref={track} style={{ x }} className="gutter relative flex select-none items-center gap-8 pr-[12vw]" data-cursor="drag">
          <div data-slide className="flex shrink-0">
            <Intro hint="SCROLL OR DRAG TO BROWSE" buttons={<SlideButtons onPrev={() => page(-1)} onNext={() => page(1)} canPrev={edges.prev} canNext={edges.next} />} />
          </div>
          {books.map((b, i) => (
            <div key={b.id} data-slide className="flex shrink-0">
              <BookCard b={b} index={i} />
            </div>
          ))}
          <div data-slide className="flex shrink-0">
            <Outro />
          </div>
        </motion.div>
        <div className="gutter absolute inset-x-0 bottom-8 flex items-center gap-4">
          <span className="text-[10px] font-bold tracking-[0.3em] text-smoke">{t("BOOKS")}</span>
          <div className="h-[2px] flex-1 overflow-hidden rounded bg-veil/10">
            <motion.div className="h-full origin-left bg-crimson" style={{ scaleX: scrollYProgress }} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* Mobile and reduced motion: a swipe slider with arrows and mouse drag. */
function RailBooks() {
  const { t } = useLanguage();
  const rail = useRef<HTMLDivElement>(null);
  const startLeft = useRef(0);
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ prev: false, next: true });

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 0);
      setEdges({ prev: el.scrollLeft > 8, next: el.scrollLeft < max - 8 });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const slides = () => [...(rail.current?.querySelectorAll<HTMLElement>("[data-slide]") ?? [])];
  const offsetOf = (s: HTMLElement) => {
    const el = rail.current!;
    const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    return s.getBoundingClientRect().left - el.getBoundingClientRect().left - pad;
  };
  const page = (dir: 1 | -1) => {
    const all = slides();
    const target = dir === 1 ? all.find((s) => offsetOf(s) > 8) : [...all].reverse().find((s) => offsetOf(s) < -8);
    if (target) rail.current?.scrollBy({ left: offsetOf(target), behavior: "smooth" });
  };

  const dragHandlers = useMouseDrag(
    (dx) => {
      if (!rail.current) return;
      rail.current.style.scrollSnapType = "none";
      rail.current.scrollLeft = startLeft.current - dx;
    },
    () => {
      if (rail.current) startLeft.current = rail.current.scrollLeft;
    },
    () => {
      const el = rail.current;
      if (!el) return;
      const nearest = slides().reduce<HTMLElement | null>((b, s) => (!b || Math.abs(offsetOf(s)) < Math.abs(offsetOf(b)) ? s : b), null);
      if (nearest) el.scrollBy({ left: offsetOf(nearest), behavior: "smooth" });
      window.setTimeout(() => {
        el.style.scrollSnapType = "";
      }, 450);
    },
  );

  return (
    <div className="py-6">
      <div className="gutter mb-6">
        <Intro hint="SWIPE TO BROWSE" buttons={<SlideButtons onPrev={() => page(-1)} onNext={() => page(1)} canPrev={edges.prev} canNext={edges.next} />} />
      </div>
      <div ref={rail} data-cursor="drag" className="rail gutter flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto pb-6 select-none [&_[data-slide]]:snap-start" {...dragHandlers}>
        {books.map((b, i) => (
          <div key={b.id} data-slide className="flex shrink-0">
            <BookCard b={b} index={i} />
          </div>
        ))}
        <div data-slide className="flex shrink-0">
          <Outro />
        </div>
      </div>
      <div className="gutter flex items-center gap-4">
        <span className="text-[10px] font-bold tracking-[0.3em] text-smoke">{t("BOOKS")}</span>
        <div className="h-[2px] flex-1 overflow-hidden rounded bg-veil/10">
          <div className="h-full origin-left bg-crimson transition-transform duration-150" style={{ transform: `scaleX(${Math.max(0.06, progress)})` }} />
        </div>
      </div>
    </div>
  );
}

export function BKBooks() {
  const { t } = useLanguage();
  const desktop = useDesktop();
  const reduced = useReducedMotionPref();
  return (
    <section id="books" aria-label={t("The books")} className="scroll-mt-20 pt-16">
      {desktop && !reduced ? <PinnedBooks /> : <RailBooks />}
    </section>
  );
}
