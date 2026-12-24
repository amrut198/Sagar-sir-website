// Redirects and response headers for every way the site is served: `next dev`, `npm start`, and Apache or LiteSpeed.

// Old live-site URLs that still get Google impressions (GSC, Dec 2026).
export const redirects = [
  ["/business-canvas", "/courses/business-canvas"],
  ["/course", "/courses"],
  ["/all-courses", "/courses"],
  ["/work.html", "/courses"],
  ["/index.html", "/"],
  ["/blog", "/blogs"],
  ["/terms", "/terms-conditions"],
];

export const securityHeaders = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN",
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
};

/** Pages whose own robots tag keeps them out of search, such as the 404 page. The X-Robots-Tag header has to say the same. */
export const isHidden = (html) => /<meta name="robots" content="noindex/.test(html);

/** Folders whose files never change under the same name. */
export const immutable = ["/_next/static/", "/_astro/", "/fonts/"];
/** Pictures can be replaced under the same name, so browsers ask again after a month. */
export const longLived = ["/_img/", "/images/", "/blog-covers/", "/blog-images/", "/blog-thumbs/", "/press/"];
export const cacheFor = (path) =>
  immutable.some((p) => path.startsWith(p)) ? "public, max-age=31536000, immutable" : longLived.some((p) => path.startsWith(p)) ? "public, max-age=2592000" : "public, max-age=0, must-revalidate";
