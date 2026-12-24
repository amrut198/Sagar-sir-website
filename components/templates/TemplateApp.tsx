"use client";

import { useId, useMemo, useRef, useState } from "react";
import { Download, Plus, Printer, Trash2 } from "lucide-react";
import { describe, box, ChoiceField, FieldShell } from "@/components/tools/ui";
import { templateErrors } from "@/lib/templates/check";
import { dataOf, emptyRow, emptyValues, sampleValues, type Field, type Lang, type RowsField, type Template, type Values } from "@/lib/templates/model";
import { templateBySlug } from "./registry";
import { saveExcel, saveWord, printPaper } from "./download";
import Paper from "./Paper";
import { useShopName } from "./shopName";

function Input({ f, value, error, onChange, onBlur }: { f: Field; value: string; error?: string; onChange: (v: string) => void; onBlur: () => void }) {
  const id = useId();
  const common = { id, value, "aria-invalid": !!error, "aria-describedby": describe(id, f.hint, error), onBlur, className: `${box(error)} ${f.prefix ? "pl-8" : ""} ${f.suffix ? "pr-20" : ""}` };
  return (
    <FieldShell {...{ id, label: f.label, hint: f.hint, error }}>
      <span className="relative block">
        {f.prefix && <span aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-base text-mist">{f.prefix}</span>}
        {f.kind === "select" ? (
          <select {...common} onChange={(e) => onChange(e.target.value)}>{f.options!.map((o) => <option key={o.value} value={o.value} className="bg-ink text-bone">{o.label}</option>)}</select>
        ) : f.kind === "long" ? (
          <textarea {...common} rows={3} onChange={(e) => onChange(e.target.value)} className={`${common.className} py-2.5 leading-relaxed`} />
        ) : (
          <input {...common} type={f.kind === "date" ? "date" : f.kind === "email" ? "email" : f.kind === "phone" ? "tel" : "text"} inputMode={f.kind === "number" ? "decimal" : undefined} autoComplete="off" autoCapitalize={f.kind === "gstin" ? "characters" : undefined} onChange={(e) => onChange(f.kind === "gstin" ? e.target.value.toUpperCase() : e.target.value)} />
        )}
        {f.suffix && <span aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-sm text-mist">{f.suffix}</span>}
      </span>
    </FieldShell>
  );
}

const ui = {
  en: { fix: "Correct the fields marked in red first.", saved: "Your file is in the downloads folder.", failed: "The file could not be made. Please try once more, or use the PDF button.", remove: "Remove", line: "line", yours: "Your details stay in this browser.", sample: "This is a sample. Change it to yours.", again: "Show the sample again", clear: "Clear the sample", paper: "Paper", filled: "Filled", blank: "Blank", language: "Language of the paper", english: "English", marathi: "Marathi", print: "Print or save as PDF", slide: "Slide the paper sideways to see all of it.", finished: "The finished paper" },
  mr: { fix: "आधी लाल रंगातील चुका दुरुस्त करा.", saved: "तुमची फाइल डाउनलोड्समध्ये आहे.", failed: "फाइल बनली नाही. पुन्हा एकदा करून पहा किंवा PDF बटण वापरा.", remove: "काढा", line: "ओळ", yours: "तुमची माहिती याच ब्राउझरमध्ये राहते.", sample: "हा नमुना आहे. त्यात तुमची माहिती लिहा.", again: "नमुना पुन्हा दाखवा", clear: "नमुना पुसा", paper: "कागद", filled: "भरलेला", blank: "कोरा", language: "कागदाची भाषा", english: "इंग्रजी", marathi: "मराठी", print: "प्रिंट करा किंवा PDF सेव्ह करा", slide: "पूर्ण कागद पाहण्यासाठी बाजूला सरकवा.", finished: "तयार कागद" },
};

const button = "inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-bold transition disabled:opacity-50";

/** The form in the visitor's own language: labels, hints, units and errors. The paper itself is not touched. */
function translated(t: Template, words: Record<string, string>): Template {
  const w = (x?: string) => (x && words[x]) || x;
  const field = (f: Field): Field => ({ ...f, label: w(f.label)!, hint: w(f.hint), suffix: w(f.suffix), group: w(f.group), options: f.options?.map((o) => ({ ...o, label: w(o.label)! })) });
  return { ...t, fields: t.fields.map(field), rows: t.rows?.map((r) => ({ ...r, label: w(r.label)!, hint: w(r.hint), add: w(r.add)!, columns: r.columns.map(field) })), check: t.check && ((v) => Object.fromEntries(Object.entries(t.check!(v)).map(([k, m]) => [k, w(m)]))) };
}

/** The form on the left and the finished paper on the right. Everything runs in the browser. `words` is given on the Marathi page. */
export default function TemplateApp({ template, words }: { template: Template; words?: Record<string, string> }) {
  const t = useMemo(() => (words ? translated(template, words) : template), [template, words]);
  const w = ui[words ? "mr" : "en"];
  const info = templateBySlug(t.slug);
  const shop = useShopName();
  const [lang, setLang] = useState<Lang>(words && t.langs.includes("mr") ? "mr" : t.langs[0]);
  const [typed, setTyped] = useState<Values | null>(null);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [blank, setBlank] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const paper = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);

  // Until something is typed, the paper shows the sample, with the visitor's own shop name when we have it.
  const start = useMemo(() => {
    const sample = sampleValues(t, lang);
    if (shop) t.fields.filter((f) => f.shop).forEach((f) => (sample.fields[f.key] = shop));
    return sample;
  }, [t, lang, shop]);
  const values = typed ?? start;
  const errors = templateErrors(t, values, words ? "mr" : "en");
  const shown = (key: string) => (touched[key] ? errors[key] : undefined);
  const data = dataOf(t, values, lang, blank);
  const blocks = t.build(data, lang);

  const change = (edit: (v: Values) => void) => {
    const next: Values = { fields: { ...values.fields }, rows: Object.fromEntries(Object.entries(values.rows).map(([k, list]) => [k, list.map((r) => ({ ...r }))])) };
    edit(next);
    setTyped(next);
    setMessage("");
  };
  const touch = (key: string) => setTouched((x) => ({ ...x, [key]: true }));

  const save = async (kind: "word" | "excel" | "pdf") => {
    if (!blank && Object.keys(errors).length) {
      setTouched(Object.fromEntries(Object.keys(errors).map((k) => [k, true])));
      setMessage(w.fix);
      window.setTimeout(() => form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus(), 60);
      return;
    }
    const name = `${t.slug}${blank ? "-blank" : ""}${lang === "mr" ? "-marathi" : ""}`;
    setBusy(true);
    setMessage("");
    try {
      if (kind === "word") await saveWord(blocks, info.name, name, t.landscape);
      else if (kind === "excel") await saveExcel(t.excel!(data, lang), name);
      else printPaper(paper.current!.querySelector<HTMLElement>(".paper")!, name, t.landscape);
      if (kind !== "pdf") setMessage(w.saved);
    } catch {
      setMessage(w.failed);
    }
    setBusy(false);
  };

  const rowsView = (r: RowsField) => (
    <fieldset key={r.key} className="border-t border-veil/15 pt-5">
      <legend className="float-left w-full text-lg font-semibold text-bone">{r.label}</legend>
      {r.hint && <p className="clear-both pt-0.5 text-sm leading-snug text-mist">{r.hint}</p>}
      <div className="clear-both">
        {values.rows[r.key].map((row, i) => (
          <div key={i} role="group" aria-label={`${r.label}, ${i + 1}`} className="mt-4 border-b border-veil/15 pb-5">
            <div className="mb-2 flex min-h-9 items-center justify-between text-sm font-semibold text-mist"><span>{i + 1}</span>{values.rows[r.key].length > 1 && <button type="button" onClick={() => { change((v) => v.rows[r.key].splice(i, 1)); setTouched({}); }} className="inline-flex min-h-9 items-center gap-1.5 text-bone hover:text-crimson-2"><Trash2 className="size-4" aria-hidden /> {w.remove}<span className="sr-only"> {w.line} {i + 1}</span></button>}</div>
            <div className="grid grid-cols-2 items-end gap-x-3 gap-y-4">
              {r.columns.map((c) => <div key={c.key} className={c.half ? "" : "col-span-2"}><Input f={c} value={row[c.key] ?? ""} error={shown(`${r.key}.${i}.${c.key}`)} onChange={(x) => change((v) => (v.rows[r.key][i][c.key] = x))} onBlur={() => touch(`${r.key}.${i}.${c.key}`)} /></div>)}
            </div>
          </div>
        ))}
      </div>
      {values.rows[r.key].length < r.max && <button type="button" onClick={() => change((v) => v.rows[r.key].push(emptyRow(r)))} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-veil/25 px-4 text-sm font-semibold text-bone hover:border-bone"><Plus className="size-4" aria-hidden /> {r.add}</button>}
    </fieldset>
  );

  return (
    <section aria-label={words?.[info.name] ?? info.name} className="overflow-hidden rounded-2xl border border-veil/15 bg-ink-2">
      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        <form ref={form} noValidate onSubmit={(e) => e.preventDefault()} className="space-y-5 p-5 sm:p-7 lg:max-h-[max(38rem,calc(100vh-7rem))] lg:overflow-y-auto" data-lenis-prevent>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-veil/15 pb-4 text-sm text-mist">
            <span>{typed ? w.yours : w.sample}</span>
            <button type="button" onClick={() => { setTouched({}); setMessage(""); setTyped(typed ? null : emptyValues(t)); }} className="min-h-9 font-semibold text-bone hover:text-crimson-2">{typed ? w.again : w.clear}</button>
          </div>
          <div className="grid grid-cols-2 items-end gap-x-3 gap-y-5">
            {t.fields.map((f) => (
              <div key={f.key} className={f.half ? "" : "col-span-2"} style={f.group ? { gridColumnStart: 1 } : undefined}>
                {f.group && <p className="mb-4 border-t border-veil/15 pt-5 text-lg font-semibold text-bone first:border-0">{f.group}</p>}
                <Input f={f} value={values.fields[f.key]} error={shown(f.key)} onChange={(x) => change((v) => (v.fields[f.key] = x))} onBlur={() => touch(f.key)} />
              </div>
            ))}
          </div>
          {(t.rows ?? []).map(rowsView)}
        </form>

        <div className="border-t border-veil/15 p-5 sm:p-7 lg:border-l lg:border-t-0">
          <div className="flex flex-wrap items-start gap-x-8 gap-y-4">
            <ChoiceField label={w.paper} value={blank ? "blank" : "filled"} onChange={(x) => setBlank(x === "blank")} options={[{ value: "filled", label: w.filled }, { value: "blank", label: w.blank }]} />
            {t.langs.length > 1 && <ChoiceField label={w.language} value={lang} onChange={setLang} options={[{ value: "en", label: w.english }, { value: "mr", label: w.marathi }]} />}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {info.formats.includes("Word") && <button type="button" disabled={busy} onClick={() => save("word")} className={`${button} bg-crimson text-white hover:bg-blaze-deep`}><Download className="size-4" aria-hidden /> Word</button>}
            {t.excel && <button type="button" disabled={busy} onClick={() => save("excel")} className={`${button} bg-crimson text-white hover:bg-blaze-deep`}><Download className="size-4" aria-hidden /> Excel</button>}
            <button type="button" disabled={busy} onClick={() => save("pdf")} className={`${button} border border-veil/25 text-bone hover:border-bone`}><Printer className="size-4" aria-hidden /> {w.print}</button>
          </div>
          <p role="status" className="mt-2 min-h-5 text-sm font-medium text-bone">{message}</p>
          <p className="text-sm text-mist sm:hidden">{w.slide}</p>
          <div ref={paper} data-lenis-prevent tabIndex={0} role="region" aria-label={w.finished} className="mt-3 max-h-[75vh] overflow-auto rounded-lg bg-white ring-1 ring-veil/15 lg:h-[max(27rem,calc(100vh-19rem))] lg:max-h-none">
            <div className={`[container-type:inline-size] ${t.landscape ? "min-w-[56rem]" : "min-w-[31rem]"}`}><Paper blocks={blocks} lang={lang} className="p-5 sm:p-8" /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
