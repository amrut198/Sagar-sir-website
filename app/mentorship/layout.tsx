import type { Metadata } from "next";
import type { ReactNode } from "react";
import { absoluteUrl } from "@/lib/site-config";

const title = "6-Month Business Mentorship Program | Sagar Babar";
const description =
  "A six-month business mentorship program for owners. Group sessions with Sagar, one-on-one time, weekly reviews by his team. Small batch. Apply now.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/mentorship") },
  openGraph: { title, description, url: absoluteUrl("/mentorship") },
};

export default function MentorshipLayout({ children }: { children: ReactNode }) {
  return children;
}
