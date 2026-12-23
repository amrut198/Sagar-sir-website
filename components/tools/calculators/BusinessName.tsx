"use client";

import { useId, useState } from "react";
import { Check, Copy, RefreshCw, Star } from "lucide-react";
import { FEELINGS, TRADES, checkNames, namesOnPage, type BusinessName, type NameValues } from "@/lib/tools/names";
import type { ToolLang } from "@/lib/tools/core";
import { Calculator, ChoiceField, FormTools, SelectField, useToolForm } from "../ui";

const sample: NameValues = { trade: "kirana", feeling: "traditional", own: "", place: "" };

const text = {
  en: {
    label: "Business name generator", trade: "What will you sell or do?", feeling: "How should the name feel?",
    own: "Your family name or a word you like", ownHint: "Optional. Type it in Marathi letters to see the Marathi board spelling.",
    place: "Village, area or city", placeHint: "Optional. It is added after the name.",
    title: "Names for you", set: (a: number, b: number) => `Set ${a} of ${b}`, more: "Show more names", fix: "Correct the field marked in red to see names.",
    save: "Keep in your list:", saved: "Remove from your list:", copy: "Copy", copied: "Copied", failed: "Could not copy",
    list: "Your shortlist", empty: "Tap the star next to a name to keep it here. The list is cleared when you close the page.", copyAll: "Copy the shortlist",
    note: "These are ideas. We do not check whether another business already uses a name.",
  },
  mr: {
    label: "व्यवसाय नाव जनरेटर", trade: "तुमचा व्यवसाय कोणता?", feeling: "नाव कसे वाटायला हवे?",
    own: "आडनाव किंवा आवडता शब्द", ownHint: "ऐच्छिक. मराठीत लिहा, म्हणजे पाटीवरचे मराठी नाव दिसेल.",
    place: "गाव, परिसर किंवा शहर", placeHint: "ऐच्छिक. हे नावानंतर जोडले जाते.",
    title: "तुमच्यासाठी नावे", set: (a: number, b: number) => `${b} पैकी यादी ${a}`, more: "आणखी नावे दाखवा", fix: "नावे पाहण्यासाठी लाल रंगातील चूक दुरुस्त करा.",
    save: "यादीत ठेवा:", saved: "यादीतून काढा:", copy: "कॉपी करा", copied: "कॉपी झाले", failed: "कॉपी झाले नाही",
    list: "तुमची निवड", empty: "आवडलेल्या नावाजवळचा तारा दाबा, ते नाव इथे राहील. पान बंद केल्यावर ही यादी पुसली जाते.", copyAll: "निवडलेली नावे कॉपी करा",
    note: "या फक्त कल्पना आहेत. हे नाव दुसरा कोणी वापरत आहे का, हे इथे तपासले जात नाही.",
  },
};

/* Letters, not numbers, so this one opens the normal keyboard. */
function TextField({ label, hint, value, error, onChange, onBlur }: { label: string; hint: string; value: string; error?: string; onChange: (v: string) => void; onBlur: () => void }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-base font-semibold text-bone">{label}</label>
      <p id={`${id}-hint`} className="mt-0.5 text-sm leading-snug text-mist">{hint}</p>
      <input id={id} type="text" autoComplete="off" maxLength={40} value={value} aria-invalid={!!error} aria-describedby={`${id}-hint${error ? ` ${id}-error` : ""}`} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} className={`mt-2 min-h-12 w-full rounded-lg border bg-ink px-3.5 text-base text-bone focus:outline-none focus:ring-2 focus:ring-crimson-2/40 ${error ? "border-crimson-2" : "border-veil/25 focus:border-crimson-2"}`} />
      {error && <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm font-medium text-crimson-2">{error}</p>}
    </div>
  );
}

