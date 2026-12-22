import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { business1 } from "@/components/course-page/business-1";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";

const title = "Business 1.0: How to Start a Business Course in Marathi";
const description =
  "Learn how to start a business with a step-by-step course in Marathi: 15 modules, worksheets, cash-flow template. ₹999, lifetime access. By Sagar Babar.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/courses/business-1.0") },
  openGraph: { title, description, url: absoluteUrl("/courses/business-1.0"), images: [SHARE_IMAGE] },
};

export default function Business1Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageJsonLd path="/courses/business-1.0" name="Business 1.0" description={description} parent={{ name: "Courses", path: "/courses" }} course={{ price: 999, url: business1.enrolUrl, language: "mr", workload: "PT3H" }} faqs={business1.faqs} />
      {children}
    </>
  );
}
