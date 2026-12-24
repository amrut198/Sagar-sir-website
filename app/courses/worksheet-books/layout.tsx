import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { bkFaqs } from "@/components/course-page/worksheet-books";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";

const title = "Printed Business Worksheet Book (Marathi & English)";
const description =
  "A printed business worksheet book for Business 1.0, Sales & Marketing and the Ultimate Bundle. Work on paper, in Marathi and English. From ₹99 for buyers.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/courses/worksheet-books"),
  openGraph: { title, description, url: absoluteUrl("/courses/worksheet-books"), ...OPEN_GRAPH },
};

export default function WorksheetBooksLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageJsonLd path="/courses/worksheet-books" name="Printed Worksheet Books" description={description} parent={{ name: "Courses", path: "/courses" }} faqs={bkFaqs} />
      {children}
    </>
  );
}
