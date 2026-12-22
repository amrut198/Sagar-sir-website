import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { bkFaqs } from "@/components/course-page/worksheet-books";
import { SHARE_IMAGE, absoluteUrl } from "@/lib/site-config";

const title = "Printed Business Worksheet Book (Marathi & English)";
const description =
  "A printed business worksheet book for Business 1.0, Sales & Marketing and the Ultimate Bundle. Work on paper, in Marathi and English. From ₹99 for buyers.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/courses/worksheet-books") },
  openGraph: { title, description, url: absoluteUrl("/courses/worksheet-books"), images: [SHARE_IMAGE] },
};

export default function WorksheetBooksLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageJsonLd path="/courses/worksheet-books" name="Printed Worksheet Books" description={description} parent={{ name: "Courses", path: "/courses" }} faqs={bkFaqs} />
      {children}
    </>
  );
}
