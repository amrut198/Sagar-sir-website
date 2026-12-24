"use client";

import { useLanguage } from "@/app/i18n";
import { useEffect, useRef, useState } from "react";
import { situations } from "./data";

/* A slim bar that stays under the site header while the five situations are on screen. It marks the one being read, and jumps to the others. */
export default function ChapterBar() {
  const { t } = useLanguage();
  const [on, setOn] = useState<string>("");
  const row = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const els = situations.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setOn(e.target.id)), { rootMargin: "-35% 0px -60% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = row.current;
    const link = el?.querySelector<HTMLElement>(`[data-id="${on}"]`);
    if (el && link) el.scrollTo({ left: link.offsetLeft - 20, behavior: "smooth" });
  }, [on]);

  return (
    <nav aria-label={t("The five situations")} className="below-header sticky top-[4.6rem] z-40 bg-ink max-lg:top-[4.9rem]">
      <ol ref={row} className="rail gutter relative flex overflow-x-auto border-y border-veil/15 lg:grid lg:grid-cols-5">
        {situations.map((s, i) => (
          <li key={s.id} data-id={s.id} className="shrink-0">
            <a href={`#${s.id}`} aria-current={on === s.id ? "location" : undefined} className={`flex min-h-12 items-center gap-2 whitespace-nowrap border-b-2 pr-6 text-base transition-colors ${on === s.id ? "border-crimson-2 font-semibold text-bone" : "border-transparent text-mist hover:text-bone"}`}>
              <span className={`font-display text-xl ${on === s.id ? "text-crimson-2" : ""}`}>{i + 1}</span>
              {t(s.short)}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
