import { useEffect } from "react";
import { LanguageProvider, useLanguage } from "@/app/i18n";

/* The page is in English. For a visitor who reads in Marathi, the Marathi article is fetched once and shown in place of the English one. */
function Swap({ file }: { file: string }) {
  const { lang } = useLanguage();
  useEffect(() => {
    const show = (mr: boolean) => {
      document.querySelectorAll<HTMLElement>("main[data-blog]").forEach((m) => (m.hidden = (m.dataset.blog === "mr") !== mr));
      dispatchEvent(new Event("blog:language"));
    };
    if (lang !== "mr") return show(false);
    if (document.querySelector("main[data-blog=mr]")) return show(true);
    let live = true;
    fetch(file)
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
      .then((html) => {
        if (!live) return;
        document.querySelector("main[data-blog=en]")!.insertAdjacentHTML("afterend", html);
        show(true);
      })
      .catch(() => {}); // The English article stays.
    return () => {
      live = false;
    };
  }, [lang, file]);
  return null;
}

export default function BlogMarathi({ file }: { file: string }) {
  return (
    <LanguageProvider>
      <Swap file={file} />
    </LanguageProvider>
  );
}
