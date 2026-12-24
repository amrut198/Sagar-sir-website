import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/topics/mindset"),
  openGraph: { title, description, url: absoluteUrl("/topics/mindset"), ...OPEN_GRAPH },
};

export default function MindsetTopicLayout({ children }: { children: ReactNode }) {
  return children;
}
