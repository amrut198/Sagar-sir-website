import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/problems") },
  openGraph: { title, description, url: absoluteUrl("/problems"), images: [SHARE_IMAGE] },
};

export default function ProblemsLayout({ children }: { children: ReactNode }) {
  return children;
}
