import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/stages/0-to-10-lakh"),
  openGraph: { title, description, url: absoluteUrl("/stages/0-to-10-lakh"), ...OPEN_GRAPH },
};

export default function TenLakhStageLayout({ children }: { children: ReactNode }) {
  return children;
}
