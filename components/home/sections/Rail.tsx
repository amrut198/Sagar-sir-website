"use client";

import {
  Children,
  useEffect,
  useRef,
  useState,
  type MouseEvent as RMouseEvent,
  type PointerEvent as RPointerEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/app/i18n";

const DRAG_THRESHOLD = 6;

/* Mouse drag that tells a drag apart from a click, so dragging never triggers a link. */
export function useMouseDrag(onMove: (dx: number) => void, onStart: () => void, onEnd: () => void) {
  const d = useRef({ active: false, moved: false, startX: 0 });
  return {
    onPointerDown: (e: RPointerEvent<HTMLElement>) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      d.current = { active: true, moved: false, startX: e.clientX };
      onStart();
    },
    onPointerMove: (e: RPointerEvent<HTMLElement>) => {
      if (!d.current.active) return;
      const dx = e.clientX - d.current.startX;
      if (!d.current.moved && Math.abs(dx) > DRAG_THRESHOLD) {
        d.current.moved = true;
        e.currentTarget.setPointerCapture(e.pointerId);
      }
      if (d.current.moved) onMove(dx);
    },
    onPointerUp: () => {
      if (!d.current.active) return;
      d.current.active = false;
      if (d.current.moved) onEnd();
    },
    onPointerCancel: () => {
      d.current.active = false;
    },
    onClickCapture: (e: RMouseEvent<HTMLElement>) => {
      if (d.current.moved) {
        e.preventDefault();
        e.stopPropagation();
        d.current.moved = false;
      }
    },
    onDragStart: (e: RMouseEvent<HTMLElement>) => e.preventDefault(),
  };
}

/* Horizontal slider: swipe on touch, drag with a mouse, or use the arrows. */
export function DragRail({ children, label, slideClassName = "" }: { children: ReactNode; label: string; slideClassName?: string }) {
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
      setProgress(max > 0 ? el.scrollLeft / max : 1);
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
    const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft) || parseFloat(getComputedStyle(el).paddingLeft) || 0;
    return s.getBoundingClientRect().left - el.getBoundingClientRect().left - pad;
  };
  const page = (dir: 1 | -1) => {
    const all = slides();
    const target = dir === 1 ? all.find((s) => offsetOf(s) > 8) : [...all].reverse().find((s) => offsetOf(s) < -8);
    if (target) rail.current?.scrollBy({ left: offsetOf(target), behavior: "smooth" });
  };

  const drag = useMouseDrag(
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

  const btn =
    "grid size-11 place-items-center rounded-full border border-veil/25 text-bone transition hover:border-bone hover:bg-veil/10 disabled:pointer-events-none disabled:opacity-30";

  return (
    <div>
      <div
        ref={rail}
        role="region"
        aria-label={t(label)}
        data-cursor="drag"
        className="rail gutter flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto pb-4 select-none"
        {...drag}
      >
        {Children.map(children, (child) => (
          <div data-slide className={`shrink-0 snap-start ${slideClassName}`}>
            {child}
          </div>
        ))}
      </div>
      <div className="gutter mt-2 flex items-center gap-4">
        <div className="h-[2px] flex-1 overflow-hidden rounded bg-veil/10">
          <div className="h-full origin-left bg-[#d9b46a] transition-transform duration-150" style={{ transform: `scaleX(${Math.max(0.08, progress)})` }} />
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => page(-1)} disabled={!edges.prev} aria-label={t("Previous")} className={btn}>
            <ArrowLeft className="size-4" />
          </button>
          <button type="button" onClick={() => page(1)} disabled={!edges.next} aria-label={t("Next")} className={btn}>
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function RailButtons({ rail }: { rail: RefObject<HTMLDivElement | null> }) {
  const { t } = useLanguage();
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const update = () => {
      setCanLeft(el.scrollLeft > 8);
      setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [rail]);

  const page = (dir: 1 | -1) => {
    const el = rail.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const base =
    "absolute top-8 bottom-8 z-20 hidden w-[var(--gutter)] min-w-10 items-center justify-center bg-gradient-to-r text-3xl text-bone opacity-0 transition duration-300 group-hover/rail:opacity-100 hover:text-white [@media(hover:hover)]:flex";

  return (
    <>
      {canLeft && (
        <button type="button" aria-label={t("Scroll left")} onClick={() => page(-1)} className={`${base} left-0 from-ink/90 to-transparent`}>
          ‹
        </button>
      )}
      {canRight && (
        <button type="button" aria-label={t("Scroll right")} onClick={() => page(1)} className={`${base} right-0 from-transparent to-ink/90`}>
          ›
        </button>
      )}
    </>
  );
}
