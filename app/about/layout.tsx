import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/about"),
  openGraph: { title, description, url: absoluteUrl("/about"), ...OPEN_GRAPH },
};

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children;
}
