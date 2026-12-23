import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/topics/marketing") },
  openGraph: { title, description, url: absoluteUrl("/topics/marketing"), images: [SHARE_IMAGE] },
};

export default function MarketingTopicLayout({ children }: { children: ReactNode }) {
  return children;
}
