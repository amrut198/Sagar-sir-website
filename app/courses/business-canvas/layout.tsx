import type { Metadata } from "next";
import type { ReactNode } from "react";
import { absoluteUrl } from "@/lib/site-config";

const title = "Business Model Canvas Course in Marathi | ₹499";
const description =
  "Map your whole business on one page before you spend money. A short course on the Business Model Canvas in Marathi, 9 steps. ₹499 by Sagar Babar.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/courses/business-canvas") },
  openGraph: { title, description, url: absoluteUrl("/courses/business-canvas") },
};

export default function BusinessCanvasLayout({ children }: { children: ReactNode }) {
  return children;
}
