// Serves out/ the way a static host does. `npm start` uses it, and so do the browser tests.
import { createReadStream, existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { constants, createBrotliCompress, createGzip } from "node:zlib";
import { cacheFor, isHidden, redirects, securityHeaders } from "../lib/site-rules.mjs";

const out = join(fileURLToPath(new URL("..", import.meta.url)), "out");
const port = Number(process.env.PORT ?? 3000);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8", ".txt": "text/plain; charset=utf-8", ".md": "text/markdown; charset=utf-8", ".xml": "application/xml; charset=utf-8", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".ico": "image/x-icon", ".woff2": "font/woff2", ".zip": "application/zip" };
const moved = new Map(redirects);
const isFile = (p) => existsSync(p) && statSync(p).isFile();

if (!existsSync(join(out, "index.html"))) throw new Error("out/ is empty. Run `npm run build` first.");

const hiddenPages = new Set(readdirSync(out, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".html")).map((f) => join(out, f)).filter((f) => isHidden(readFileSync(f, "utf8"))));

// A hidden home page means the whole site is staging, so its pictures and files stay out of search too.
const staging = hiddenPages.has(join(out, "index.html"));

createServer((req, res) => {
  const send = (status, headers = {}) => res.writeHead(status, { ...securityHeaders, ...headers });
  if (req.method !== "GET" && req.method !== "HEAD") return send(405, { Allow: "GET, HEAD" }).end();
  const { search, pathname } = new URL(req.url.replace(/^\/+/, "/"), "http://localhost");
  let path;
  try {
    path = decodeURIComponent(pathname);
  } catch {
    return send(400).end();
  }
  const to = moved.get(path) ?? (path.length > 1 && path.endsWith("/") ? path.replace(/\/+$/, "") : undefined);
  if (to) return send(301, { Location: `${to || "/"}${search}` }).end();

  const base = normalize(join(out, path));
  const inside = base === out || base === out + sep || base.startsWith(out + sep);
  const hidden = path.split("/").some((part) => part.startsWith("."));
  const file = !inside || hidden || path.includes("\0") ? undefined : [path === "/" ? join(out, "index.html") : base, `${base}.html`, join(out, "_pages", path), `${join(out, "_pages", path)}.html`].find(isFile);
  const body = file ?? join(out, "404.html");
  const type = types[extname(body)] ?? "application/octet-stream";
  const headers = { "Content-Type": type, "Cache-Control": file ? cacheFor(path) : "no-store", Vary: "Accept-Encoding", "X-Robots-Tag": staging ? "noindex, nofollow" : !file || hiddenPages.has(file) || path.includes("/__next.") ? "noindex, follow" : "index, follow" };
  const { size, mtime } = statSync(body);
  const etag = `"${size.toString(36)}-${mtime.getTime().toString(36)}"`;
  if (file) headers.ETag = etag;
  if (file && req.headers["if-none-match"] === etag) return send(304, headers).end();

  const accepts = String(req.headers["accept-encoding"] ?? "");
  const zip = !/^(text|application\/(json|xml))|svg/.test(type) || size < 1024 ? undefined : /\bbr\b/.test(accepts) ? "br" : /\bgzip\b/.test(accepts) ? "gzip" : undefined;
  if (zip) headers["Content-Encoding"] = zip;
  else headers["Content-Length"] = size;
  send(file ? 200 : 404, headers);
  if (req.method === "HEAD") return res.end();
  const stream = createReadStream(body);
  stream.on("error", () => res.destroy());
  if (!zip) return stream.pipe(res);
  return stream.pipe(zip === "br" ? createBrotliCompress({ params: { [constants.BROTLI_PARAM_QUALITY]: 5 } }) : createGzip()).pipe(res);
}).listen(port, () => console.log(`Serving out/ on http://localhost:${port}`));
