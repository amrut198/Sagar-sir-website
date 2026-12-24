"use client";

import { usePathname } from "next/navigation";
import { pageDates } from "@/lib/page-dates";

/** Published and modified dates for search engines, on every page. React moves the meta tags into the head. */
export default function PageDates() {
  const path = usePathname();
  const day = pageDates(path);
  if (!day) return null;
  return (
    <>
      <meta property="article:published_time" content={day.published} />
      <meta property="article:modified_time" content={day.modified} />
    </>
  );
}
