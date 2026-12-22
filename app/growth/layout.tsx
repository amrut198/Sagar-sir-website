import type { Metadata } from "next";
import type { ReactNode } from "react";
import { absoluteUrl } from "@/lib/site-config";

const title = "Free Marathi Business WhatsApp Group | Sagar Babar";
const description =
  "Join Sagar Babar's free Growth Community, a Marathi business WhatsApp group for owners. Practical tips, new resources and session updates. No cost.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl("/growth") },
  openGraph: { title, description, url: absoluteUrl("/growth") },
};

export default function GrowthLayout({ children }: { children: ReactNode }) {
  return children;
}
