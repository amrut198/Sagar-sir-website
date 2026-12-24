import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/start-here"),
  openGraph: { title, description, url: absoluteUrl("/start-here"), ...OPEN_GRAPH },
};

export default function StartHereLayout({ children }: { children: ReactNode }) {
  return children;
}
