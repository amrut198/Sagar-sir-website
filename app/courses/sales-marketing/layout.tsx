import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { smFaqs, smEnrolUrl } from "@/components/course-page/sales-marketing";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";

const title = "Sales & Marketing Course in Marathi | Sagar Babar";
const description =
  "Get more customers and close more sales. A practical sales and marketing course in Marathi: funnels, objection handling, local and digital. ₹2,999.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/courses/sales-marketing"),
  openGraph: { title, description, url: absoluteUrl("/courses/sales-marketing"), ...OPEN_GRAPH },
};

export default function SalesMarketingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageJsonLd path="/courses/sales-marketing" name="Sales & Marketing" description={description} parent={{ name: "Courses", path: "/courses" }} course={{ price: 2999, url: smEnrolUrl, language: "mr" }} faqs={smFaqs} />
      {children}
    </>
  );
}
