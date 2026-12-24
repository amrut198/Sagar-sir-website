import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/sectors"),
  openGraph: { title, description, url: absoluteUrl("/sectors"), ...OPEN_GRAPH },
};

export default function SectorsLayout({ children }: { children: ReactNode }) {
  return children;
}
