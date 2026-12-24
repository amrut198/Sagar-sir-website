"use client";

import { useEffect, useState, type ComponentType, type ReactNode } from "react";
import { useLanguage } from "@/app/i18n";

/** The English text is part of the HTML. The Marathi one is fetched only when a visitor reads in Marathi. */
export default function ToolsArticleMarathi({ children }: { children: ReactNode }) {
  const { lang } = useLanguage();
  const [Marathi, setMarathi] = useState<ComponentType | null>(null);
  useEffect(() => {
    if (lang !== "mr") return;
    let live = true;
    void import("./ToolsArticleMr").then((m) => {
      if (live) setMarathi(() => m.default);
    });
    return () => {
      live = false;
    };
  }, [lang]);
  return lang === "mr" && Marathi ? <Marathi /> : children;
}
