import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/licences"),
  openGraph: { title, description, url: absoluteUrl("/licences"), ...OPEN_GRAPH },
};

export default function LicencesLayout({ children }: { children: ReactNode }) {
  return children;
}
