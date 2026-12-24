import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { prFaqs } from "@/components/programs/data";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";

const title = "Business Coaching Program Options | Sagar Babar";
const description =
  "Compare each business coaching program from Sagar Babar: 6-month mentorship, free community, workshops and team sessions. See the time and cost of each.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/programs"),
  openGraph: { title, description, url: absoluteUrl("/programs"), ...OPEN_GRAPH },
};

export default function ProgramsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageJsonLd path="/programs" name="Programs" description={description} faqs={prFaqs} />
      {children}
    </>
  );
}
