import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/topics/ai-for-business") },
  openGraph: { title, description, url: absoluteUrl("/topics/ai-for-business"), images: [SHARE_IMAGE] },
};

export default function AiTopicLayout({ children }: { children: ReactNode }) {
  return children;
}
