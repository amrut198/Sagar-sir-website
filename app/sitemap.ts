import { blogPosts } from "@/lib/blog-posts";
import type { MetadataRoute } from "next";
import { SITE_URL, absoluteUrl } from "@/lib/site-config";
import { legalDocs } from "@/lib/legal";
import { templates } from "@/components/templates/registry";
import { tools } from "@/components/tools/registry";

export const dynamic = "force-static";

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
    { url: absoluteUrl("/business-coach-for-msme"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/business-coach-for-women"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/business-coach-for-startups"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/startup"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/sales"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/marketing"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/finance"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/team"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/operations"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/ai-for-business"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/mindset"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/start-here"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/business-ideas"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/sectors"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/schemes"), changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/schemes/dic"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/glossary"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/stages/idea-stage"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/stages/0-to-10-lakh"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/stages/10-lakh-to-1-crore"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/stages/1-to-2-crore"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/stages/2-to-10-crore"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/stages/10-crore-plus"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/licences"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/problems"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/tools"), changeFrequency: "monthly", priority: 0.9 },
    ...tools.flatMap((t) => [`/tools/${t.slug}`, ...(t.mr ? [`/mr/tools/${t.slug}`] : [])].map((path) => ({ url: absoluteUrl(path), changeFrequency: "monthly" as const, priority: 0.8 }))),
    { url: absoluteUrl("/templates"), changeFrequency: "monthly", priority: 0.9 },
    ...templates.map((t) => ({ url: absoluteUrl(`/templates/${t.slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: absoluteUrl("/case-studies"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/gallery"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/videos"), changeFrequency: "weekly", priority: 0.7 },
    { url: absoluteUrl("/podcast"), changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/events"), changeFrequency: "weekly", priority: 0.7 },
    { url: absoluteUrl("/speaking"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/media"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/about"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.6 },
    { url: absoluteUrl("/blogs"), lastModified: blogPosts[0].published, changeFrequency: "weekly", priority: 0.8 },
    ...blogPosts.map((p) => ({ url: absoluteUrl(p.path), lastModified: p.published, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...legalDocs.map((d) => ({ url: absoluteUrl(`/${d.slug}`), changeFrequency: "yearly" as const, priority: 0.3 })),
  ];
}
