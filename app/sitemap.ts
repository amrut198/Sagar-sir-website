import type { MetadataRoute } from "next";
import { SITE_URL, absoluteUrl } from "@/lib/site-config";
import { legalDocs } from "@/lib/legal";

// Only pages that exist go here; add each page as it is built.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/courses"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/courses/business-1.0"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/courses/sales-marketing"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/courses/business-canvas"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/courses/linkedin-growth"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/courses/ultimate-business-bundle"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/courses/which-course"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/courses/worksheet-books"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/mentorship"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/programs"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/business-coach"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/business-coach/pune"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/growth"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/business-coach-for-women"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/case-studies"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/gallery"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.6 },
    ...legalDocs.map((d) => ({ url: absoluteUrl(`/${d.slug}`), changeFrequency: "yearly" as const, priority: 0.3 })),
  ];
}
