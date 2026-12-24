import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/speaking"),
  openGraph: { title, description, url: absoluteUrl("/speaking"), ...OPEN_GRAPH },
};

export default function SpeakingLayout({ children }: { children: ReactNode }) {
  return children;
}
