import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { lgFaqs, lgEnrolUrl } from "@/components/course-page/linkedin-growth";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";

const title = "LinkedIn Course for Business Owners: B2B Leads | Sagar Babar";
const description =
  "A LinkedIn course for business owners who want B2B leads. Positioning, content, Sales Navigator, Ads and analytics in 3 modules. ₹1,999, 7-day money-back.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/courses/linkedin-growth") },
  openGraph: { title, description, url: absoluteUrl("/courses/linkedin-growth"), images: [SHARE_IMAGE] },
};

export default function LinkedInGrowthLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageJsonLd path="/courses/linkedin-growth" name="LinkedIn Playbook" description={description} parent={{ name: "Courses", path: "/courses" }} course={{ price: 1999, url: lgEnrolUrl }} faqs={lgFaqs} />
      {children}
    </>
  );
}
