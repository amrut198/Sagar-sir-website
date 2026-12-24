import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/topics/ai-for-business"),
  openGraph: { title, description, url: absoluteUrl("/topics/ai-for-business"), ...OPEN_GRAPH },
};

export default function AiTopicLayout({ children }: { children: ReactNode }) {
  return children;
}
