import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/stages/idea-stage"),
  openGraph: { title, description, url: absoluteUrl("/stages/idea-stage"), ...OPEN_GRAPH },
};

export default function IdeaStageLayout({ children }: { children: ReactNode }) {
  return children;
}
