import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/business-coach-for-startups") },
  openGraph: { title, description, url: absoluteUrl("/business-coach-for-startups"), images: [SHARE_IMAGE] },
};

export default function StartupCoachLayout({ children }: { children: ReactNode }) {
  return children;
}
