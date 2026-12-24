// @ts-check
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { siteUrl } from "../lib/site-url.mjs";

const here = (path) => fileURLToPath(new URL(path, import.meta.url));
try {
  process.loadEnvFile(here("../.env.local"));
} catch {
  // Servers set their variables in their own settings.
}
const SITE = siteUrl();

// Blog-only app. Its static output is copied into the Next.js site's public folder by scripts/merge-astro-blog.mjs.
export default defineConfig({
  root: here("."),
  site: SITE,
  output: "static",
  // The .html suffix keeps /blogs/slug.html on disk, which next.config.ts serves as /blogs/slug.
  build: { format: "file", assets: "_astro" },
  trailingSlash: "never",
  devToolbar: { enabled: false },
  integrations: [react()],
  server: { port: 4321 },
  vite: {
    plugins: [tailwindcss()],
    define: { "process.env.NEXT_PUBLIC_SITE_URL": JSON.stringify(SITE) },
    resolve: {
      // The real header, footer and theme are imported from the site; only the Next-specific modules are swapped.
      alias: [
        { find: "next/link", replacement: here("./src/shims/next-link.tsx") },
        { find: "next/image", replacement: here("./src/shims/next-image.tsx") },
        { find: "next/navigation", replacement: here("./src/shims/next-navigation.ts") },
        { find: /^@blog\//, replacement: here("./src/") },
        { find: /^@\//, replacement: here("../") },
      ],
      dedupe: ["react", "react-dom"],
    },
    server: { fs: { allow: [here("..")] } },
  },
});
