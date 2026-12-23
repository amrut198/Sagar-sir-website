import type { APIRoute } from "astro";
import { markdownOf, posts } from "@blog/lib/posts";

/* Every published post with its full text, at /blogs/api/posts.json. */
export const GET: APIRoute = () => new Response(JSON.stringify({ count: posts.length, posts: posts.map((p) => ({ ...p, content: markdownOf(p.slug) })) }), { headers: { "Content-Type": "application/json; charset=utf-8" } });
