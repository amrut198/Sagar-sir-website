import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/stages/0-to-10-lakh") },
  openGraph: { title, description, url: absoluteUrl("/stages/0-to-10-lakh"), images: [SHARE_IMAGE] },
};

export default function TenLakhStageLayout({ children }: { children: ReactNode }) {
  return children;
}
