import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/business-coach-for-women") },
  openGraph: { title, description, url: absoluteUrl("/business-coach-for-women"), images: [SHARE_IMAGE] },
};

export default function WomenCoachLayout({ children }: { children: ReactNode }) {
  return children;
}
