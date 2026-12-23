import path from "node:path";
import type { NextConfig } from "next";

const SITE_HOST = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://sagarbabar.com").host;

// Old live-site URLs that still get Google impressions (GSC, Dec 2026).
const legacyRedirects: [string, string][] = [
  ["/business-canvas", "/courses/business-canvas"],
  ["/course", "/courses"],
  ["/all-courses", "/courses"],
  ["/work.html", "/courses"],
  ["/index.html", "/"],
  ["/blog", "/blogs"],
  ["/terms", "/terms-conditions"],
];

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
  },
  experimental: {
    // lucide-react and recharts are optimized by default; motion is not.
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
  async redirects() {
    return [
      ...(SITE_HOST.startsWith("www.")
        ? []
        : [
            {
              source: "/:path*",
              has: [{ type: "host" as const, value: `www.${SITE_HOST}` }],
              destination: `https://${SITE_HOST}/:path*`,
              permanent: true,
            },
          ]),
      ...legacyRedirects.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
  // The blog is a separate Astro build, copied into public/ by scripts/merge-astro-blog.mjs.
  async rewrites() {
    return [
      { source: "/blogs", destination: "/blog-static/index.html" },
      { source: "/blogs/api/posts.json", destination: "/blog-static/posts/api/posts.json" },
      { source: "/blogs/:slug([a-z0-9-]+).md", destination: "/blog-static/raw/:slug.md" },
      { source: "/blogs/:slug([a-z0-9-]+)", destination: "/blog-static/posts/:slug.html" },
    ];
  },
  async headers() {
    return [
      { source: "/blog-static/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|ico|woff|woff2)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
