import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/stages/10-crore-plus") },
  openGraph: { title, description, url: absoluteUrl("/stages/10-crore-plus"), images: [SHARE_IMAGE] },
};

export default function TenPlusStageLayout({ children }: { children: ReactNode }) {
  return children;
}
