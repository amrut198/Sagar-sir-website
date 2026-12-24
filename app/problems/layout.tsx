import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/problems"),
  openGraph: { title, description, url: absoluteUrl("/problems"), ...OPEN_GRAPH },
};

export default function ProblemsLayout({ children }: { children: ReactNode }) {
  return children;
}
