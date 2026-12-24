import type { Metadata } from "next";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import type { LegalDoc } from "./types";
import { privacy } from "./privacy-policy";
import { terms } from "./terms-conditions";
import { refund } from "./refund-policy";
import { disclaimer } from "./disclaimer";
import { aiPolicy } from "./ai-policy";

export const legalDocs: LegalDoc[] = [privacy, terms, refund, disclaimer, aiPolicy];

export function legalMetadata(doc: LegalDoc): Metadata {
  const url = absoluteUrl(`/${doc.slug}`);
  return {
    title: doc.seoTitle,
    description: doc.description,
    alternates: alternatesFor(`/${doc.slug}`),
    openGraph: { ...OPEN_GRAPH, title: doc.seoTitle, description: doc.description, url, type: "article" },
  };
}
