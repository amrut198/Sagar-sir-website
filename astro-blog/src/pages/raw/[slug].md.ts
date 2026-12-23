import type { APIRoute } from "astro";
import { markdownOf, posts } from "@blog/lib/posts";
import { absoluteUrl } from "@/lib/site-config";

export const getStaticPaths = () => posts.map((p) => ({ params: { slug: p.slug } }));

/* The post as clean Markdown, used by the Copy page menu and by AI assistants. */
export const GET: APIRoute = ({ params }) => {
  const p = posts.find((x) => x.slug === params.slug)!;
  const head = [`# ${p.title}`, "", `> ${p.excerpt}`, "", `**Category:** ${p.category.title}  `, `**Author:** ${p.author}  `, `**Published:** ${p.date} · ${p.readTime}  `, `**URL:** ${absoluteUrl(`/blogs/${p.slug}`)}`, "", `![${p.title}](${absoluteUrl(p.image)})`, ""].join("\n");
  const body = markdownOf(p.slug).replace(/\]\((\/[^)]+)\)/g, (_, path) => `](${absoluteUrl(path)})`);
  return new Response(`${head}\n${body}\n`, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
};
