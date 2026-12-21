import type { Metadata } from "next";
import type { ReactNode } from "react";
import { absoluteUrl } from "@/lib/site-config";

const title = "Business 1.0: How to Start a Business Course in Marathi";
const description =
  "Learn how to start a business with a step-by-step course in Marathi: 15 modules, worksheets, cash-flow template. ₹999, lifetime access. By Sagar Babar.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/courses/business-1.0") },
  openGraph: { title, description, url: absoluteUrl("/courses/business-1.0") },
};

export default function Business1Layout({ children }: { children: ReactNode }) {
  return children;
}
