import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/topics/marketing"),
  openGraph: { title, description, url: absoluteUrl("/topics/marketing"), ...OPEN_GRAPH },
};

export default function MarketingTopicLayout({ children }: { children: ReactNode }) {
  return children;
}
