"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/app/i18n";

/** Tools with a Marathi page have two addresses, so the EN / मराठी switch in the header moves between them. */
export default function LanguageSync({ page, other }: { page: "en" | "mr"; other: string }) {
  const { lang, setLang } = useLanguage();
  const router = useRouter();
  const matched = useRef(false);

  useEffect(() => {
    if (lang === page) matched.current = true;
    else if (matched.current) router.push(other);
    else if (page === "en") router.replace(other);
    else setLang(page);
  }, [lang, page, other, router, setLang]);
  return null;
}
