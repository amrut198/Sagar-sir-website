import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { bcFaqs, bcEnrolUrl } from "@/components/course-page/business-canvas";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";

const title = "Business Model Canvas Course in Marathi | ₹499";
const description =
  "Map your whole business on one page before you spend money. A short course on the Business Model Canvas in Marathi, 9 steps. ₹499 by Sagar Babar.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/courses/business-canvas"),
  openGraph: { title, description, url: absoluteUrl("/courses/business-canvas"), ...OPEN_GRAPH },
};

export default function BusinessCanvasLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageJsonLd path="/courses/business-canvas" name="Business Canvas" description={description} parent={{ name: "Courses", path: "/courses" }} course={{ price: 499, url: bcEnrolUrl, language: "mr" }} faqs={bcFaqs} />
      {children}
    </>
  );
}
