import type { Metadata } from "next";
import type { ReactNode } from "react";
import { absoluteUrl } from "@/lib/site-config";

const title = "Ultimate Business Course Bundle in Marathi | ₹3,499";
const description =
  "Business 1.0, Sales & Marketing and Business Canvas in one business course bundle for ₹3,499. Start, plan and grow your business in simple Marathi.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/courses/ultimate-business-bundle") },
  openGraph: { title, description, url: absoluteUrl("/courses/ultimate-business-bundle") },
};

export default function BundleLayout({ children }: { children: ReactNode }) {
  return children;
}
