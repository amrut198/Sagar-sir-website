"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, Headphones, Play, Search } from "lucide-react";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { PlayerProvider, Screen, thumb, usePlayVideo } from "@/components/videos/Player";
import { byId, episodes, faces, jiosaavn, playlist, themes, type Episode, type Theme } from "./data";

const SLOT = "listen";
const onHash = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};
const hashEpisode = () => byId(decodeURIComponent(window.location.hash).replace(/^#ep-/, ""))?.id ?? "";

const EpisodeContext = createContext<{ current: Episode; play: (id: string) => void }>({ current: episodes[0], play: () => {} });
export const useEpisode = () => useContext(EpisodeContext);

function EpisodeState({ children }: { children: ReactNode }) {
  const linked = useSyncExternalStore(onHash, hashEpisode, () => "");
  const [picked, setPicked] = useState({ id: "", linked: "" });
  const start = usePlayVideo(SLOT);
  const reduced = useReducedMotionPref();
  const toPlayer = (smooth: boolean) => document.getElementById("listen")?.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });

  /* A link such as /podcast#ep-<id> opens the page at the player with that episode ready. */
  useEffect(() => {
    if (linked) toPlayer(false);
  }, [linked]);

  const play = (id: string) => {
    setPicked({ id, linked });
    start(id);
    toPlayer(!reduced);
  };
  /* A choice made before the newest link gives way to that link. */
  const id = picked.linked === linked && picked.id ? picked.id : linked;
  return <EpisodeContext.Provider value={{ current: byId(id) ?? episodes[0], play }}>{children}</EpisodeContext.Provider>;
}

export function PodcastProvider({ children }: { children: ReactNode }) {
  return (
    <PlayerProvider>
      <EpisodeState>{children}</EpisodeState>
    </PlayerProvider>
  );
}

