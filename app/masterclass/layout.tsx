import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";
import { session } from "@/components/masterclass/data";
import { description, title } from "./meta";

/* Search engines are kept out until a real date is set in components/masterclass/data.ts. */
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/masterclass") },
  openGraph: { title, description, url: absoluteUrl("/masterclass"), images: [SHARE_IMAGE] },
  ...(session ? {} : { robots: { index: false, follow: true } }),
};

export default function MasterclassLayout({ children }: { children: ReactNode }) {
  return children;
}
