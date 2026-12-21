import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";

// Only pages that exist go here; add each page as it is built.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, changeFrequency: "weekly", priority: 1 }];
}
