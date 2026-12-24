import { blogPosts } from "@/lib/blog-posts";
import type { MetadataRoute } from "next";
import { pageDates } from "@/lib/page-dates";
import { SITE_URL, absoluteUrl } from "@/lib/site-config";
import { legalDocs } from "@/lib/legal";
import { templates } from "@/components/templates/registry";
import { tools } from "@/components/tools/registry";

export const dynamic = "force-static";

// Only pages that exist go here; add each page as it is built.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: pageDates("/").modified, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/courses"), lastModified: pageDates("/courses").modified, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/courses/business-1.0"), lastModified: pageDates("/courses/business-1.0").modified, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/courses/sales-marketing"), lastModified: pageDates("/courses/sales-marketing").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/courses/business-canvas"), lastModified: pageDates("/courses/business-canvas").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/courses/linkedin-growth"), lastModified: pageDates("/courses/linkedin-growth").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/courses/ultimate-business-bundle"), lastModified: pageDates("/courses/ultimate-business-bundle").modified, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/courses/which-course"), lastModified: pageDates("/courses/which-course").modified, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/courses/worksheet-books"), lastModified: pageDates("/courses/worksheet-books").modified, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/mentorship"), lastModified: pageDates("/mentorship").modified, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/programs"), lastModified: pageDates("/programs").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/business-coach"), lastModified: pageDates("/business-coach").modified, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/business-coach/pune"), lastModified: pageDates("/business-coach/pune").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/growth"), lastModified: pageDates("/growth").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/business-coach-for-msme"), lastModified: pageDates("/business-coach-for-msme").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/business-coach-for-women"), lastModified: pageDates("/business-coach-for-women").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/business-coach-for-startups"), lastModified: pageDates("/business-coach-for-startups").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/startup"), lastModified: pageDates("/topics/startup").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/sales"), lastModified: pageDates("/topics/sales").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/marketing"), lastModified: pageDates("/topics/marketing").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/finance"), lastModified: pageDates("/topics/finance").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/team"), lastModified: pageDates("/topics/team").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/operations"), lastModified: pageDates("/topics/operations").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/ai-for-business"), lastModified: pageDates("/topics/ai-for-business").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/topics/mindset"), lastModified: pageDates("/topics/mindset").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/start-here"), lastModified: pageDates("/start-here").modified, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/business-ideas"), lastModified: pageDates("/business-ideas").modified, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/sectors"), lastModified: pageDates("/sectors").modified, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/schemes"), lastModified: pageDates("/schemes").modified, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/schemes/dic"), lastModified: pageDates("/schemes/dic").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/glossary"), lastModified: pageDates("/glossary").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/stages/idea-stage"), lastModified: pageDates("/stages/idea-stage").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/stages/0-to-10-lakh"), lastModified: pageDates("/stages/0-to-10-lakh").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/stages/10-lakh-to-1-crore"), lastModified: pageDates("/stages/10-lakh-to-1-crore").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/stages/1-to-2-crore"), lastModified: pageDates("/stages/1-to-2-crore").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/stages/2-to-10-crore"), lastModified: pageDates("/stages/2-to-10-crore").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/stages/10-crore-plus"), lastModified: pageDates("/stages/10-crore-plus").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/licences"), lastModified: pageDates("/licences").modified, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/problems"), lastModified: pageDates("/problems").modified, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/tools"), lastModified: pageDates("/tools").modified, changeFrequency: "monthly", priority: 0.9 },
    ...tools.flatMap((t) => [`/tools/${t.slug}`, ...(t.mr ? [`/mr/tools/${t.slug}`] : [])].map((path) => ({ url: absoluteUrl(path), lastModified: pageDates(path).modified, changeFrequency: "monthly" as const, priority: 0.8 }))),
    { url: absoluteUrl("/templates"), lastModified: pageDates("/templates").modified, changeFrequency: "monthly", priority: 0.9 },
    ...templates.map((t) => ({ url: absoluteUrl(`/templates/${t.slug}`), lastModified: pageDates(`/templates/${t.slug}`).modified, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: absoluteUrl("/case-studies"), lastModified: pageDates("/case-studies").modified, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/gallery"), lastModified: pageDates("/gallery").modified, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/videos"), lastModified: pageDates("/videos").modified, changeFrequency: "weekly", priority: 0.7 },
    { url: absoluteUrl("/podcast"), lastModified: pageDates("/podcast").modified, changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/events"), lastModified: pageDates("/events").modified, changeFrequency: "weekly", priority: 0.7 },
    { url: absoluteUrl("/speaking"), lastModified: pageDates("/speaking").modified, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/media"), lastModified: pageDates("/media").modified, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/about"), lastModified: pageDates("/about").modified, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/contact"), lastModified: pageDates("/contact").modified, changeFrequency: "yearly", priority: 0.6 },
    { url: absoluteUrl("/blogs"), lastModified: blogPosts[0].published, changeFrequency: "weekly", priority: 0.8 },
    ...blogPosts.map((p) => ({ url: absoluteUrl(p.path), lastModified: p.published, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...legalDocs.map((d) => ({ url: absoluteUrl(`/${d.slug}`), lastModified: pageDates(`/${d.slug}`).modified, changeFrequency: "yearly" as const, priority: 0.3 })),
  ];
}
