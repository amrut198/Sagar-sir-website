// Makes the smaller WebP sizes of every photo in public/images, and lib/image-widths.json, which tells next/image how wide each one goes.
// Files that are newer than their photo are kept, so only the first run is slow.
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { cpus } from "node:os";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { largestFor, sizedPath, usualWidth, widths } from "../lib/image-sizes.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const photos = readdirSync(join(root, "public", "images"), { recursive: true, withFileTypes: true })
  .filter((e) => e.isFile() && /\.(webp|jpe?g|png|avif)$/i.test(e.name))
  .map((e) => relative(join(root, "public"), join(e.parentPath, e.name)).split(sep).join("/"))
  .sort();

// A new folder for new widths, so old sizes never reach the site.
const cache = join(root, ".image-cache", widths.join("-"));
const limits = {};
let made = 0;
async function resize(photo) {
  const file = join(root, "public", photo);
  const { width } = await sharp(file).metadata();
  const largest = largestFor(width);
  if (largest !== usualWidth) limits[photo.slice(7)] = largest;
  for (const w of widths.filter((x) => x <= largest)) {
    const target = join(cache, sizedPath(`/${photo}`, w));
    if (existsSync(target) && statSync(target).mtimeMs >= statSync(file).mtimeMs) continue;
    mkdirSync(dirname(target), { recursive: true });
    const small = await sharp(file).resize(w, null, { withoutEnlargement: true }).webp({ quality: 70, effort: 6 }).toBuffer();
    // Saving a photo again can make it larger, and then the original is better.
    if (/\.webp$/i.test(photo) && small.length >= statSync(file).size) copyFileSync(file, target);
    else writeFileSync(target, small);
    made++;
  }
}
const queue = [...photos];
await Promise.all(Array.from({ length: Math.max(1, Math.min(4, cpus().length - 1)) }, async () => {
  for (let photo = queue.shift(); photo; photo = queue.shift()) await resize(photo);
}));

const json = `${JSON.stringify(Object.fromEntries(Object.entries(limits).sort(([a], [b]) => (a < b ? -1 : 1))), null, 2)}\n`;
const list = join(root, "lib", "image-widths.json");
if (!existsSync(list) || readFileSync(list, "utf8").replace(/\r\n/g, "\n") !== json) writeFileSync(list, json);
console.log(`${photos.length} photos, ${made} new sizes made.`);
