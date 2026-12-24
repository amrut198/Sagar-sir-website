"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { Play, Shuffle } from "lucide-react";
import { useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { COLS, filters, posters, ROWS, type Filter, type Poster } from "./posters";
import { useCinema } from "./VICinema";

const RATIO = 1.32;
const GAP = 0.07;
/* These two photos have a piece of lettering at the left edge, so they are enlarged from the right. */
const lettering = ["HAWqseDSg8A", "WWqDrADNlZE"];
const mod = (n: number, m: number) => ((n % m) + m) % m;

export function Face({ p }: { p: Poster }) {
  const { t } = useLanguage();
  const size = "text-[length:calc(var(--tw)*0.15)] leading-[0.9] tracking-wide font-display";
  const len = (
    <span className="flex items-center gap-[0.4em] font-semibold text-[length:max(11px,calc(var(--tw)*0.055))]">
      <Play className="size-[0.9em] fill-current" aria-hidden /> {p.video.len}
    </span>
  );
  return p.photo ? (
    <>
      <Image src={p.src} alt={photoAlt(p.src)} fill sizes="(max-width: 700px) 50vw, 20vw" quality={90} draggable={false} className={`object-cover object-[50%_8%] transition-transform duration-700 ${lettering.includes(p.video.id) ? "origin-[100%_12%] scale-[1.24] group-hover:scale-[1.29]" : "group-hover:scale-[1.05]"}`} />
      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black via-black/50 via-25% to-transparent to-55%" />
      <span className="absolute inset-x-[7%] bottom-[5%] flex flex-col gap-[0.4em] text-paper">
        <span className={size}>{t(p.title)}</span>
        {len}
      </span>
    </>
  ) : (
    <>
      <span className={`absolute inset-x-[7%] top-[5.5%] z-10 flex flex-col gap-[0.4em] ${p.dark ? "text-[#0b0a0d]" : "text-paper"}`}>
        <span className={size}>{t(p.title)}</span>
        {len}
      </span>
      <span className="absolute inset-x-0 bottom-0 h-[70%] origin-bottom transition-transform duration-700 group-hover:scale-[1.06]">
        <Image src={p.src} alt={photoAlt(p.src)} fill sizes="(max-width: 700px) 60vw, 24vw" quality={90} draggable={false} className="object-cover object-top" />
      </span>
    </>
  );
}

/* The gallery is the page: a wall of posters without edges that drifts, and moves any way it is dragged. A subject calls its posters forward into rows. */
export function VIGallery() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const open = useCinema();
  const [filter, setFilter] = useState<Filter>("All");
  const stage = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);
  const state = useRef({ x: 0, y: 0, vx: 0, vy: 0, rail: 0, railMax: 0, hover: false, down: false, moved: false, px: 0, py: 0, tw: 0, since: 0 });
  const wanted = useRef<Filter>("All");
  const matches = filter === "All" ? posters : posters.filter((p) => p.tags.includes(filter));

  useEffect(() => {
    const el = stage.current!;
    const s = state.current;
    const spot = posters.map(() => ({ m: 0, gx: 0, gy: 0, gs: 1, on: false }));
    let W = 0;
    let H = 0;
    let base = 0;
    let visible = true;
    let raf = 0;
    let before = performance.now();

    const measure = () => {
      const first = !W;
      W = el.clientWidth;
      H = el.clientHeight;
      base = panel.current!.offsetHeight;
      s.tw = W < 700 ? Math.max(W * 0.46, H * 0.245) : Math.max(W * 0.165, H * 0.245);
      el.style.setProperty("--tw", `${s.tw}px`);
      if (first) {
        s.x = -s.tw * 0.45;
        s.y = -s.tw * 0.5;
      }
    };

    // Rows of the largest posters that fit above the panel; on a phone, one row that slides.
    const place = (n: number) => {
      const top = W < 700 ? 88 : 104;
      const room = H - base - top - 24;
      const side = W < 700 ? 16 : Math.min(56, W * 0.04);
      const gap = W < 700 ? 12 : 16;
      let cols = n;
      let w = Math.min(room / RATIO, W * 0.7);
      if (W >= 700) {
        w = 0;
        for (let c = 1; c <= n; c++) {
          const r = Math.ceil(n / c);
          const fit = Math.min((W - side * 2 - gap * (c - 1)) / c, (room - gap * (r - 1)) / r / RATIO, s.tw * 1.35);
          if (fit > w + 0.5) {
            w = fit;
            cols = c;
          }
        }
      }
      const rows = Math.ceil(n / cols);
      const wide = cols * w + (cols - 1) * gap;
      const tall = rows * w * RATIO + (rows - 1) * gap;
      s.railMax = Math.max(0, wide + side * 2 - W);
      const left = s.railMax ? side : (W - wide) / 2;
      return (k: number) => {
        const row = Math.floor(k / cols);
        const inRow = row === rows - 1 ? n - row * cols : cols;
        const shift = s.railMax ? 0 : ((cols - inRow) * (w + gap)) / 2;
        return { x: left + shift + (k % cols) * (w + gap), y: top + (room - tall) / 2 + row * (w * RATIO + gap), s: w / s.tw };
      };
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - before) / 1000);
      before = now;
      if (!visible) return;
      const all = wanted.current === "All";
      if (!s.down) {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        const calm = Math.exp(-dt * 3);
        s.vx *= calm;
        s.vy *= calm;
        if (all && !s.hover && !reduced) {
          s.x -= 16 * dt;
          s.y -= 9 * dt;
        }
      }
      s.rail = Math.min(0, Math.max(-s.railMax, s.rail + (s.down ? 0 : s.vx * dt)));
      const th = s.tw * RATIO;
      const stepX = s.tw * (1 + GAP);
      const stepY = th + s.tw * GAP;
      const chosen = posters.map((p, i) => (p.tags.includes(wanted.current) ? i : -1)).filter((i) => i >= 0);
      const at = all ? null : place(chosen.length);
      posters.forEach((_, i) => {
        const tile = tiles.current[i];
        if (!tile) return;
        const q = spot[i];
        const col = Math.floor(i / ROWS);
        const cx = mod(col * stepX + s.x + s.tw, COLS * stepX) - s.tw;
        const cy = mod((i % ROWS) * stepY + (col % 2) * stepY * 0.5 + s.y + th, ROWS * stepY) - th;
        const k = all ? -1 : chosen.indexOf(i);
        const wait = Math.max(0, k) * 24;
        const ease = reduced ? 1 : now - s.since < wait ? 0 : 1 - Math.exp(-dt * 6.5);
        if (at && k >= 0) {
          const g = at(k);
          const jump = !q.on || q.m < 0.02 ? 1 : ease;
          q.gx += (g.x - q.gx) * jump;
          q.gy += (g.y - q.gy) * jump;
          q.gs += (g.s - q.gs) * jump;
        }
        q.on = k >= 0;
        q.m += ((q.on ? 1 : 0) - q.m) * ease;
        if (!all && !q.on && q.m < 0.01) q.m = 0;
        const x = cx + (q.gx + s.rail - cx) * q.m;
        const y = cy + (q.gy - cy) * q.m;
        const scale = 1 + (q.gs - 1) * q.m;
        tile.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        tile.style.zIndex = q.on ? "2" : "1";
        const away = !all && !q.on;
        tile.style.opacity = away ? "0" : "1";
        tile.style.pointerEvents = away ? "none" : "auto";
        tile.tabIndex = away ? -1 : 0;
      });
      el.style.visibility = "visible";
    };

    measure();
    const size = new ResizeObserver(measure);
    size.observe(el);
    size.observe(panel.current!);
    const eye = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    eye.observe(el);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      size.disconnect();
      eye.disconnect();
    };
  }, [reduced]);

  const choose = (f: Filter, at: number) => {
    const s = state.current;
    s.since = at;
    s.rail = 0;
    s.vx = 0;
    s.vy = 0;
    wanted.current = f;
    setFilter(f);
  };

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    Object.assign(state.current, { down: true, moved: false, px: e.clientX, py: e.clientY, vx: 0, vy: 0 });
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    if (e.pointerType === "mouse") s.hover = true;
    if (!s.down) return;
    const dx = e.clientX - s.px;
    const dy = e.pointerType === "mouse" ? e.clientY - s.py : 0;
    if (!s.moved && Math.hypot(dx, dy) < 6) return;
    if (!s.moved) {
      s.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    s.px = e.clientX;
    s.py = e.clientY;
    if (wanted.current === "All") {
      s.x += dx;
      s.y += dy;
    } else {
      s.rail += dx;
    }
    s.vx = s.vx * 0.6 + dx * 60 * 0.4;
    s.vy = wanted.current === "All" ? s.vy * 0.6 + dy * 60 * 0.4 : 0;
  };
  const up = () => {
    state.current.down = false;
  };

  return (
    <section aria-labelledby="videos-title" className="relative h-[100svh] min-h-[40rem] overflow-clip bg-ink">
      <div
        ref={stage}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onPointerLeave={() => {
          state.current.hover = false;
        }}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          if (!state.current.moved) return;
          e.preventDefault();
          e.stopPropagation();
          state.current.moved = false;
        }}
        style={{ visibility: "hidden" }}
        className="absolute inset-0 cursor-grab touch-pan-y select-none overflow-clip active:cursor-grabbing"
      >
        {posters.map((p, i) => (
          <button
            key={p.video.id}
            ref={(el) => {
              tiles.current[i] = el;
            }}
            type="button"
            onClick={(e) => open({ video: p.video, list: matches, from: e.currentTarget.getBoundingClientRect() })}
            onFocus={(e) => {
              // A poster reached with the keyboard is brought to the middle of the wall.
              if (!e.currentTarget.matches(":focus-visible")) return;
              const r = e.currentTarget.getBoundingClientRect();
              const s = state.current;
              s.hover = true;
              if (wanted.current === "All") {
                s.x += window.innerWidth / 2 - r.left - r.width / 2;
                s.y += window.innerHeight * 0.4 - r.top - r.height / 2;
              } else s.rail += window.innerWidth / 2 - r.left - r.width / 2;
            }}
            aria-label={`${t("Play video:")} ${t(p.video.title)} (${p.video.len})`}
            style={{ backgroundColor: p.bg }}
            className="group absolute left-0 top-0 aspect-[1/1.32] w-(--tw) origin-top-left overflow-hidden rounded-2xl text-left transition-opacity duration-500 will-change-transform focus-visible:!-outline-offset-4"
          >
            <Face p={p} />
          </button>
        ))}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-10 h-32 bg-gradient-to-b from-ink via-ink/75 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-ink from-72% to-transparent pt-24 lg:from-58% lg:pt-32">
        <div ref={panel} className="gutter flex flex-col gap-4 pb-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10 lg:pb-9">
          <h1 id="videos-title" className="shrink-0">
            <span className="block text-base font-semibold text-crimson-2">{t("Sagar Babar on YouTube, in Marathi")}</span>{" "}
            <span className="mt-1.5 block text-balance font-display text-[clamp(2.9rem,5.4vw,5.6rem)] uppercase leading-[0.86] tracking-wide text-bone">{t("One problem at a time")}</span>
          </h1>
          <div role="group" aria-label={t("Choose a subject")} className="rail pointer-events-auto -mx-(--gutter) flex gap-2 overflow-x-auto px-(--gutter) lg:mx-0 lg:flex-wrap lg:justify-end lg:px-0">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={f === filter}
                onClick={(e) => choose(f, e.timeStamp)}
                className={`min-h-12 shrink-0 rounded-full px-5 text-base font-semibold transition-colors ${f === filter ? "bg-crimson text-white" : "bg-ink-3 text-bone hover:bg-bone hover:text-ink"}`}
              >
                {t(f)}
              </button>
            ))}
            <button type="button" onClick={() => open({ video: matches[Math.floor(Math.random() * matches.length)].video, list: matches })} className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full border border-veil/30 px-5 text-base font-semibold text-bone transition-colors hover:border-bone">
              <Shuffle className="size-4" aria-hidden /> {t("Surprise me")}
            </button>
          </div>
        </div>
      </div>
      <p aria-live="polite" className="sr-only">
        {matches.length} {t("videos")}
      </p>
    </section>
  );
}
