"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useLanguage } from "@/app/i18n";
import type TemplateBodyType from "./TemplateBody";
import type { TemplateText } from "./TemplateBody";

const load: Record<string, () => Promise<{ default: TemplateText }>> = {
  "quotation-format": () => import("./mr/quotation-format"),
  "gst-invoice-format": () => import("./mr/gst-invoice-format"),
  "pmegp-project-report": () => import("./mr/pmegp-project-report"),
  "cmegp-project-report": () => import("./mr/cmegp-project-report"),
  "mudra-loan-project-report": () => import("./mr/mudra-loan-project-report"),
  "business-model-canvas": () => import("./mr/business-model-canvas"),
  "daily-sales-report": () => import("./mr/daily-sales-report"),
  "stock-register": () => import("./mr/stock-register"),
  "offer-letter-format": () => import("./mr/offer-letter-format"),
  "salary-slip-format": () => import("./mr/salary-slip-format"),
  "partnership-deed": () => import("./mr/partnership-deed"),
  "gram-panchayat-noc-format": () => import("./mr/gram-panchayat-noc-format"),
};

/* The English page is part of the HTML. The Marathi one is fetched only when a visitor reads in Marathi. */
export default function TemplateMarathi({ slug, children }: { slug: string; children: ReactNode }) {
  const { lang } = useLanguage();
  const [marathi, setMarathi] = useState<{ text: TemplateText; Body: typeof TemplateBodyType } | null>(null);
  useEffect(() => {
    if (lang !== "mr") return;
    let live = true;
    void Promise.all([load[slug](), import("./TemplateBody")]).then(([text, body]) => {
      if (live) setMarathi({ text: text.default, Body: body.default });
    });
    return () => {
      live = false;
    };
  }, [lang, slug]);
  if (lang !== "mr" || !marathi) return children;
  return <marathi.Body slug={slug} lang="mr" {...marathi.text} />;
}
