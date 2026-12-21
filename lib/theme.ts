"use client";

import { useSyncExternalStore } from "react";

export type Mode = "dark" | "light";

export const THEME_STORAGE_KEY = "sagar-theme";
const EVENT = "sagar-themechange";

// Runs in <head> before first paint so a saved light choice never flashes dark.
export const themeInitScript = `try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="light")document.documentElement.dataset.mode="light"}catch(e){}`;

const read = (): Mode => (document.documentElement.dataset.mode === "light" ? "light" : "dark");

const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
};

export function setMode(mode: Mode) {
  const root = document.documentElement;
  if (mode === "light") root.dataset.mode = "light";
  else delete root.dataset.mode;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

export function useMode(): Mode {
  return useSyncExternalStore(subscribe, read, () => "dark");
}

export const onModeChange = subscribe;
