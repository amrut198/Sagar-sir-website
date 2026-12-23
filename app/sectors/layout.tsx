import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/sectors") },
  openGraph: { title, description, url: absoluteUrl("/sectors"), images: [SHARE_IMAGE] },
};

export default function SectorsLayout({ children }: { children: ReactNode }) {
  return children;
}
