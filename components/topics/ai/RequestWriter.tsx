"use client";

import { useLanguage } from "@/app/i18n";
import { useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { ChoiceField, NumberField, SelectField, box } from "@/components/tools/ui";
import { findPrivate, kinds } from "@/lib/ai/privacy";
import { buildRequest, checkRequest, jobs, languages, sampleOf, styles, type RequestValues } from "@/lib/ai/request";

/* 2. The first request: seven jobs as a plain list with the time each one takes today. The chosen job opens its form, and the finished request stands beside it, ready to copy. */
export default function RequestWriter() {
  const { t } = useLanguage();
  const [raw, setV] = useState<RequestValues>({ ...sampleOf("replies"), language: "Simple Marathi", style: "Friendly" });
  const [edited, setEdited] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  // The sample follows the language of the page. Once the visitor types, their own words stay as they are.
  const v = edited ? raw : { ...raw, who: t(raw.who), details: t(raw.details) };
  const errors = checkRequest(v);
  const ready = Object.keys(errors).length === 0;
  const hidden = findPrivate(`${v.who}\n${v.details}`);
  const text = ready ? buildRequest(v, t) : "";
  const set = (key: keyof RequestValues, value: string) => {
    const own = key === "who" || key === "details";
    setV((x) => ({ ...(own ? { ...x, who: v.who, details: v.details } : x), [key]: value }) as RequestValues);
    if (own) setEdited(true);
  };
  const error = (key: "who" | "details" | "words") => (touched[key] && errors[key] ? t(errors[key]) : undefined);

  // A new job brings its own sample, unless the visitor has typed something.
  const pick = (id: string) => setV((x) => (edited ? { ...x, job: id, words: sampleOf(id).words } : { ...x, ...sampleOf(id) }));
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 1800);
  };
  const open = "inline-flex min-h-11 items-center gap-2 rounded-full border border-veil/25 px-5 text-sm font-bold text-bone transition hover:border-bone";

  return (
    <section aria-label={t("Write your first request")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Seven jobs you can hand over" title="Write Your First Request" aside={<p className="max-w-xl text-base leading-relaxed text-mist">{t("“Write a post for my shop” brings back a post for any shop. Tell it who you are, what you want, the facts and the style. Choose a job and change the sample.")}</p>} />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
        <div>
          <fieldset>
            <legend className="sr-only">{t("Choose a job")}</legend>
            <div className="border-t-2 border-bone">
              {jobs.map((j) => (
                <label key={j.id} className="group flex cursor-pointer items-baseline justify-between gap-4 border-b border-veil/15 py-3.5 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-crimson-2">
                  <input type="radio" name="ai-job" value={j.id} checked={v.job === j.id} onChange={() => pick(j.id)} className="sr-only" />
                  <span>
                    <span className="block text-lg font-semibold leading-snug text-bone transition-colors group-hover:text-crimson-2 group-has-[:checked]:text-crimson-2">{t(j.name)}</span>
                    <span className="mt-0.5 block text-sm text-mist">{t("Today:")} {t(j.today).charAt(0).toLowerCase() + t(j.today).slice(1)}</span>
                  </span>
                  <span aria-hidden className="text-crimson-2 opacity-0 group-has-[:checked]:opacity-100">→</span>
                </label>
              ))}
            </div>
          </fieldset>
          <p className="mt-3 text-sm leading-relaxed text-mist">{t("The times are a rough guide. Your own will be different.")}</p>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] self-start overflow-hidden rounded-2xl border border-veil/15 bg-ink-2 xl:grid-cols-2">
          <form noValidate onSubmit={(e) => e.preventDefault()} className="space-y-5 p-5 sm:p-7">
            <div>
              <label htmlFor="ai-who" className="block text-base font-semibold text-bone">{t("Who are you?")} <span className="font-normal text-mist">{t("I run…")}</span></label>
              <input id="ai-who" type="text" maxLength={120} value={v.who} onChange={(e) => set("who", e.target.value)} onBlur={() => setTouched((x) => ({ ...x, who: true }))} aria-invalid={!!error("who")} aria-describedby={error("who") ? "ai-who-e" : undefined} className={`mt-2 ${box(error("who"))}`} />
              {error("who") && <p id="ai-who-e" role="alert" className="mt-1.5 text-sm font-medium text-crimson-2">{error("who")}</p>}
            </div>
            <div>
              <label htmlFor="ai-details" className="block text-base font-semibold text-bone">{t("What are the facts?")}</label>
              <textarea id="ai-details" rows={6} maxLength={900} value={v.details} onChange={(e) => set("details", e.target.value)} onBlur={() => setTouched((x) => ({ ...x, details: true }))} aria-invalid={!!error("details")} aria-describedby={error("details") ? "ai-details-e" : undefined} className={`mt-2 py-2.5 leading-relaxed ${box(error("details"))}`} />
              {error("details") && <p id="ai-details-e" role="alert" className="mt-1.5 text-sm font-medium text-crimson-2">{error("details")}</p>}
            </div>
            <SelectField label={t("Language")} value={v.language} onChange={(x) => set("language", x)} options={languages.map((l) => ({ value: l, label: t(l) }))} />
            <ChoiceField label={t("Style")} value={v.style} onChange={(x) => set("style", x)} options={styles.map((s) => ({ value: s, label: t(s) }))} />
            <NumberField label={t("Longest answer")} suffix={t("words")} value={v.words} error={error("words")} onChange={(x) => set("words", x)} onBlur={() => setTouched((x) => ({ ...x, words: true }))} />
          </form>
          <div className="border-t border-veil/15 p-5 sm:p-7 xl:border-l xl:border-t-0">
            <h3 className="text-lg font-semibold text-bone">{t("Your request")}</h3>
            {ready ? (
              <>
                <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-bone [overflow-wrap:anywhere]">{text}</p>
                {hidden.length > 0 && <p role="alert" className="mt-4 border-l-4 border-crimson pl-4 text-base leading-relaxed text-bone">{t("Take this out first:")} {[...new Set(hidden.map((h) => t(kinds[h.kind].label)))].join(", ")}. {t("Private details should not go into an AI tool.")}</p>}
                <div className="mt-6 flex flex-wrap gap-2">
                  <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-crimson px-6 text-sm font-bold text-white transition hover:bg-blaze-deep">{state === "copied" ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}<span aria-live="polite">{t({ idle: "Copy the request", copied: "Copied", failed: "Could not copy" }[state])}</span></button>
                  {hidden.length === 0 && (
                    <>
                      <a href={`https://chatgpt.com/?q=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer" className={open}><ExternalLink className="size-4" aria-hidden /> {t("Open in ChatGPT")}</a>
                      <a href={`https://claude.ai/new?q=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer" className={open}><ExternalLink className="size-4" aria-hidden /> {t("Open in Claude")}</a>
                    </>
                  )}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-mist">{t("For Gemini or any other tool, copy the request and paste it there. We do not see what you type. The two “Open” buttons send it to that tool.")}</p>
              </>
            ) : (
              <p role="status" className="mt-3 text-base leading-relaxed text-mist">{t("Correct the fields on the left, and the request will appear here.")}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
