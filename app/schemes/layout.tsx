import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/schemes"),
  openGraph: { title, description, url: absoluteUrl("/schemes"), ...OPEN_GRAPH },
};

export default function SchemesLayout({ children }: { children: ReactNode }) {
  return children;
}
