import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/business-coach/pune") },
  openGraph: { title, description, url: absoluteUrl("/business-coach/pune"), images: [SHARE_IMAGE] },
};

export default function PuneLayout({ children }: { children: ReactNode }) {
  return children;
}
