import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { isPublished, parseFrontmatter } from "@/astro-blog/src/lib/frontmatter";
import { pageDates } from "./page-dates";

const dir = path.join(process.cwd(), "astro-blog/src/posts");

/* The blog itself is built by Astro; the sitemap, the RSS feed and llms.txt read the same Markdown files. */
export const blogPosts = readdirSync(dir)
  .filter((f) => f.endsWith(".md"))
  .map((f) => parseFrontmatter(readFileSync(path.join(dir, f), "utf8")).data)
  .filter((d) => isPublished(d.date))
  .map((d) => ({ title: d.title, description: d.excerpt, path: `/blogs/${d.slug}`, published: pageDates(`/blogs/${d.slug}`)?.published ?? new Date(`${d.date} UTC`).toISOString(), order: Number(d.order) }))
  .sort((a, b) => b.published.localeCompare(a.published) || a.order - b.order);
