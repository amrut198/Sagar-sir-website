import type { MetadataRoute } from "next";
import { SITE_URL, absoluteUrl } from "@/lib/site-config";
import { legalDocs } from "@/lib/legal";

// Only pages that exist go here; add each page as it is built.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    ...legalDocs.map((d) => ({ url: absoluteUrl(`/${d.slug}`), changeFrequency: "yearly" as const, priority: 0.3 })),
  ];
}
