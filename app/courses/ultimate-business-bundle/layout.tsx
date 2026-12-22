import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { ubFaqs, ubEnrolUrl } from "@/components/course-page/bundle";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";

const title = "Ultimate Business Course Bundle in Marathi | ₹3,499";
const description =
  "Business 1.0, Sales & Marketing and Business Canvas in one business course bundle for ₹3,499. Start, plan and grow your business in simple Marathi.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/courses/ultimate-business-bundle") },
  openGraph: { title, description, url: absoluteUrl("/courses/ultimate-business-bundle"), images: [SHARE_IMAGE] },
};

export default function BundleLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageJsonLd path="/courses/ultimate-business-bundle" name="Ultimate Business Bundle" description={description} parent={{ name: "Courses", path: "/courses" }} course={{ price: 3499, url: ubEnrolUrl, language: "mr" }} faqs={ubFaqs} />
      {children}
    </>
  );
}
