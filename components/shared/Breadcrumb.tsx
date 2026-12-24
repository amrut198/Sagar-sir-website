"use client";

import { useLanguage } from "@/app/i18n";
import Link from "@/components/shared/SiteLink";

/** Home / parent / this page. The same path is in the page's breadcrumb schema. */
export default function Breadcrumb({ parent, here, className = "mb-5" }: { parent: { name: string; path: string }; here: string; className?: string }) {
  const { t } = useLanguage();
  const link = "inline-block py-1 hover:text-bone";
  return (
    <nav aria-label={t("Breadcrumb")} className={`text-sm text-mist ${className}`}>
      <Link href="/" className={link}>{t("Home")}</Link> / <Link href={parent.path} className={link}>{t(parent.name)}</Link> / <span aria-current="page" className="text-bone">{t(here)}</span>
    </nav>
  );
}
