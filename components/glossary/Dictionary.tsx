"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "@/components/shared/SiteLink";
import { ArrowRight, Plus, Search } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { slug, terms, topics, word, type Topic } from "./data";

/* 2. The dictionary: a search box, six topics, and the words in columns under large letters. The short meaning is always visible; opening a word shows an example. Each word has its own address. */
export default function Dictionary() {
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<Topic | null>(null);

  useEffect(() => {
    const show = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (!terms.some((t) => slug(t.k) === id)) return;
      setQuery("");
      setTopic(null);
      window.setTimeout(() => {
        const el = document.getElementById(id) as HTMLDetailsElement | null;
        if (!el) return;
        el.open = true;
        el.scrollIntoView({ block: "center" });
      }, 80);
    };
    show();
    window.addEventListener("hashchange", show);
    return () => window.removeEventListener("hashchange", show);
  }, []);

  /* English runs from A to Z. Marathi runs in the order of its own letters, by the Marathi word. */
  const letters = useMemo(() => {
    const parts = query.toLowerCase().split(/\s+/).filter(Boolean);
    const found = terms.filter((x) => (!topic || x.topic === topic) && parts.every((p) => `${x.k} ${x.mr ?? ""} ${x.find ?? ""} ${x.short} ${t(x.short)}`.toLowerCase().includes(p)));
    if (lang === "mr") found.sort((a, b) => word(a.k, lang).localeCompare(word(b.k, lang), "mr"));
    const map = new Map<string, typeof terms>();
    for (const x of found) {
      const l = word(x.k, lang)[0];
      map.set(l, [...(map.get(l) ?? []), x]);
    }
    return [...map];
  }, [query, topic, lang, t]);
  const n = letters.reduce((s, [, l]) => s + l.length, 0);
  const total = topic ? (n === 1 ? "{n} word in {topic}" : "{n} words in {topic}") : n === 1 ? "{n} word" : "{n} words";
  const chip = (on: boolean) => `min-h-12 shrink-0 rounded-full px-5 text-base font-semibold ring-1 transition duration-300 ${on ? "bg-crimson text-white ring-crimson" : "text-bone ring-veil/25 hover:ring-bone"}`;

  return (
    <section aria-label={t("All terms, A to Z")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="A to Z" title="All 60 Words" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("The short meaning is enough for a meeting. Open a word when you want an example from a shop or a kitchen.")}</p>} />
      <div className="gutter">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <label className="relative block w-full lg:max-w-md">
            <span className="sr-only">{t("Search the words")}</span>
            <Search aria-hidden className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-mist" />
            <input type="search" value={query} autoComplete="off" placeholder={t("Type a word: udhari, loan, stock")} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === "Escape" && setQuery("")} className="min-h-14 w-full rounded-full border border-veil/25 bg-ink-2 pl-13 pr-5 text-lg text-bone placeholder:text-mist focus:border-crimson-2 focus:outline-none focus:ring-2 focus:ring-crimson-2/40" />
          </label>
          <div role="group" aria-label={t("Filter by topic")} className="rail -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] py-1 lg:mx-0 lg:flex-wrap lg:px-0">
            <button type="button" aria-pressed={!topic} onClick={() => setTopic(null)} className={chip(!topic)}>{t("All")}</button>
            {topics.map((x) => (
              <button key={x} type="button" aria-pressed={topic === x} onClick={() => setTopic(topic === x ? null : x)} className={chip(topic === x)}>{t(x)}</button>
            ))}
          </div>
        </div>
        <p role="status" className="mt-4 text-base text-mist">{t(total).replace("{n}", String(n)).replace("{topic}", topic ? t(topic).toLowerCase() : "")}</p>

        <div className="mt-6 gap-x-12 sm:columns-2 lg:columns-3">
          {letters.map(([l, list]) => (
            <div key={l} className="pb-8">
              {list.map((x, i) => (
                <div key={x.k} className="break-inside-avoid">
                  {i === 0 && <h3 className="font-display text-[3.4rem] leading-none text-crimson-2">{l}</h3>}
                  <details id={slug(x.k)} className={`group scroll-mt-32 border-t border-veil/15 ${i === 0 ? "mt-2" : ""}`}>
                    <summary className="flex cursor-pointer list-none items-start gap-3 py-3.5 [&::-webkit-details-marker]:hidden">
                      <span className="min-w-0 flex-1">
                        <span className="block text-xl font-bold leading-snug text-bone">{word(x.k, lang)}{lang === "mr" && x.mr && <span lang="en" className="ml-2 text-lg font-semibold text-crimson-2">{x.k}</span>}</span>
                        <span className="mt-0.5 block text-base leading-snug text-mist">{t(x.short)}</span>
                      </span>
                      <Plus className="mt-1 size-5 shrink-0 text-crimson-2 transition-transform duration-300 group-open:rotate-45" aria-hidden />
                    </summary>
                    <div className="pb-4 pr-8 text-base leading-relaxed text-bone/90">
                      <p>{t(x.more)}</p>
                      {x.link && <Link href={x.link.href} className="mt-1 inline-flex min-h-11 items-center gap-2 font-semibold text-bone underline decoration-crimson-2 decoration-2 underline-offset-4">{t(x.link.label)} <ArrowRight className="size-4" aria-hidden /></Link>}
                    </div>
                  </details>
                </div>
              ))}
            </div>
          ))}
        </div>
        {n === 0 && (
          <div className="border-t border-veil/15 pt-6">
            <p className="text-lg font-semibold text-bone">{t("We do not have “{word}” yet").replace("{word}", query.trim())}</p>
            <p className="mt-1 text-base text-mist">{t("Try a shorter word, or")} <Link href="/contact" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4">{t("tell us where you heard it")}</Link>.</p>
          </div>
        )}
      </div>
    </section>
  );
}
