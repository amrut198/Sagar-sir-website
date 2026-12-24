import { blogPosts } from "@/lib/blog-posts";
import type { MetadataRoute } from "next";
import { SITE_URL, absoluteUrl } from "@/lib/site-config";
import { legalDocs } from "@/lib/legal";
import { templates } from "@/components/templates/registry";
import { tools } from "@/components/tools/registry";

export const dynamic = "force-static";

// Only pages that exist go here; add each page as it is built.
export default function sitemap(): MetadataRoute.Sitemap {
  // The time of the build: this file is made once, during `next build`.
  const built = new Date();
  return [
    { url: SITE_URL, lastModified: built, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/courses"), lastModified: built, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/courses/business-1.0"), lastModified: built, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/courses/sales-marketing"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/courses/business-canvas"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/courses/linkedin-growth"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/courses/ultimate-business-bundle"), lastModified: built, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/courses/which-course"), lastModified: built, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/courses/worksheet-books"), lastModified: built, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/mentorship"), lastModified: built, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/programs"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/business-coach"), lastModified: built, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/business-coach/pune"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/growth"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/business-coach-for-msme"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/business-coach-for-women"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/business-coach-for-startups"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/startup"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/sales"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/marketing"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/finance"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/team"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/operations"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/ai-for-business"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/mindset"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/start-here"), lastModified: built, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/business-ideas"), lastModified: built, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/sectors"), lastModified: built, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/schemes"), lastModified: built, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/schemes/dic"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/glossary"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/stages/idea-stage"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/stages/0-to-10-lakh"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/stages/10-lakh-to-1-crore"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/stages/1-to-2-crore"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/stages/2-to-10-crore"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/stages/10-crore-plus"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/licences"), lastModified: built, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/problems"), lastModified: built, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/tools"), lastModified: built, changeFrequency: "monthly", priority: 0.9 },
    ...tools.flatMap((t) => [`/tools/${t.slug}`, ...(t.mr ? [`/mr/tools/${t.slug}`] : [])].map((path) => ({ url: absoluteUrl(path), lastModified: built, changeFrequency: "monthly" as const, priority: 0.8 }))),
    { url: absoluteUrl("/templates"), lastModified: built, changeFrequency: "monthly", priority: 0.9 },
    ...templates.map((t) => ({ url: absoluteUrl(`/templates/${t.slug}`), lastModified: built, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: absoluteUrl("/case-studies"), lastModified: built, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/gallery"), lastModified: built, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/videos"), lastModified: built, changeFrequency: "weekly", priority: 0.7 },
    { url: absoluteUrl("/podcast"), lastModified: built, changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/events"), lastModified: built, changeFrequency: "weekly", priority: 0.7 },
    { url: absoluteUrl("/speaking"), lastModified: built, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/media"), lastModified: built, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/about"), lastModified: built, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/contact"), lastModified: built, changeFrequency: "yearly", priority: 0.6 },
    { url: absoluteUrl("/blogs"), lastModified: built, changeFrequency: "weekly", priority: 0.8 },
    ...blogPosts.map((p) => ({ url: absoluteUrl(p.path), lastModified: built, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...legalDocs.map((d) => ({ url: absoluteUrl(`/${d.slug}`), lastModified: built, changeFrequency: "yearly" as const, priority: 0.3 })),
  ];
}
