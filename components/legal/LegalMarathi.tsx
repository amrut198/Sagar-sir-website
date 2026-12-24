"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useLanguage } from "@/app/i18n";
import type { LegalText } from "@/lib/legal/types";
import type LegalBodyType from "./LegalBody";

const load: Record<string, () => Promise<{ default: LegalText }>> = {
  "privacy-policy": () => import("@/lib/legal/mr/privacy-policy"),
  "terms-conditions": () => import("@/lib/legal/mr/terms-conditions"),
  "refund-policy": () => import("@/lib/legal/mr/refund-policy"),
  disclaimer: () => import("@/lib/legal/mr/disclaimer"),
  "ai-policy": () => import("@/lib/legal/mr/ai-policy"),
};

const badges = [
  { slug: "privacy-policy", badge: "गोपनीयता धोरण" },
  { slug: "terms-conditions", badge: "अटी आणि शर्ती" },
  { slug: "refund-policy", badge: "रिफंड पॉलिसी" },
  { slug: "disclaimer", badge: "डिस्क्लेमर" },
  { slug: "ai-policy", badge: "AI धोरण" },
];
const words = { updated: "शेवटचे अपडेट:", onThisPage: "या पानावर", others: "इतर धोरणे" };

/* The English policy is part of the page. The Marathi one is fetched only when a visitor reads in Marathi. */
export default function LegalMarathi({ slug, children }: { slug: string; children: ReactNode }) {
  const { lang } = useLanguage();
  const [marathi, setMarathi] = useState<{ doc: LegalText; Body: typeof LegalBodyType } | null>(null);
  useEffect(() => {
    if (lang !== "mr") return;
    let live = true;
    void Promise.all([load[slug](), import("./LegalBody")]).then(([text, body]) => {
      if (live) setMarathi({ doc: text.default, Body: body.default });
    });
    return () => {
      live = false;
    };
  }, [lang, slug]);
  if (lang !== "mr" || !marathi) return children;
  return <marathi.Body doc={marathi.doc} others={badges.filter((b) => b.slug !== slug)} words={words} />;
}
