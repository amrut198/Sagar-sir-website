import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";

export const dynamic = "force-static";

// AI search and answer engines may crawl and cite the site; training-only crawlers are blocked.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot"], allow: "/" },
      { userAgent: ["Bytespider", "CCBot"], disallow: "/" },
      { userAgent: "*", allow: "/", disallow: ["/api/", "/cdn-cgi/"] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
