import type { APIRoute } from "astro";
import { markdownFile, posts } from "@blog/lib/posts";

export const getStaticPaths = () => posts.map((p) => ({ params: { slug: p.slug } }));

/* The post as clean Markdown, used by the Copy page menu and by AI assistants. */
export const GET: APIRoute = ({ params }) => new Response(markdownFile(params.slug!, "en"), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
