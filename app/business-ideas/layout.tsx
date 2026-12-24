import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/business-ideas"),
  openGraph: { title, description, url: absoluteUrl("/business-ideas"), ...OPEN_GRAPH },
};

export default function BusinessIdeasLayout({ children }: { children: ReactNode }) {
  return children;
}
