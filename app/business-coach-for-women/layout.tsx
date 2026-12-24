import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/business-coach-for-women"),
  openGraph: { title, description, url: absoluteUrl("/business-coach-for-women"), ...OPEN_GRAPH },
};

export default function WomenCoachLayout({ children }: { children: ReactNode }) {
  return children;
}
