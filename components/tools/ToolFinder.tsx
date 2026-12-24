"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { ArrowRight, Search } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { groups, tools, toolPath } from "./registry";

/** Every tool, grouped under a photo. Typing in the box leaves only the tools that match. */
export default function ToolFinder() {
  const { lang, t: tr } = useLanguage();
  const [query, setQuery] = useState("");
  const found = useMemo(() => {
    const parts = query.toLowerCase().split(/\s+/).filter(Boolean);
    return tools.filter((t) => {
      const text = `${t.name} ${t.short} ${t.words} ${t.mr?.name ?? ""} ${tr(t.name)} ${tr(t.short)} ${tr(t.words)}`.toLowerCase();
      return parts.every((p) => text.includes(p));
    });
  }, [query, tr]);

  return (
    <section id="all-tools" aria-label={tr("All tools")} className="scroll-mt-28">
      <label className="relative block max-w-xl">
        <span className="sr-only">{tr("Search the tools")}</span>
        <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-mist" />
        <input type="search" value={query} autoComplete="off" placeholder={tr("Type a word: loan, bill, shop, licence")} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === "Escape" && setQuery("")} className="min-h-12 w-full rounded-full border border-veil/25 bg-ink-2 pl-11 pr-4 text-base text-bone placeholder:text-mist focus:border-crimson-2 focus:outline-none focus:ring-2 focus:ring-crimson-2/40" />
      </label>
      <p role="status" className="mt-3 text-sm text-mist">{query.trim() ? tr(found.length === 1 ? "{n} tool found" : "{n} tools found").replace("{n}", String(found.length)) : tr("{n} tools, all free").replace("{n}", String(tools.length))}</p>

      {groups.map((g) => {
        const list = found.filter((t) => t.group === g.id);
        if (!list.length) return null;
        return (
          <section key={g.id} aria-labelledby={`group-${g.id}`} className="mt-10 first-of-type:mt-7">
            <div className="relative isolate flex min-h-56 items-end overflow-hidden rounded-2xl p-5 sm:min-h-64 sm:p-7">
              <Image src={g.photo} alt={g.alt} fill sizes="(max-width: 1024px) 92vw, 62vw" className="-z-20 object-cover" />
              <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/45 to-black/10" />
              <div>
                <h2 id={`group-${g.id}`} className="font-display text-[clamp(2.4rem,4.6vw,4rem)] leading-[0.92] tracking-wide text-paper">{tr(g.title)}</h2>
                <p className="mt-2 max-w-xl text-base leading-relaxed text-paper/85">{tr(g.line)}</p>
              </div>
            </div>
            <ul>
              {list.map((t) => (
                <li key={t.slug} className="border-b border-veil/15 py-5">
                  <Link href={toolPath(t.slug, lang === "mr" && t.mr ? "mr" : "en")} className="group flex items-center justify-between gap-6">
                    <span><span className="block text-lg font-semibold leading-snug text-bone transition-colors group-hover:text-crimson-2">{(lang === "mr" && t.mr?.name) || tr(t.name)}</span><span className="mt-1 block text-base leading-relaxed text-mist">{(lang === "mr" && t.mr?.short) || tr(t.short)}</span></span>
                    <ArrowRight aria-hidden className="size-5 shrink-0 text-crimson-2 transition-transform group-hover:translate-x-1" />
                  </Link>
                  {t.mr && lang === "en" && <Link href={`/mr/tools/${t.slug}`} className="mt-1.5 inline-flex min-h-9 items-center text-sm font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">Use it in Marathi</Link>}
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      {found.length === 0 && (
        <div className="mt-6 border-t border-veil/15 pt-6">
          <p className="text-lg font-semibold text-bone">{tr("No tool matches “{word}”").replace("{word}", query.trim())}</p>
          <p className="mt-1 text-base text-mist">{tr("Try a shorter word, such as loan, tax, shop or name.")}</p>
          <button type="button" onClick={() => setQuery("")} className="mt-4 min-h-11 rounded-full bg-crimson px-6 text-sm font-bold text-white hover:bg-blaze-deep">{tr("Show all tools")}</button>
        </div>
      )}
    </section>
  );
}
