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

const button = "inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-bold transition disabled:opacity-50";

/** The form on the left and the finished paper on the right. Everything runs in the browser. */
export default function TemplateApp({ template: t }: { template: Template }) {
  const info = templateBySlug(t.slug);
  const shop = useShopName();
  const [lang, setLang] = useState<Lang>(t.langs[0]);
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
  const errors = templateErrors(t, values);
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
      setMessage("Correct the fields marked in red first.");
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
      if (kind !== "pdf") setMessage("Your file is in the downloads folder.");
    } catch {
      setMessage("The file could not be made. Please try once more, or use the PDF button.");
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
            <div className="mb-2 flex min-h-9 items-center justify-between text-sm font-semibold text-mist"><span>{i + 1}</span>{values.rows[r.key].length > 1 && <button type="button" onClick={() => { change((v) => v.rows[r.key].splice(i, 1)); setTouched({}); }} className="inline-flex min-h-9 items-center gap-1.5 text-bone hover:text-crimson-2"><Trash2 className="size-4" aria-hidden /> Remove<span className="sr-only"> line {i + 1}</span></button>}</div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-4">
              {r.columns.map((c) => <div key={c.key} className={c.half ? "" : "col-span-2"}><Input f={c} value={row[c.key] ?? ""} error={shown(`${r.key}.${i}.${c.key}`)} onChange={(x) => change((v) => (v.rows[r.key][i][c.key] = x))} onBlur={() => touch(`${r.key}.${i}.${c.key}`)} /></div>)}
            </div>
          </div>
        ))}
      </div>
      {values.rows[r.key].length < r.max && <button type="button" onClick={() => change((v) => v.rows[r.key].push(emptyRow(r)))} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-veil/25 px-4 text-sm font-semibold text-bone hover:border-bone"><Plus className="size-4" aria-hidden /> {r.add}</button>}
    </fieldset>
  );

  return (
    <section aria-label={info.name} className="overflow-hidden rounded-2xl border border-veil/15 bg-ink-2">
      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        <form ref={form} noValidate onSubmit={(e) => e.preventDefault()} className="space-y-5 p-5 sm:p-7 lg:max-h-[max(38rem,calc(100vh-7rem))] lg:overflow-y-auto" data-lenis-prevent>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-veil/15 pb-4 text-sm text-mist">
            <span>{typed ? "Your details stay in this browser." : "This is a sample. Change it to yours."}</span>
            <button type="button" onClick={() => { setTouched({}); setMessage(""); setTyped(typed ? null : emptyValues(t)); }} className="min-h-9 font-semibold text-bone hover:text-crimson-2">{typed ? "Show the sample again" : "Clear the sample"}</button>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-5">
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
            <ChoiceField label="Paper" value={blank ? "blank" : "filled"} onChange={(x) => setBlank(x === "blank")} options={[{ value: "filled", label: "Filled" }, { value: "blank", label: "Blank" }]} />
            {t.langs.length > 1 && <ChoiceField label="Language of the paper" value={lang} onChange={setLang} options={[{ value: "en", label: "English" }, { value: "mr", label: "Marathi" }]} />}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {info.formats.includes("Word") && <button type="button" disabled={busy} onClick={() => save("word")} className={`${button} bg-crimson text-white hover:bg-blaze-deep`}><Download className="size-4" aria-hidden /> Word</button>}
            {t.excel && <button type="button" disabled={busy} onClick={() => save("excel")} className={`${button} bg-crimson text-white hover:bg-blaze-deep`}><Download className="size-4" aria-hidden /> Excel</button>}
            <button type="button" disabled={busy} onClick={() => save("pdf")} className={`${button} border border-veil/25 text-bone hover:border-bone`}><Printer className="size-4" aria-hidden /> Print or save as PDF</button>
          </div>
          <p role="status" className="mt-2 min-h-5 text-sm font-medium text-bone">{message}</p>
          <p className="text-sm text-mist sm:hidden">Slide the paper sideways to see all of it.</p>
          <div ref={paper} data-lenis-prevent tabIndex={0} role="region" aria-label="The finished paper" className="mt-3 max-h-[75vh] overflow-auto rounded-lg bg-white ring-1 ring-veil/15 lg:h-[max(27rem,calc(100vh-19rem))] lg:max-h-none">
            <div className={`[container-type:inline-size] ${t.landscape ? "min-w-[56rem]" : "min-w-[31rem]"}`}><Paper blocks={blocks} lang={lang} className="p-5 sm:p-8" /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
