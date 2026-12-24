import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/topics/team"),
  openGraph: { title, description, url: absoluteUrl("/topics/team"), ...OPEN_GRAPH },
};

export default function TeamTopicLayout({ children }: { children: ReactNode }) {
  return children;
}
