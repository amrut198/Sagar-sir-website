import type { APIRoute } from "astro";
import { markdownFile, posts } from "@blog/lib/posts";

export const getStaticPaths = () => posts.map((p) => ({ params: { slug: p.slug } }));
export const GET: APIRoute = ({ params }) => new Response(markdownFile(params.slug!, "mr"), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
