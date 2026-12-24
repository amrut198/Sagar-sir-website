import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/stages/1-to-2-crore"),
  openGraph: { title, description, url: absoluteUrl("/stages/1-to-2-crore"), ...OPEN_GRAPH },
};

export default function TwoCroreStageLayout({ children }: { children: ReactNode }) {
  return children;
}
