"use client";

import Link from "@/components/shared/SiteLink";
import { useLanguage } from "@/app/i18n";
import { toolBySlug, toolPath } from "./registry";

export default function RelatedTools({ slugs }: { slugs: string[] }) {
  const { lang, t } = useLanguage();
  return (
    <ul className="mt-3 border-t border-veil/15">
      {slugs.map((s) => {
        const tool = toolBySlug(s);
        const mr = lang === "mr" ? tool.mr : undefined;
        return (
          <li key={s} className="border-b border-veil/15">
            <Link href={toolPath(s, mr ? "mr" : "en")} className="group block py-4">
              <span className="block text-base font-semibold text-bone group-hover:text-crimson-2">{mr?.name ?? t(tool.name)}</span>
              <span className="mt-0.5 block text-base text-mist">{mr?.short ?? t(tool.short)}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
