import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { mtFaqs } from "@/components/mentorship/data";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";

const title = "Business Mentorship Program in Marathi | Sagar Babar";
const description =
  "A six-month business mentorship program for owners. Group sessions with Sagar, one-on-one time, weekly reviews by his team. Small batch. Apply now.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/mentorship"),
  openGraph: { title, description, url: absoluteUrl("/mentorship"), ...OPEN_GRAPH },
};

export default function MentorshipLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageJsonLd path="/mentorship" name="Business Mentorship" description={description} faqs={mtFaqs} />
      {children}
    </>
  );
}
