import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/start-here") },
  openGraph: { title, description, url: absoluteUrl("/start-here"), images: [SHARE_IMAGE] },
};

export default function StartHereLayout({ children }: { children: ReactNode }) {
  return children;
}
