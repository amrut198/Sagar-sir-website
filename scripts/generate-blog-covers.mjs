// Draws the pictures of the blog at 1200x675: covers with a phrase (for sharing), the same photos without words
// (for the pages), and the figures inside the articles listed in blog-figures.mjs.
//   npm run blog:covers            only missing pictures; add -- --force to redraw all
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { figures } from "./blog-figures.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const dataUrl = (path, type) => `data:${type};base64,${readFileSync(join(root, path)).toString("base64")}`;
const bebas = dataUrl("node_modules/@fontsource/bebas-neue/files/bebas-neue-latin-400-normal.woff2", "font/woff2");
const inter = dataUrl("node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2", "font/woff2");
const rupee = dataUrl("node_modules/@fontsource-variable/inter/files/inter-latin-ext-wght-normal.woff2", "font/woff2");
const serif = dataUrl("node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2", "font/woff2");

// [slug, photo in public/images, photo position, first line, large phrase]
const covers = [
  ["pashudhan-udyojakta-yojana-maharashtra-apply-online", "course-sales-marketing", "50% 14%", "Livestock scheme", "Open again"],
  ["msme-late-payment-new-law-2026-recover-money", "msme/bills", "50% 45%", "A bill has a limit", "45 days"],
  ["new-rules-1-january-2027-small-business", "course-canvas", "50% 22%", "From 1 January 2027", "Seven changes"],
  ["pmegp-loan-2026-27-open-or-closed", "msme/grinder", "50% 40%", "PMEGP 2026-27", "Open or closed?"],
  ["ecommerce-rules-january-2027-small-online-sellers", "msme/stock", "50% 60%", "Selling online", "The real price"],
  ["whatsapp-business-ai-india-setup-small-shop", "women/cake", "60% 45%", "A customer writes at", "10.40 pm"],
];

const fonts = `@font-face{font-family:B;src:url(${bebas})} @font-face{font-family:S;font-style:italic;src:url(${serif})}
  @font-face{font-family:I;font-weight:100 900;src:url(${inter});unicode-range:U+0000-00FF,U+2000-206F} @font-face{font-family:I;font-weight:100 900;src:url(${rupee});unicode-range:U+20A0-20C0}
  *{margin:0;box-sizing:border-box} body{width:1200px;height:675px;background:#0e0e13;color:#f4f1ec;font-family:I,sans-serif;position:relative}
  main{padding:56px 64px;height:100%;display:flex;flex-direction:column} h1{font:400 76px/.95 B,I;letter-spacing:.02em;border-bottom:3px solid #f4f1ec;padding-bottom:22px}`;
const photo = (src, position) => `background:#07070a url(${dataUrl(`public/images/${src}.webp`, "image/webp")}) ${position}/cover`;

