import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/stages/10-crore-plus"),
  openGraph: { title, description, url: absoluteUrl("/stages/10-crore-plus"), ...OPEN_GRAPH },
};

export default function TenPlusStageLayout({ children }: { children: ReactNode }) {
  return children;
}
