"use client";

import { Fragment, type ReactNode } from "react";
import { useLanguage } from "@/app/i18n";

/** One line of text in the visitor's language, for pages drawn on the server. */
export default function T({ children }: { children: string }) {
  const { t } = useLanguage();
  return <>{t(children)}</>;
}

/** A sentence with links in it: "{name}" in the text is replaced by the part with that name, so each language keeps its own word order. */
export function Rich({ text, parts }: { text: string; parts: Record<string, ReactNode> }) {
  const { t } = useLanguage();
  return <>{t(text).split(/(\{\w+\})/).map((x, i) => <Fragment key={i}>{/^\{\w+\}$/.test(x) ? parts[x.slice(1, -1)] : x}</Fragment>)}</>;
}