const draw = {
  steps: ({ title, items }) => `<main><h1>${title}</h1><ol style="list-style:none;padding:0;flex:1;display:flex;flex-direction:column">${items
    .map(([k, v, on]) => `<li style="flex:1;display:grid;grid-template-columns:400px 1fr;align-items:center;border-bottom:1px solid #ffffff2e"><b style="font:400 56px/1 B;letter-spacing:.02em;color:${on ? "#ff3d5a" : "#f4f1ec"}">${k}</b><span style="font-size:35px;font-weight:500">${v}</span></li>`)
    .join("")}</ol></main>`,
  bars: ({ title, max, rows }) => `<main><h1>${title}</h1><div style="flex:1;display:flex;flex-direction:column;justify-content:space-evenly;padding-top:14px">${rows
    .map(([k, n, label, colour]) => `<div><p style="display:flex;justify-content:space-between;font-size:31px;font-weight:500"><span>${k}</span><b style="font-weight:700">${label}</b></p><i style="display:block;height:34px;margin-top:9px;width:${Math.max(2, (n / max) * 100)}%;background:${colour}"></i></div>`)
    .join("")}</div></main>`,
  two: ({ title, a, b }) => `<main><h1>${title}</h1><div style="flex:1;display:grid;grid-template-columns:1fr 1fr;gap:56px;padding-top:26px">${[[a, "#d9b46a"], [b, "#ff3d5a"]]
    .map(([[head, ...rows], colour]) => `<div><h2 style="font:400 50px/1 B;letter-spacing:.02em;color:${colour}">${head}</h2><ul style="list-style:none;padding:0;margin-top:14px">${rows.map((r) => `<li style="font-size:32px;font-weight:500;padding:17px 0;border-top:1px solid #ffffff2e">${r}</li>`).join("")}</ul></div>`)
    .join("")}</div></main>`,
  digits: ({ title, from, to, note }) => `<main><h1>${title}</h1><div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:34px">${[from, to]
    .map((n) => `<div style="display:flex;align-items:center;gap:26px"><b style="font:400 84px/1 B;width:86px">${n}</b><span style="display:flex;gap:9px">${Array.from({ length: n }, (_, i) => `<i style="font:400 48px/76px B;width:55px;height:76px;text-align:center;background:${i >= from ? "#e5132b" : "#2b2b35"}">${(i * 7 + 3) % 10}</i>`).join("")}</span></div>`)
    .join("")}</div><p style="font-size:32px;font-weight:500;line-height:1.35">${note}</p></main>`,
  chat: ({ ask, bad, good }) => `<main style="gap:26px;justify-content:center">
    <p style="align-self:flex-start;max-width:880px;background:#2b2b35;padding:24px 30px;font-size:35px;line-height:1.3">${ask}</p>
    ${[["Without rules", bad, "#e5132b"], ["With your rules", good, "#d9b46a"]].map(([k, t, c]) => `<div style="align-self:flex-end;width:900px;border-left:8px solid ${c};background:#1b1b23;padding:22px 30px"><b style="font-size:27px;color:${c}">${k}</b><p style="font-size:35px;line-height:1.3;margin-top:7px">${t}</p></div>`).join("")}</main>`,
  photo: ({ src, pos }) => `<style>body{${photo(src, pos)}}</style>`,
};

const jobs = [];
for (const [slug, src, position, over, phrase] of covers) {
  jobs.push([`blog-covers/${slug}`, `<style>body{${photo(src, position)}} body:before{content:"";position:absolute;inset:0;background:linear-gradient(to top,#07070af2,#07070a99 38%,#07070a1a 75%)}
    div{position:absolute;left:64px;bottom:52px} i{font:italic 54px/1 S;display:block} b{font:400 176px/.92 B;letter-spacing:.02em;display:block;margin-top:12px} u{position:absolute;left:0;bottom:0;width:100%;height:10px;background:#e5132b}</style><div><i>${over}</i><b>${phrase}</b></div><u></u>`]);
  jobs.push([`blog-thumbs/${slug}`, draw.photo({ src, pos: position })]);
}
for (const [slug, list] of Object.entries(figures)) for (const [name, kind, data] of list) jobs.push([`blog-images/${slug}/${name}`, draw[kind](data)]);

const file = (name) => join(root, "astro-blog", "public", `${name}.webp`);
const todo = jobs.filter(([name]) => process.argv.includes("--force") || !existsSync(file(name)));
if (todo.length) {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 675 }, deviceScaleFactor: 1.5 });
  for (const [name, html] of todo) {
    await page.setContent(`<style>${fonts}</style>${html}`);
    await page.evaluate(() => document.fonts.ready);
    if (await page.evaluate(() => document.documentElement.scrollHeight > 675 || document.documentElement.scrollWidth > 1200)) throw new Error(`${name}: the text does not fit`);
    mkdirSync(join(file(name), ".."), { recursive: true });
    await sharp(await page.screenshot()).resize(1200, 675).webp({ quality: 84 }).toFile(file(name));
  }
  await browser.close();
}
// Phones get a smaller copy of the thumbnail.
for (const [slug] of covers) await sharp(file(`blog-thumbs/${slug}`)).resize(640).webp({ quality: 72, effort: 6 }).toFile(file(`blog-thumbs/${slug}-640`));
console.log(`${todo.length} picture(s) drawn, ${jobs.length} in total.`);
