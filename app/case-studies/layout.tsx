import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/case-studies") },
  openGraph: { title, description, url: absoluteUrl("/case-studies"), images: [SHARE_IMAGE] },
};

export default function CaseStudiesLayout({ children }: { children: ReactNode }) {
  return children;
}
