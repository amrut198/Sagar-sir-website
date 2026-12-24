"use client";

import { photoAlt } from "@/lib/photo-alt";
import { createContext, useContext, useState, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Play } from "lucide-react";
import { EASE, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import type { Video } from "./data";

type Playing = { slot: string; id: string } | null;
const PlayerContext = createContext<{ playing: Playing; setPlaying: (p: Playing) => void }>({ playing: null, setPlaying: () => {} });

/* One video plays at a time on the whole page. */
export function PlayerProvider({ children }: { children: ReactNode }) {
  const [playing, setPlaying] = useState<Playing>(null);
  return <PlayerContext.Provider value={{ playing, setPlaying }}>{children}</PlayerContext.Provider>;
}

/* Changes the video on a screen, and keeps playing if that screen was already playing. */
export function useSwitchVideo(slot: string) {
  const { playing, setPlaying } = useContext(PlayerContext);
  return (id: string) => {
    if (playing?.slot === slot) setPlaying({ slot, id });
  };
}

/* Starts a video on a screen from anywhere on the page. */
export function usePlayVideo(slot: string) {
  const { setPlaying } = useContext(PlayerContext);
  return (id: string) => setPlaying({ slot, id });
}

export const thumb = (id: string) => `/images/videos/${id}.webp`;

/* YouTube loads only after Play is pressed. */
export function Screen({ slot, video, sizes, preload = false, small = false, className = "" }: { slot: string; video: Video; sizes: string; preload?: boolean; small?: boolean; className?: string }) {
  const { t } = useLanguage();
  const { playing, setPlaying } = useContext(PlayerContext);
  const reduced = useReducedMotionPref();
  const on = playing?.slot === slot && playing.id === video.id;
  return (
    <div className={`relative aspect-video overflow-hidden rounded-2xl bg-black ring-1 ring-white/15 ${className}`}>
      {on ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`}
          title={t(video.title)}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying({ slot, id: video.id })} aria-label={`${t("Play video:")} ${t(video.title)} (${video.len})`} className="group absolute inset-0 size-full">
          <AnimatePresence initial={false}>
            <motion.span key={video.id} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.5, ease: EASE }}>
              <Image src={thumb(video.id)} alt={photoAlt(thumb(video.id))} fill preload={preload} sizes={sizes} quality={90} draggable={false} className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            </motion.span>
          </AnimatePresence>
          <span className={`absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-crimson font-bold text-white transition group-hover:bg-blaze-deep ${small ? "min-h-10 px-3.5 text-sm" : "min-h-10 px-3.5 text-sm lg:bottom-5 lg:left-5 lg:min-h-12 lg:px-5 lg:text-base"}`}>
            <Play className="size-4 fill-current" aria-hidden /> {video.len}
          </span>
        </button>
      )}
    </div>
  );
}
