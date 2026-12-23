"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";

export type Lang = "en" | "mr";

const STORAGE_KEY = "sagar-lang";

const en: Record<string, string> = {
  "common.home": "Home",
  "header.aboutMe": "About Me",
  "header.courses": "Courses",
  "header.gallery": "Gallery",
  "header.mentorship": "Mentorship",
  "header.growthCommunity": "Growth Community",
  "header.accessCourses": "Access Courses",
  "header.coursesLabel": "COURSES",
  "header.allCourses": "All Courses",
  "header.business10": "Business 1.0",
  "header.salesMarketing": "Sales & Marketing",
  "header.businessCanvas": "Business Canvas",
  "header.linkedInGrowth": "LinkedIn Growth",
  "header.ultimateBundle": "Ultimate Business Bundle",
  "hero.rolePrefix": "I'm a",
  "hero.roleSuffix": "",
};

let marathi: Record<string, string> | null = null;
const dictionaryListeners = new Set<() => void>();
const subscribeDictionary = (listener: () => void) => {
  dictionaryListeners.add(listener);
  return () => void dictionaryListeners.delete(listener);
};
async function loadMarathi() {
  if (marathi) return;
  marathi = (await import("./i18n.mr")).mr;
  dictionaryListeners.forEach((listener) => listener());
}

type LanguageContextValue = { lang: Lang; setLang: (lang: Lang) => void; t: (key: string) => string };

const LanguageContext = createContext<LanguageContextValue | null>(null);

const langListeners = new Set<() => void>();

function subscribeLang(listener: () => void) {
  langListeners.add(listener);
  return () => langListeners.delete(listener);
}

function readClientLang(): Lang {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "en" || saved === "mr") return saved;
  return (navigator.language || "").toLowerCase().startsWith("mr") ? "mr" : "en";
}

function writeLang(lang: Lang) {
  window.localStorage.setItem(STORAGE_KEY, lang);
  langListeners.forEach((listener) => listener());
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const effective = useSyncExternalStore(subscribeLang, readClientLang, () => "en" as Lang);
  const words = useSyncExternalStore(subscribeDictionary, () => marathi, () => null);
  const setLang = useCallback((lang: Lang) => writeLang(lang), []);

  useEffect(() => {
    document.documentElement.lang = effective;
    if (effective === "mr") void loadMarathi();
  }, [effective]);

  // English shows until the Marathi dictionary has arrived.
  const t = useCallback((key: string) => (effective === "mr" ? words?.[key] : undefined) ?? en[key] ?? key, [effective, words]);
  const value = useMemo(() => ({ lang: effective, setLang, t }), [effective, setLang, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (ctx) return ctx;
  return { lang: "en", setLang: () => {}, t: (key) => en[key] ?? key };
}
