import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/case-studies"),
  openGraph: { title, description, url: absoluteUrl("/case-studies"), ...OPEN_GRAPH },
};

export default function CaseStudiesLayout({ children }: { children: ReactNode }) {
  return children;
}
