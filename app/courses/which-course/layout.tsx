import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { wcFaqs } from "@/components/course-page/which-course";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";

const title = "Which Business Course to Choose? | Sagar Babar";
const description =
  "Not sure which business course to choose? Answer three quick questions about your stage and biggest problem, and see which Sagar Babar course fits.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/courses/which-course"),
  openGraph: { title, description, url: absoluteUrl("/courses/which-course"), ...OPEN_GRAPH },
};

export default function WhichCourseLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageJsonLd path="/courses/which-course" name="Which Course to Choose" description={description} parent={{ name: "Courses", path: "/courses" }} faqs={wcFaqs} />
      {children}
    </>
  );
}
