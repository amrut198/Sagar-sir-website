import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/videos"),
  openGraph: { title, description, url: absoluteUrl("/videos"), ...OPEN_GRAPH },
};

export default function VideosLayout({ children }: { children: ReactNode }) {
  return children;
}
