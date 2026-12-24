import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/glossary"),
  openGraph: { title, description, url: absoluteUrl("/glossary"), ...OPEN_GRAPH },
};

export default function GlossaryLayout({ children }: { children: ReactNode }) {
  return children;
}
