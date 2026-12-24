import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/business-coach-for-startups"),
  openGraph: { title, description, url: absoluteUrl("/business-coach-for-startups"), ...OPEN_GRAPH },
};

export default function StartupCoachLayout({ children }: { children: ReactNode }) {
  return children;
}
