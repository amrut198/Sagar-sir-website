// Runs after `next build`. Puts the blog and the photo sizes into out/, removes what no page uses, and writes the rules for the web server.
import { cpSync, existsSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { widths } from "../lib/image-sizes.mjs";
import { isHidden, redirects, securityHeaders } from "../lib/site-rules.mjs";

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

// The shared layout says lang="en", so the Marathi pages get their own language here.
for (const f of list(join(out, "mr")).filter((x) => x.endsWith(".html"))) writeFileSync(join(out, f), readFileSync(join(out, f), "utf8").replace('<html lang="en"', '<html lang="mr"'));

// next/image asks only for the sizes in /_img. An original stays when the HTML, a stylesheet or structured data points to it, such as the share image.
const linked = new Set();
for (const f of list(out).filter((x) => /\.(html|css|json|xml|md)$/.test(x)))
  for (const [, photo] of readFileSync(join(out, f), "utf8").matchAll(/(?:(?:src|href|content|poster)="|url\(["']?|https?:\/\/[\w.-]+)(?:https?:\/\/[\w.-]+)?(\/images\/[^"'?)\\\s]+)/g)) linked.add(photo.slice(1));
for (const f of list(join(out, "images"))) if (!linked.has(f)) rmSync(join(out, f));
const empty = (dir) => readdirSync(dir, { withFileTypes: true }).filter((e) => e.isDirectory()).forEach((e) => { empty(join(dir, e.name)); if (!readdirSync(join(dir, e.name)).length) rmSync(join(dir, e.name), { recursive: true }); });
empty(join(out, "images"));

const rows = Object.entries(securityHeaders);
const staging = isHidden(readFileSync(join(out, "index.html"), "utf8"));
const hidden = list(out).filter((f) => f.endsWith(".html") && isHidden(readFileSync(join(out, f), "utf8"))).map((f) => f.split("/").pop().replaceAll(".", "\\."));
const forever = "public, max-age=31536000, immutable";
const month = "public, max-age=2592000";

// LiteSpeed adds a slash to an address that is also the name of a folder, and /tools has both tools.html and tools/.
// So the folders of pages move into _pages/, and the rules below look for them there.
const assets = new Set(["_astro", "_img", "_next", "blog-covers", "blog-images", "blog-thumbs", "fonts", "images", "press"]);
for (const e of readdirSync(out, { withFileTypes: true }).filter((x) => x.isDirectory() && x.name !== "_pages" && !assets.has(x.name))) {
  cpSync(join(out, e.name), join(out, "_pages", e.name), { recursive: true });
  rmSync(join(out, e.name), { recursive: true });
}

// Apache and LiteSpeed. The live server is LiteSpeed, which ignores some Apache settings, so this uses only basic rules.
// A slash at the end is served and not redirected, so a server that adds one by itself can never loop.
const rx = (p) => p.replace(/^\//, "").replace(/[.]/g, "\\.");
writeFileSync(join(out, ".htaccess"), `Options -Indexes
DirectoryIndex index.html
DirectorySlash Off
ErrorDocument 404 /404.html
AddType text/markdown .md

RewriteEngine On
RewriteCond %{HTTP_HOST} ^www\\.(.+)$ [NC]
RewriteRule ^(.*)$ https://%1/$1 [R=301,L]
RewriteCond %{HTTPS} !=on
RewriteCond %{HTTP:X-Forwarded-Proto} !=https
RewriteRule ^(.*)$ https://%{HTTP_HOST}/$1 [R=301,L]
${redirects.map(([from, to]) => (from === "/index.html" ? `RewriteCond %{THE_REQUEST} \\s/index\\.html[\\s?]\nRewriteRule ^index\\.html$ / [R=301,L]` : `RewriteRule ^${rx(from)}$ ${to} [R=301,L]`)).join("\n")}
RewriteCond %{DOCUMENT_ROOT}/$1.html -f
RewriteRule ^(.+?)/?$ /$1.html [L]
RewriteCond %{DOCUMENT_ROOT}/_pages/$1.html -f
RewriteRule ^(.+?)/?$ /_pages/$1.html [L]
RewriteCond %{DOCUMENT_ROOT}/_pages/$1 -f
RewriteRule ^(.+)$ /_pages/$1 [L]

<IfModule mod_headers.c>
${rows.map(([k, v]) => `Header always set ${k} "${v}"`).join("\n")}
Header set Cache-Control "public, max-age=0, must-revalidate"
Header set X-Robots-Tag "${staging ? "noindex, nofollow" : "index, follow"}"
<FilesMatch "^(__next\\..*|${hidden.join("|")})$">
Header set X-Robots-Tag "${staging ? "noindex, nofollow" : "noindex, follow"}"
</FilesMatch>
<FilesMatch "\\.(webp|png|jpe?g|svg|ico|zip)$">
Header set Cache-Control "${month}"
</FilesMatch>
<FilesMatch "\\.(js|css|woff2)$">
Header set Cache-Control "${forever}"
</FilesMatch>
</IfModule>

<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css text/plain text/xml text/markdown application/javascript application/json application/xml image/svg+xml
</IfModule>
`);

const files = list(out);
const size = files.reduce((n, f) => n + statSync(join(out, f)).size, 0);
console.log(`out/: ${files.length} files, ${(size / 1e6).toFixed(1)} MB, ${files.filter((f) => f.endsWith(".html")).length} HTML pages.`);
