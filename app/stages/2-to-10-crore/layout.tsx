import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/stages/2-to-10-crore") },
  openGraph: { title, description, url: absoluteUrl("/stages/2-to-10-crore"), images: [SHARE_IMAGE] },
};

export default function TenCroreStageLayout({ children }: { children: ReactNode }) {
  return children;
}
