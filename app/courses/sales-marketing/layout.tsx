import type { Metadata } from "next";
import type { ReactNode } from "react";
import { absoluteUrl } from "@/lib/site-config";

const title = "Sales & Marketing Course in Marathi | Sagar Babar";
const description =
  "Get more customers and close more sales. A practical sales and marketing course in Marathi: funnels, objection handling, local and digital. ₹2,999.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/courses/sales-marketing") },
  openGraph: { title, description, url: absoluteUrl("/courses/sales-marketing") },
};

export default function SalesMarketingLayout({ children }: { children: ReactNode }) {
  return children;
}
