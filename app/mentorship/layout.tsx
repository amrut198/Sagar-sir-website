import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { mtFaqs } from "@/components/mentorship/data";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";

const title = "6-Month Business Mentorship Program | Sagar Babar";
const description =
  "A six-month business mentorship program for owners. Group sessions with Sagar, one-on-one time, weekly reviews by his team. Small batch. Apply now.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/mentorship") },
  openGraph: { title, description, url: absoluteUrl("/mentorship"), images: [SHARE_IMAGE] },
};

export default function MentorshipLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageJsonLd path="/mentorship" name="Business Mentorship" description={description} faqs={mtFaqs} />
      {children}
    </>
  );
}
