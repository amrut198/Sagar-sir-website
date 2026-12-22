import type { Metadata } from "next";
import type { ReactNode } from "react";
import { absoluteUrl } from "@/lib/site-config";

const title = "Printed Business Worksheet Book (Marathi & English)";
const description =
  "A printed business worksheet book for Business 1.0, Sales & Marketing and the Ultimate Bundle. Work on paper, in Marathi and English. From ₹99 for buyers.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/courses/worksheet-books") },
  openGraph: { title, description, url: absoluteUrl("/courses/worksheet-books") },
};

export default function WorksheetBooksLayout({ children }: { children: ReactNode }) {
  return children;
}
