import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { coFaqs } from "@/components/coach/data";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";

const title = "Marathi Business Coach for Small Businesses | Sagar Babar";
const description =
  "Busy all day but not growing? Sagar Babar is a Marathi business coach for small business owners. Courses from ₹499, plus a 6-month mentorship program.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/business-coach") },
  openGraph: { title, description, url: absoluteUrl("/business-coach"), images: [SHARE_IMAGE] },
};

export default function BusinessCoachLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageJsonLd path="/business-coach" name="Marathi Business Coach" description={description} faqs={coFaqs} />
      {children}
    </>
  );
}
