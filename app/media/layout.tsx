import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/media") },
  openGraph: { title, description, url: absoluteUrl("/media"), images: [SHARE_IMAGE] },
};

export default function MediaLayout({ children }: { children: ReactNode }) {
  return children;
}
