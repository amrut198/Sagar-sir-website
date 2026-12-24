"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/app/i18n";
import { dataOf, sampleValues, type Template } from "@/lib/templates/model";
import { loaders } from "./hub/loaders";
import Paper from "./Paper";
import { useShopName } from "./shopName";

/** The top of a filled paper, about two thirds of its real size, with the visitor's shop name when we have it. */
export default function MiniPaper({ slug, load = true, className = "h-72" }: { slug: string; load?: boolean; className?: string }) {
  const shop = useShopName().trim();
  const [t, setT] = useState<Template | null>(null);

  useEffect(() => {
    if (!load) return;
    let on = true;
    loaders[slug]().then((d) => on && setT(d));
    return () => {
      on = false;
    };
  }, [slug, load]);

  const { lang: reading } = useLanguage();
  const lang = reading === "mr" && t?.langs.includes("mr") ? "mr" : "en";
  const values = t && sampleValues(t, lang);
  if (values && shop) t.fields.filter((f) => f.shop).forEach((f) => (values.fields[f.key] = shop));
  return (
    <span aria-hidden className={`relative block overflow-hidden rounded-lg bg-white ring-1 ring-veil/15 ${className}`}>
      {t && t.slug === slug && <span inert className={`block transition-transform duration-500 group-hover:-translate-y-3 ${t.landscape ? "w-[56rem] [zoom:0.4] sm:[zoom:0.45]" : "w-[44rem] [zoom:0.5] sm:[zoom:0.58]"}`}><Paper blocks={t.build(dataOf(t, values!, lang), lang)} lang={lang} className="p-8" /></span>}
    </span>
  );
}
