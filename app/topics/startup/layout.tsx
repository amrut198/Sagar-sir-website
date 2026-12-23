import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/topics/startup") },
  openGraph: { title, description, url: absoluteUrl("/topics/startup"), images: [SHARE_IMAGE] },
};

export default function StartupTopicLayout({ children }: { children: ReactNode }) {
  return children;
}
