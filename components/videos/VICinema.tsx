"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Play, X } from "lucide-react";
import { useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import type { Video } from "./data";
import { posterOf, posters, type Poster } from "./posters";

type Show = { video: Video; list: Poster[]; from?: DOMRect };
const CinemaContext = createContext<(show: Omit<Show, "list"> & { list?: Poster[] }) => void>(() => {});
export const useCinema = () => useContext(CinemaContext);

const FULL = "inset(0px 0px 0px 0px round 0px)";
const frame = (r?: DOMRect) => (r ? `inset(${r.top}px ${window.innerWidth - r.right}px ${window.innerHeight - r.bottom}px ${r.left}px round 16px)` : "inset(48% 48% 48% 48% round 16px)");

/* The poster that was pressed opens until it fills the screen, and the video plays there. YouTube loads only at that moment. */
export function CinemaProvider({ children }: { children: ReactNode }) {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const dialog = useRef<HTMLDialogElement>(null);
  const [show, setShow] = useState<Show | null>(null);
  const isOpen = show !== null;

  useEffect(() => {
    const el = dialog.current;
    if (!isOpen || !el || el.open) return;
    el.showModal();
    document.documentElement.style.overflow = "hidden";
    el.animate({ clipPath: [frame(show.from), FULL] }, { duration: reduced ? 0 : 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  const close = () => {
    const el = dialog.current;
    if (!el) return;
    const out = el.animate({ clipPath: [FULL, frame(show?.from)] }, { duration: reduced ? 0 : 420, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "forwards" });
    out.onfinish = () => {
      el.close();
      out.cancel();
      setShow(null);
    };
  };

  const list = show?.list ?? [];
  const at = list.findIndex((p) => p.video.id === show?.video.id);
  const go = (step: number) => show && setShow({ ...show, from: undefined, video: list[(Math.max(at, 0) + step + list.length) % list.length].video });
  const next = show ? Array.from({ length: Math.min(6, list.length - 1) }, (_, k) => list[(at + 1 + k) % list.length]) : [];
  const poster = show && posterOf(show.video.id);
  const round = "grid size-12 shrink-0 place-items-center rounded-full border border-white/30 text-white transition-colors hover:border-white hover:bg-white/10";

  return (
    <CinemaContext.Provider value={(s) => setShow({ ...s, list: s.list ?? posters })}>
      {children}
      <dialog
        ref={dialog}
        aria-label={show ? t(show.video.title) : undefined}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onKeyDown={(e) => {
          if (list.length < 2) return;
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        data-lenis-prevent
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto overflow-x-hidden bg-[#07070a] p-0 text-paper backdrop:bg-black/60"
      >
        {show && (
          <div className="relative flex min-h-full flex-col">
            <div aria-hidden className="absolute inset-x-0 top-0 h-[70%] transition-colors duration-700" style={{ backgroundColor: poster && !poster.dark ? poster.bg : "#6e0d1d" }} />
            <div aria-hidden className="absolute inset-x-0 top-0 h-[70%] bg-gradient-to-b from-black/10 to-[#07070a]" />
            <div className="gutter relative flex items-center justify-between gap-4 pt-4 lg:pt-5">
              <p className="text-base font-semibold">{at >= 0 ? `${at + 1} / ${list.length}` : ""}</p>
              <button type="button" onClick={close} aria-label={t("Close the video")} className={round}>
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <div className="gutter relative my-auto py-4">
              <div className="mx-auto w-full max-w-[min(72rem,calc((100dvh-21rem)*16/9))] max-lg:max-w-none">
                <div className="relative -mx-(--gutter) aspect-video overflow-hidden bg-black sm:mx-0 sm:rounded-2xl">
                  <iframe
                    key={show.video.id}
                    src={`https://www.youtube-nocookie.com/embed/${show.video.id}?autoplay=1&rel=0&playsinline=1`}
                    title={t(show.video.title)}
                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="absolute inset-0 size-full"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-5">
                  <h2 aria-live="polite" className="text-balance font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-[0.95] tracking-wide">
                    {t(show.video.title)}
                  </h2>
                  <div className={list.length > 1 ? "flex gap-2" : "hidden"}>
                    <button type="button" onClick={() => go(-1)} aria-label={t("Previous video")} className={round}>
                      <ArrowLeft className="size-5" aria-hidden />
                    </button>
                    <button type="button" onClick={() => go(1)} aria-label={t("Next video")} className={round}>
                      <ArrowRight className="size-5" aria-hidden />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <ul aria-label={t("Next videos")} className="gutter rail relative flex shrink-0 gap-3 overflow-x-auto pb-5 lg:justify-center">
              {next.map((p) => (
                <li key={p.video.id} className="shrink-0">
                  <button type="button" onClick={() => setShow({ ...show, from: undefined, video: p.video })} className="group flex w-60 items-center gap-3 rounded-xl bg-white/[0.07] p-2 text-left transition-colors hover:bg-white/15">
                    <span className="relative size-16 shrink-0 overflow-hidden rounded-lg" style={{ backgroundColor: p.bg }}>
                      <Image src={p.src} alt="" fill sizes="96px" className={p.photo ? "object-cover object-[50%_10%]" : "object-cover object-top pt-1"} />
                    </span>
                    <span className="min-w-0 text-sm font-semibold leading-snug">
                      {t(p.title)}
                      <span className="mt-0.5 flex items-center gap-1.5 font-normal text-haze">
                        <Play className="size-3 fill-current" aria-hidden /> {p.video.len}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </dialog>
    </CinemaContext.Provider>
  );
}

/* A plain text button that opens a video in the cinema. */
export function PlayLine({ v, className = "" }: { v: Video; className?: string }) {
  const { t } = useLanguage();
  const open = useCinema();
  return (
    <button type="button" onClick={(e) => open({ video: v, from: e.currentTarget.getBoundingClientRect() })} className={`group flex min-h-11 items-start gap-3 text-left text-base font-semibold leading-snug ${className}`}>
      <Play className="mt-0.5 size-4 shrink-0 fill-crimson-2 text-crimson-2" aria-hidden />
      <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-crimson-2">
        {t(v.title)} <span className="whitespace-nowrap font-normal opacity-75">{v.len}</span>
      </span>
    </button>
  );
}