/* 1. Hero: guests side by side. A face opens wider on hover and plays that conversation. */
export function POHero() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const { play } = useEpisode();
  const fade = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: reduced ? 0 : d, ease: EASE } });
  return (
    <section aria-labelledby="podcast-title" className="relative isolate overflow-hidden bg-[#07070a] text-paper lg:flex lg:min-h-[100svh] lg:flex-col">
      <ul aria-label={t("Guests")} className="grid grid-cols-5 gap-1 pt-0 lg:flex lg:h-[64svh] lg:gap-1.5">
        {faces.map(({ id, pos }, k) => {
          const g = byId(id)!;
          return (
            <motion.li
              key={id}
              initial={{ opacity: 0, y: reduced ? 0 : k % 2 ? 60 : -60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: reduced ? 0 : k * 0.05, ease: EASE }}
              className={`group relative h-[11.5rem] overflow-hidden transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-within:grow-[1.9] hover:grow-[1.9] motion-reduce:transition-none sm:h-[17rem] lg:h-full lg:min-w-0 lg:grow lg:basis-0 ${k > 6 ? "lg:hidden" : ""}`}
            >
              <button type="button" onClick={() => play(id)} aria-label={t("Play the conversation with {name}").replace("{name}", t(g.name))} className="absolute inset-0 size-full text-left">
                <Image src={`/images/podcast-guests/${id}.webp`} alt={photoAlt(`/images/podcast-guests/${id}.webp`)} fill preload={k < 5} sizes="(max-width: 1024px) 26vw, 26vw" quality={90} style={{ objectPosition: pos }} className="object-cover" />
                <span aria-hidden className="absolute inset-0 hidden bg-black/25 transition-colors duration-500 group-focus-within:bg-transparent group-hover:bg-transparent lg:block" />
                <span className="absolute inset-x-0 bottom-0 hidden translate-y-2 items-center gap-2 bg-gradient-to-t from-black via-black/60 to-transparent p-4 pb-14 pt-16 text-base font-bold leading-tight opacity-0 transition duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 lg:flex">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-crimson">
                    <Play className="size-4 fill-current" aria-hidden />
                  </span>
                  {t(g.name)}
                </span>
              </button>
            </motion.li>
          );
        })}
      </ul>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#07070a]/90 via-[#07070a]/70 via-45% to-transparent lg:h-40" />
      <div aria-hidden className="pointer-events-none relative -mt-24 h-24 bg-gradient-to-t from-[#07070a] to-transparent" />
      <div className="gutter relative -mt-3 pb-10 lg:mt-auto lg:flex lg:items-end lg:justify-between lg:gap-10 lg:pb-12">
        <div>
          <h1 id="podcast-title">
            <motion.span {...fade(0.3)} className="block font-serif text-[clamp(1.4rem,2vw,1.9rem)] italic leading-tight text-[#ff3d5a]">
              {t("The Sagar Babar podcast, in Marathi")}
            </motion.span>{" "}
            <motion.span {...fade(0.38)} className="mt-2 block font-display text-[clamp(3.3rem,5.9vw,6.2rem)] uppercase leading-[0.88] tracking-wide lg:whitespace-nowrap">
              {t("Conversations That Matter")}
            </motion.span>
          </h1>
          <motion.p {...fade(0.46)} className="mt-3 max-w-xl text-base leading-relaxed text-paper/90 lg:text-lg">
            {t("{n} conversations with people from Maharashtra who built something of their own.").replace("{n}", String(episodes.length))}
          </motion.p>
        </div>
        <motion.div {...fade(0.54)} className="mt-6 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0 lg:justify-end">
          <button type="button" onClick={() => play(episodes[0].id)} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-6 text-base font-bold text-white transition hover:bg-blaze-deep">
            <Play className="size-4 fill-current" aria-hidden /> {t("Play the latest")}
          </button>
          <a href="#episodes" className="inline-flex min-h-12 items-center rounded-full border border-white/35 px-6 text-base font-bold transition hover:border-white hover:bg-white/10">
            {t("All episodes")}
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* 2. The player: whatever is chosen anywhere on the page plays here. */
export function POListen() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const { current } = useEpisode();
  const latest = current.id === episodes[0].id;
  const link = "inline-flex min-h-12 items-center gap-2 rounded-full border border-veil/30 px-5 text-base font-bold text-bone transition hover:border-bone";
  return (
    <section aria-label={t("Listen now")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Now playing" title="Listen Here" />
      <motion.div {...rise(0, 40)} className="gutter grid gap-6 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-center lg:gap-12">
        <Screen slot={SLOT} video={{ id: current.id, title: `${t(current.name)}: ${t(current.title)}`, len: current.len }} sizes="(max-width: 1024px) 100vw, 66vw" />
        <div>
          <div aria-live="polite">
            <p className="text-base font-semibold text-crimson-2">{latest ? `${t("Newest,")} ${t(current.when)}` : t(current.when)}</p>
            <h3 className="mt-2 text-balance font-display text-[clamp(2.4rem,4vw,4rem)] leading-[0.92] tracking-wide text-bone">{t(current.name)}</h3>
            <p className="mt-3 text-lg leading-relaxed text-mist">{t(current.title)}</p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={playlist} target="_blank" rel="noopener noreferrer" className={link}>
              YouTube <ArrowUpRight className="size-4" aria-hidden />
            </a>
            <a href={jiosaavn} target="_blank" rel="noopener noreferrer" className={link}>
              <Headphones className="size-4" aria-hidden /> JioSaavn
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

const FIRST = 8;

/* 3. Every conversation: search a name, or filter by what the guest went through. */
export function POLibrary() {
  const { t } = useLanguage();
  const { current, play } = useEpisode();
  const [q, setQ] = useState("");
  const [theme, setTheme] = useState<Theme | null>(null);
  const [all, setAll] = useState(false);
  const grid = useRef<HTMLUListElement>(null);
  const needle = q.trim().toLowerCase();
  const found = episodes.filter((x) => (!theme || x.themes.includes(theme)) && (!needle || `${x.name} ${x.title} ${t(x.name)} ${t(x.title)}`.toLowerCase().includes(needle)));
  const showAll = () => {
    setAll(true);
    window.setTimeout(() => grid.current?.querySelectorAll<HTMLButtonElement>("button")[FIRST]?.focus({ preventScroll: true }), 0);
  };
  return (
    <section aria-label={t("All conversations")} className="pt-16 lg:pt-24">
      <SectionHeading
        kicker={`${episodes.length} ${t("conversations")}`}
        title="Find Someone Like You"
        aside={
          <label className="flex min-h-12 w-full items-center gap-3 rounded-full border border-veil/25 px-5 text-bone transition focus-within:border-crimson-2 sm:w-80">
            <Search className="size-5 shrink-0 text-mist" aria-hidden />
            <span className="sr-only">{t("Search by guest or topic")}</span>
            <input type="search" value={q} onChange={(ev) => setQ(ev.target.value)} placeholder={t("Search a guest or topic")} className="w-full bg-transparent text-base outline-none placeholder:text-mist" />
          </label>
        }
      />
      <div role="group" aria-label={t("Filter by theme")} className="rail gutter flex gap-2 overflow-x-auto lg:flex-wrap">
        {[null, ...themes].map((x) => (
          <button key={x ?? "all"} type="button" aria-pressed={theme === x} onClick={() => setTheme(x)} className={`min-h-11 shrink-0 rounded-full px-5 text-base font-bold transition-colors ${theme === x ? "bg-crimson text-white" : "border border-veil/25 text-bone hover:border-bone"}`}>
            {t(x ?? "All")}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {found.length} {t("conversations found")}
      </p>
      {found.length ? (
        <ul ref={grid} className="gutter mt-6 grid gap-x-4 gap-y-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-9">
          {found.map((x, i) => {
            const on = x.id === current.id;
            return (
              <li key={x.id} hidden={!all && i >= FIRST}>
                <button type="button" onClick={() => play(x.id)} className="group block w-full text-left max-sm:grid max-sm:grid-cols-[9.5rem_minmax(0,1fr)] max-sm:gap-3">
                  <span className={`relative block aspect-video overflow-hidden rounded-xl ring-1 sm:rounded-2xl ${on ? "ring-2 ring-crimson-2" : "ring-white/15"}`}>
                    <Image src={thumb(x.id)} alt={photoAlt(thumb(x.id))} fill sizes="(max-width: 640px) 160px, (max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    <span className="absolute bottom-2 left-2 rounded-full bg-black/80 px-2.5 py-1 text-xs font-bold text-white">{x.len}</span>
                  </span>
                  <span className="block sm:mt-3">
                    <span className="block text-lg font-semibold leading-tight text-bone transition-colors group-hover:text-crimson-2">{t(x.name)}</span>
                    <span className="mt-1 block text-base leading-snug text-mist max-sm:text-sm">{t(x.title)}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="gutter mt-8 text-lg text-mist">{t("No conversation matches that. Try a shorter word, or choose “All”.")}</p>
      )}
      {!all && found.length > FIRST && (
        <div className="gutter mt-9">
          <button type="button" onClick={showAll} className="inline-flex min-h-12 items-center rounded-full bg-bone px-7 text-base font-bold text-ink transition hover:opacity-90">
            {t("Show all {n}").replace("{n}", String(found.length))}
          </button>
        </div>
      )}
    </section>
  );
}
