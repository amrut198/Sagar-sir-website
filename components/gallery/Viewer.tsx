"use client";

import { photoAlt } from "@/lib/photo-alt";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { albums, type Photo } from "./data";

const OpenContext = createContext<(album: string, id: string) => void>(() => {});

export function PhotoViewer({ children }: { children: ReactNode }) {
  const { t } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [view, setView] = useState<{ album: string; i: number } | null>(null);
  const list = view ? albums[view.album] : [];
  const photo = view ? list[view.i] : null;

  const open = useCallback((album: string, id: string) => {
    setView({ album, i: albums[album].findIndex((p) => p.id === id) });
    dialog.current?.showModal();
  }, []);
  const step = useCallback((d: number) => setView((v) => v && { ...v, i: (v.i + d + albums[v.album].length) % albums[v.album].length }), []);

  const isOpen = view !== null;
  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = before;
    };
  }, [isOpen]);

  const btn = "grid size-12 place-items-center rounded-full border border-white/30 bg-black/60 text-white transition hover:border-white hover:bg-black";

  return (
    <OpenContext.Provider value={open}>
      {children}
      {/* The site's custom cursor sits below a modal dialog, so the normal one comes back here. */}
      <dialog
        ref={dialog}
        aria-label={t("Photo viewer")}
        data-lenis-prevent
        onClose={() => setView(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#07070a] text-paper backdrop:bg-black !cursor-auto [&_*]:!cursor-auto [&_button]:!cursor-pointer"
      >
        {photo && view && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between p-3 sm:px-6 sm:py-4">
              <p className="text-base tabular-nums text-paper/80">
                {view.i + 1} / {list.length}
              </p>
              <button type="button" onClick={() => dialog.current?.close()} aria-label={t("Close photo")} className={btn}>
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <div
              className="relative min-h-0 flex-1 touch-pan-y"
              onTouchStart={(e) => {
                touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
              }}
              onTouchEnd={(e) => {
                const from = touch.current;
                touch.current = null;
                if (!from) return;
                const dx = e.changedTouches[0].clientX - from.x;
                const dy = e.changedTouches[0].clientY - from.y;
                if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
              }}
            >
              <Image key={photo.id} src={photo.src} alt={`${photo.title}. ${photo.meta}`} fill loading="eager" sizes="100vw" quality={90} className="object-contain sm:px-20" />
            </div>
            <div className="flex items-center justify-between gap-4 p-4 sm:px-6 sm:py-5">
              <div aria-live="polite">
                <p className="font-display text-[clamp(1.7rem,3.4vw,3rem)] leading-[0.95] tracking-wide">{t(photo.title)}</p>
                <p className="mt-1 text-base text-paper/75">{t(photo.meta)}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button type="button" onClick={() => step(-1)} aria-label={t("Previous photo")} className={btn}>
                  <ArrowLeft className="size-5" aria-hidden />
                </button>
                <button type="button" onClick={() => step(1)} aria-label={t("Next photo")} className={btn}>
                  <ArrowRight className="size-5" aria-hidden />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </OpenContext.Provider>
  );
}

/* A photo that opens in the viewer. */
export function PhotoTile({ photo, album, sizes, className = "", big = false, cursor = "view" }: { photo: Photo; album: string; sizes: string; className?: string; big?: boolean; cursor?: string }) {
  const { t } = useLanguage();
  const open = useContext(OpenContext);
  return (
    <button
      type="button"
      data-cursor={cursor}
      onClick={() => open(album, photo.id)}
      aria-label={`${t("Open photo:")} ${t(photo.title)}, ${t(photo.meta)}`}
      className={`group relative block w-full overflow-hidden rounded-2xl bg-[#16161d] text-left ring-1 ring-white/10 transition duration-500 hover:ring-white/40 ${className}`}
    >
      <Image src={photo.src} alt={photoAlt(photo.src)} fill sizes={sizes} quality={90} style={{ objectPosition: photo.pos }} className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
      <span className="absolute inset-x-0 bottom-0 block p-3.5 sm:p-5">
        <span className={`block font-display leading-[0.92] tracking-wide text-paper ${big ? "text-[clamp(1.7rem,2.9vw,3rem)]" : "text-[clamp(1.45rem,2vw,2rem)]"}`}>{t(photo.title)}</span>
        <span className="mt-1.5 block text-sm leading-snug text-paper/85 sm:text-base">{t(photo.meta)}</span>
      </span>
    </button>
  );
}

export const useOpenPhoto = () => useContext(OpenContext);
