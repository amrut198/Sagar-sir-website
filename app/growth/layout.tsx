import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageJsonLd from "@/components/seo/PageJsonLd";
import { growthFaqs } from "@/components/growth/data";
import { OPEN_GRAPH, absoluteUrl, alternatesFor } from "@/lib/site-config";

const title = "Free Marathi Business WhatsApp Group | Sagar Babar";
const description =
  "Join Sagar Babar's free Growth Community, a Marathi business WhatsApp group for owners. Practical tips, new resources and session updates. No cost.";

export const metadata: Metadata = {
  title,
  description,
  alternates: alternatesFor("/growth"),
  openGraph: { title, description, url: absoluteUrl("/growth"), ...OPEN_GRAPH },
};

export default function GrowthLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageJsonLd path="/growth" name="Growth Community" description={description} faqs={growthFaqs} />
      {children}
    </>
  );
}
