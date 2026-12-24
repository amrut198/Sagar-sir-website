import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";
import { session } from "@/components/masterclass/data";
import { description, title } from "./meta";

/* Search engines are kept out until a real date is set in components/masterclass/data.ts. */
export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/masterclass"),
  openGraph: { title, description, url: absoluteUrl("/masterclass"), ...OPEN_GRAPH },
  ...(session ? {} : { robots: { index: false, follow: true } }),
};

export default function MasterclassLayout({ children }: { children: ReactNode }) {
  return children;
}
