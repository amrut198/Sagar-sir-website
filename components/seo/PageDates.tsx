"use client";

import { usePathname } from "next/navigation";
import { pageDates } from "@/lib/page-dates";

/** Published and modified dates for search engines, on every page. React moves the meta tags into the head. */
export default function PageDates() {
  const path = usePathname();
  if (!path || path.startsWith("/_") || path === "/404") return null;
  const day = pageDates(path);
  const at = (d: string) => `${d}T00:00:00+05:30`;
  return (
    <>
      <meta property="article:published_time" content={at(day.published)} />
      <meta property="article:modified_time" content={at(day.modified)} />
    </>
  );
}
