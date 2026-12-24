import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Sagar Babar | Courses, Mentorship, Speaking",
  description:
    "Contact Sagar Babar's team about course access, payments, mentorship, institution programs, speaking or media. Email contact@sagarbabar.com.",
  alternates: alternatesFor("/contact"),
  openGraph: {
    ...OPEN_GRAPH,
    title: "Contact Sagar Babar | Courses, Mentorship, Speaking",
    description: "Write to Sagar Babar's team about courses, mentorship, speaking or media.",
    url: absoluteUrl("/contact"),
  },
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
