import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Copy, Download, ExternalLink, FileText } from "lucide-react";
import { words, type Lang } from "@blog/lib/words";

/* Copies the article as Markdown, opens or downloads it, or hands the page to an AI assistant. */
export default function CopyPageMenu({ slug, title, url, lang }: { lang: Lang; slug: string; title: string; url: string }) {
  const w = words[lang];
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const raw = lang === "mr" ? `/blog-mr/${slug}.md` : `/blogs/${slug}.md`;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      const items = [...box.current!.querySelectorAll<HTMLElement>("[role=menuitem]")];
      const at = items.indexOf(document.activeElement as HTMLElement);
      const next = e.key === "ArrowDown" ? at + 1 : at < 0 ? items.length - 1 : at - 1;
      items[(next + items.length) % items.length].focus();
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(await (await fetch(raw)).text());
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 1800);
  };
  const ask = (base: string) => `${base}${encodeURIComponent(`${w.prompt} ${title} ${url}`)}`;
  const label = { idle: w.copy, copied: w.copied, failed: w.failed }[state];
  const item = "flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-base text-bone transition-colors hover:bg-veil/[0.07] focus-visible:bg-veil/[0.07]";

  return (
    <div ref={box} className="relative">
      <button ref={button} type="button" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-veil/25 bg-ink-2 px-4 text-base font-medium text-bone transition hover:border-bone">
        <Copy className="size-4 text-crimson-2" aria-hidden /> {w.copy}
        <ChevronDown className={`size-4 text-mist transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <div role="menu" aria-label={w.copy} className="absolute right-0 z-40 mt-2 w-60 rounded-xl border border-veil/15 bg-ink-2 p-1.5 shadow-2xl shadow-black/40 max-sm:left-0 max-sm:right-auto">
          <button type="button" role="menuitem" onClick={copy} className={item}>{state === "copied" ? <Check className="size-4 text-crimson-2" aria-hidden /> : <Copy className="size-4 text-mist" aria-hidden />} {label}</button>
          <a role="menuitem" href={raw} target="_blank" rel="noopener" onClick={() => setOpen(false)} className={item}><FileText className="size-4 text-mist" aria-hidden /> {w.view}</a>
          <a role="menuitem" href={raw} download={`${slug}.md`} onClick={() => setOpen(false)} className={item}><Download className="size-4 text-mist" aria-hidden /> {w.download}</a>
          <a role="menuitem" href={ask("https://chatgpt.com/?q=")} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className={item}><ExternalLink className="size-4 text-mist" aria-hidden /> {w.ask("ChatGPT")}</a>
          <a role="menuitem" href={ask("https://claude.ai/new?q=")} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className={item}><ExternalLink className="size-4 text-mist" aria-hidden /> {w.ask("Claude")}</a>
        </div>
      )}
      <p role="status" className="sr-only">{state === "idle" ? "" : label}</p>
    </div>
  );
}
