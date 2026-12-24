import path from "node:path";
import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import { redirects, securityHeaders } from "./lib/site-rules.mjs";
import { widths } from "./lib/image-sizes.mjs";
import { isStaging, siteUrl } from "./lib/site-url.mjs";

const shared: NextConfig = {
  poweredByHeader: false,
  env: { NEXT_PUBLIC_SITE_URL: siteUrl() },
  images: {
    // The sizes are made by scripts/make-images.mjs, because a static site has no server to resize photos.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    imageSizes: widths.filter((w) => w < 640),
    deviceSizes: widths.filter((w) => w >= 640),
  },
  experimental: {
    // lucide-react is optimized by default; motion is not.
    optimizePackageImports: ["motion"],
  },
  turbopack: {
    root: path.join(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// `next build` writes plain files to out/, and scripts/finish-export.mjs adds the blog, redirects and headers.
// Only the development server needs these rules from Next.
const development: NextConfig = {
  ...shared,
  redirects: async () => redirects.map(([source, destination]) => ({ source, destination, permanent: false })),
  headers: async () => [
    { source: "/:path*", headers: Object.entries(securityHeaders).map(([key, value]) => ({ key, value })) },
    { source: "/((?!masterclass|_next).*)", headers: [{ key: "X-Robots-Tag", value: isStaging(siteUrl()) ? "noindex, nofollow" : "index, follow" }] },
  ],
  rewrites: async () => [
    { source: "/blogs", destination: "/blog-static/index.html" },
    { source: "/blogs/api/posts.json", destination: "/blog-static/posts/api/posts.json" },
    { source: "/blogs/:slug([a-z0-9-]+).md", destination: "/blog-static/raw/:slug.md" },
    { source: "/blogs/:slug([a-z0-9-]+)", destination: "/blog-static/posts/:slug.html" },
  ],
};

export default function config(phase: string): NextConfig {
  return phase === PHASE_DEVELOPMENT_SERVER ? development : { ...shared, output: "export" };
}
