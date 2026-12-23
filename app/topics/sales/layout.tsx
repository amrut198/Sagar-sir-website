import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/topics/sales") },
  openGraph: { title, description, url: absoluteUrl("/topics/sales"), images: [SHARE_IMAGE] },
};

export default function SalesTopicLayout({ children }: { children: ReactNode }) {
  return children;
}
