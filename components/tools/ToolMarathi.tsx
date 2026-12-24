"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useLanguage } from "@/app/i18n";
import type ToolBodyType from "./ToolBody";
import type { ToolText } from "./ToolBody";

const load: Record<string, () => Promise<{ default: ToolText }>> = {
  "cmegp-subsidy-calculator": () => import("./mr/cmegp-subsidy-calculator"),
  "pmegp-subsidy-calculator": () => import("./mr/pmegp-subsidy-calculator"),
  "fssai-fee-calculator": () => import("./mr/fssai-fee-calculator"),
  "msme-interest-calculator": () => import("./mr/msme-interest-calculator"),
  "professional-tax-calculator-maharashtra": () => import("./mr/professional-tax-calculator-maharashtra"),
  "shop-profit-calculator": () => import("./mr/shop-profit-calculator"),
  "goat-dairy-profit-calculator": () => import("./mr/goat-dairy-profit-calculator"),
  "meesho-profit-calculator": () => import("./mr/meesho-profit-calculator"),
};

/* The English page is part of the HTML. The Marathi one is fetched only when a visitor reads in Marathi. */
export default function ToolMarathi({ slug, children }: { slug: string; children: ReactNode }) {
  const { lang } = useLanguage();
  const [marathi, setMarathi] = useState<{ text: ToolText; Body: typeof ToolBodyType } | null>(null);
  useEffect(() => {
    if (lang !== "mr") return;
    let live = true;
    void Promise.all([load[slug](), import("./ToolBody")]).then(([text, body]) => {
      if (live) setMarathi({ text: text.default, Body: body.default });
    });
    return () => {
      live = false;
    };
  }, [lang, slug]);
  if (lang !== "mr" || !marathi) return children;
  return <marathi.Body slug={slug} lang="mr" {...marathi.text} />;
}
