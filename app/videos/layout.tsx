import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/videos") },
  openGraph: { title, description, url: absoluteUrl("/videos"), images: [SHARE_IMAGE] },
};

export default function VideosLayout({ children }: { children: ReactNode }) {
  return children;
}
