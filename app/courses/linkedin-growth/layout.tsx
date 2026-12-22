import type { Metadata } from "next";
import type { ReactNode } from "react";
import { absoluteUrl } from "@/lib/site-config";

const title = "LinkedIn Course for Business Owners: B2B Leads | Sagar Babar";
const description =
  "A LinkedIn course for business owners who want B2B leads. Positioning, content, Sales Navigator, Ads and analytics in 3 modules. ₹1,999, 7-day money-back.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/courses/linkedin-growth") },
  openGraph: { title, description, url: absoluteUrl("/courses/linkedin-growth") },
};

export default function LinkedInGrowthLayout({ children }: { children: ReactNode }) {
  return children;
}
