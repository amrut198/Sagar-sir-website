import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Business Course in Marathi | Sagar Babar Courses",
  description:
    "Pick a practical business course in simple Marathi: start a business, plan it on one page, get customers, grow on LinkedIn. From ₹499. By Sagar Babar.",
  alternates: alternatesFor("/courses"),
  openGraph: {
    ...OPEN_GRAPH,
    title: "Business Course in Marathi | Sagar Babar Courses",
    description: "Practical business courses in simple Marathi by Sagar Babar. From ₹499.",
    url: absoluteUrl("/courses"),
  },
};

export default function CoursesLayout({ children }: { children: ReactNode }) {
  return children;
}
