"use client";

import Link from "@/components/shared/SiteLink";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import Reviews from "@/components/home/sections/Reviews";

export default function LearnerVoices() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("What learners say")} className="pt-16">
      <Reviews />
      <div className="gutter mt-2">
        <Link
          href="/#case-studies"
          className="inline-flex min-h-12 items-center gap-2 rounded-full border border-veil/25 px-7 text-sm font-bold tracking-[0.12em] text-bone transition hover:border-bone hover:bg-veil/10"
        >
          {t("SEE CASE STUDIES")} <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
