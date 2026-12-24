// Copies the Astro build into public/, where next.config.ts serves it at /blogs and /blogs/<slug>.
import { cpSync, existsSync, rmSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "astro-blog", "dist");
if (!existsSync(join(dist, "blogs.html"))) throw new Error("Run the Astro build first: npm run blog:build");

for (const [from, to] of [["blogs.html", "blog-static/index.html"], ["blogs", "blog-static/posts"], ["raw", "blog-static/raw"], ["blog-mr", "blog-mr"], ["_astro", "_astro"], ["blog-covers", "blog-covers"], ["blog-thumbs", "blog-thumbs"], ["blog-images", "blog-images"]]) {
  const target = join(root, "public", to);
  rmSync(target, { recursive: true, force: true });
  cpSync(join(dist, from), target, { recursive: true });
}
console.log("Blog copied into public/.");
