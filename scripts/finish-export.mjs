// Runs after `next build`. Puts the blog and the photo sizes into out/, removes what no page uses, and writes the rules for the web server.
import { cpSync, existsSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { widths } from "../lib/image-sizes.mjs";
import { immutable, longLived, redirects, securityHeaders } from "../lib/site-rules.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const out = join(root, "out");
if (!existsSync(join(out, "index.html"))) throw new Error("out/index.html is missing. Run `next build` first.");
const list = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => relative(out, join(e.parentPath, e.name)).split(sep).join("/"));

// On Windows the export writes __next.contact/__PAGE__.txt, but the browser asks for __next.contact.__PAGE__.txt.
const nested = list(out).filter((f) => /(^|\/)__next\.[^/]+\//.test(f));
for (const f of nested) renameSync(join(out, f), join(out, f.replace(/(__next\..+)$/, (part) => part.replaceAll("/", "."))));
for (const dir of new Set(nested.map((f) => f.replace(/(__next\.[^/]+)\/.+$/, "$1")))) rmSync(join(out, dir), { recursive: true });

// The Astro blog: /blogs, /blogs/<slug>, /blogs/<slug>.md and /blogs/api/posts.json.
const blog = join(root, "public", "blog-static");
if (!existsSync(join(blog, "index.html"))) throw new Error("The blog is missing. Run `npm run blog:build` first.");
cpSync(join(blog, "posts"), join(out, "blogs"), { recursive: true });
cpSync(join(blog, "raw"), join(out, "blogs"), { recursive: true });
cpSync(join(blog, "index.html"), join(out, "blogs.html"));
rmSync(join(out, "blog-static"), { recursive: true, force: true });

cpSync(join(root, ".image-cache", widths.join("-"), "_img"), join(out, "_img"), { recursive: true });

// next/image asks only for the sizes in /_img. An original stays when the HTML, a stylesheet or structured data points to it, such as the share image.
const linked = new Set();
for (const f of list(out).filter((x) => /\.(html|css|json|xml|md)$/.test(x)))
  for (const [, photo] of readFileSync(join(out, f), "utf8").matchAll(/(?:(?:src|href|content|poster)="|url\(["']?|https?:\/\/[\w.-]+)(?:https?:\/\/[\w.-]+)?(\/images\/[^"'?)\\\s]+)/g)) linked.add(photo.slice(1));
for (const f of list(join(out, "images"))) if (!linked.has(f)) rmSync(join(out, f));
const empty = (dir) => readdirSync(dir, { withFileTypes: true }).filter((e) => e.isDirectory()).forEach((e) => { empty(join(dir, e.name)); if (!readdirSync(join(dir, e.name)).length) rmSync(join(dir, e.name), { recursive: true }); });
empty(join(out, "images"));

const rows = Object.entries(securityHeaders);
const forever = "public, max-age=31536000, immutable";
const month = "public, max-age=2592000";

// Cloudflare Pages and Netlify.
writeFileSync(join(out, "_redirects"), `${redirects.map(([from, to]) => `${from} ${to} 301`).join("\n")}\n`);
writeFileSync(join(out, "_headers"), `${[`/*\n${rows.map(([k, v]) => `  ${k}: ${v}`).join("\n")}`, ...immutable.map((p) => `${p}*\n  Cache-Control: ${forever}`), ...longLived.map((p) => `${p}*\n  Cache-Control: ${month}`)].join("\n\n")}\n`);

// Apache and LiteSpeed, which most shared hosting uses.
const rx = (p) => p.replace(/^\//, "").replace(/[.]/g, "\\.");
writeFileSync(join(out, ".htaccess"), `Options -Indexes
DirectorySlash Off
ErrorDocument 404 /404.html
AddType text/markdown .md

RewriteEngine On
RewriteCond %{HTTP_HOST} ^www\\.(.+)$ [NC]
RewriteRule ^(.*)$ https://%1/$1 [R=301,L]
${redirects.map(([from, to]) => (from === "/index.html" ? `RewriteCond %{THE_REQUEST} \\s/index\\.html[\\s?]\nRewriteRule ^index\\.html$ / [R=301,L]` : `RewriteRule ^${rx(from)}$ ${to} [R=301,L]`)).join("\n")}
RewriteCond %{REQUEST_URI} ^/(.+)/$
RewriteCond %{DOCUMENT_ROOT}/%1.html -f
RewriteRule ^ /%1 [R=301,L]
RewriteCond %{DOCUMENT_ROOT}/$1.html -f
RewriteRule ^(.+[^/])$ $1.html [L]

<IfModule mod_headers.c>
${rows.map(([k, v]) => `Header always set ${k} "${v}"`).join("\n")}
Header set Cache-Control "public, max-age=0, must-revalidate"
<If "%{REQUEST_URI} =~ m#^(${longLived.join("|")})#">
Header set Cache-Control "${month}"
</If>
<If "%{REQUEST_URI} =~ m#^(${immutable.join("|")})#">
Header set Cache-Control "${forever}"
</If>
</IfModule>

<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css text/plain text/xml text/markdown application/javascript application/json application/xml image/svg+xml
</IfModule>
`);

const files = list(out);
const size = files.reduce((n, f) => n + statSync(join(out, f)).size, 0);
console.log(`out/: ${files.length} files, ${(size / 1e6).toFixed(1)} MB, ${files.filter((f) => f.endsWith(".html")).length} HTML pages.`);
