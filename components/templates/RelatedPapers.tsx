"use client";

import { useRef } from "react";
import Link from "@/components/shared/SiteLink";
import { useInView } from "motion/react";
import { useLanguage } from "@/app/i18n";
import MiniPaper from "./MiniPaper";
import { templateBySlug } from "./registry";

/** Three other papers as they really look, cut off below the first lines. */
export default function RelatedPapers({ slugs }: { slugs: string[] }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLUListElement>(null);
  const near = useInView(ref, { once: true, margin: "600px 0px" });
  return (
    <ul ref={ref} className="grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {slugs.map((s) => {
        const info = templateBySlug(s);
        return (
          <li key={s} className="min-w-0">
            <Link href={`/templates/${s}`} className="group block">
              <MiniPaper slug={s} load={near} />
              <span className="mt-4 block text-lg font-semibold leading-snug text-bone group-hover:text-crimson-2">{t(info.name)}</span>
              <span className="mt-1 block text-base leading-relaxed text-mist">{t(info.short)}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
