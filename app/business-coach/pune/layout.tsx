import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/business-coach/pune"),
  openGraph: { title, description, url: absoluteUrl("/business-coach/pune"), ...OPEN_GRAPH },
};

export default function PuneLayout({ children }: { children: ReactNode }) {
  return children;
}
