"use client";

import { sizedPath, usualWidth } from "./image-sizes.mjs";
import largest from "./image-widths.json";

const limits: Record<string, number> = largest;

/** Points next/image to the sizes made by scripts/make-images.mjs. In development the original file is used. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (process.env.NODE_ENV === "development" || !src.startsWith("/images/")) return `${src}?w=${width}`;
  return sizedPath(src, Math.min(width, limits[src.slice(8)] ?? usualWidth));
}
