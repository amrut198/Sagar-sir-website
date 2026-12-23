import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/speaking") },
  openGraph: { title, description, url: absoluteUrl("/speaking"), images: [SHARE_IMAGE] },
};

export default function SpeakingLayout({ children }: { children: ReactNode }) {
  return children;
}