export default function BusinessNameTool({ lang }: { lang: ToolLang }) {
  const t = text[lang];
  const form = useToolForm(sample, (v) => checkNames(v, lang));
  const [page, setPage] = useState(0);
  const [kept, setKept] = useState<BusinessName[]>([]);
  const [copied, setCopied] = useState<{ id: string; ok: boolean } | null>(null);
  const r = form.valid ? namesOnPage(form.values, page) : null;

  const set = (key: keyof NameValues, value: string) => {
    form.set(key, value);
    setPage(0);
  };
  const main = (n: BusinessName) => (lang === "mr" ? (n.dev ?? n.rom) : (n.rom ?? n.dev))!;
  const other = (n: BusinessName) => (n.dev && n.rom ? (lang === "mr" ? n.rom : n.dev) : undefined);
  const line = (n: BusinessName) => [main(n), other(n)].filter(Boolean).join(" / ");
  const isKept = (n: BusinessName) => kept.some((k) => line(k) === line(n));
  const toggle = (n: BusinessName) => setKept((list) => (isKept(n) ? list.filter((k) => line(k) !== line(n)) : [...list, n]));
  const copy = async (id: string, value: string) => {
    let ok = true;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      ok = false;
    }
    setCopied({ id, ok });
    window.setTimeout(() => setCopied(null), 1800);
  };
  const icon = "grid size-11 place-items-center rounded-lg text-mist hover:bg-veil/[0.07] hover:text-bone";
  const pill = "inline-flex min-h-11 items-center gap-2 rounded-full border border-veil/25 px-4 text-sm font-semibold text-bone hover:border-bone";

  const row = (n: BusinessName, from: string) => {
    const id = `${from} ${line(n)}`;
    const on = isKept(n);
    return (
      <li key={line(n)} className="flex items-start justify-between gap-3 border-b border-veil/15 py-3">
        <div className="min-w-0">
          <p lang={main(n) === n.dev ? "mr" : "en"} className="text-lg font-semibold leading-snug text-bone">{main(n)}</p>
          {other(n) && <p lang={lang === "mr" ? "en" : "mr"} className="text-base text-bone">{other(n)}</p>}
          <p className="mt-0.5 text-sm leading-snug text-mist">{n[lang]}</p>
        </div>
        <div className="flex shrink-0">
          <button type="button" aria-pressed={on} aria-label={`${on ? t.saved : t.save} ${main(n)}`} onClick={() => toggle(n)} className={icon}><Star className={`size-5 ${on ? "fill-crimson-2 text-crimson-2" : ""}`} aria-hidden /></button>
          <button type="button" aria-label={`${t.copy}: ${main(n)}`} onClick={() => copy(id, line(n))} className={icon}>{copied?.id === id && copied.ok ? <Check className="size-5 text-crimson-2" aria-hidden /> : <Copy className="size-5" aria-hidden />}</button>
        </div>
      </li>
    );
  };
  const own = form.bind("own");
  const place = form.bind("place");

  return (
    <Calculator
      label={t.label}
      form={
        <>
          {form.changed && <FormTools form={{ ...form, reset: () => { form.reset(); setPage(0); } }} lang={lang} />}
          <SelectField label={t.trade} value={form.values.trade} onChange={(v) => set("trade", v)} options={TRADES.map((x) => ({ value: x.id, label: x[lang] }))} />
          <ChoiceField label={t.feeling} value={form.values.feeling} onChange={(v) => set("feeling", v)} options={FEELINGS.map((x) => ({ value: x.id, label: x[lang] }))} />
          <TextField {...own} onChange={(v) => set("own", v)} label={t.own} hint={t.ownHint} />
          <TextField {...place} onChange={(v) => set("place", v)} label={t.place} hint={t.placeHint} />
        </>
      }
      result={
        r ? (
          <div>
            <div className="flex items-baseline justify-between gap-4" aria-live="polite">
              <h2 className="text-lg font-semibold text-bone">{t.title}</h2>
              <p className="text-sm text-mist">{t.set(r.page, r.pages)}</p>
            </div>
            <ul className="mt-3 border-t border-veil/15">{r.names.map((n) => row(n, "result"))}</ul>
            <button type="button" onClick={() => setPage(r.page)} className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-6 text-base font-bold text-white hover:bg-blaze-deep"><RefreshCw className="size-4" aria-hidden /> {t.more}</button>
            <p className="mt-4 text-sm leading-relaxed text-mist">{t.note}</p>
            <p role="status" className="sr-only">{copied ? (copied.ok ? t.copied : t.failed) : ""}</p>
          </div>
        ) : (
          <p role="status" className="text-base leading-relaxed text-mist">{t.fix}</p>
        )
      }
      below={
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-bone">{t.list}{kept.length > 0 && ` (${kept.length})`}</h2>
            {kept.length > 0 && <button type="button" onClick={() => copy("list", kept.map(line).join("\n"))} className={pill}>{copied?.id === "list" && copied.ok ? <Check className="size-4 text-crimson-2" aria-hidden /> : <Copy className="size-4" aria-hidden />} {copied?.id === "list" ? (copied.ok ? t.copied : t.failed) : t.copyAll}</button>}
          </div>
          {kept.length > 0 ? <ul className="mt-3 border-t border-veil/15">{kept.map((n) => row(n, "kept"))}</ul> : <p className="mt-2 text-base text-mist">{t.empty}</p>}
        </div>
      }
    />
  );
}
