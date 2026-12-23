import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";
import { description, title } from "./meta";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/stages/idea-stage") },
  openGraph: { title, description, url: absoluteUrl("/stages/idea-stage"), images: [SHARE_IMAGE] },
};

export default function IdeaStageLayout({ children }: { children: ReactNode }) {
  return children;
}
