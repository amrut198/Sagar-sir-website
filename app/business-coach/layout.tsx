import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";

const title = "Marathi Business Coach for Small Businesses | Sagar Babar";
const description =
  "Busy all day but not growing? Sagar Babar is a Marathi business coach for small business owners. Courses from ₹499, plus a 6-month mentorship program.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/business-coach"),
  openGraph: { title, description, url: absoluteUrl("/business-coach"), ...OPEN_GRAPH },
};

export default function BusinessCoachLayout({ children }: { children: ReactNode }) {
  return children;
}
