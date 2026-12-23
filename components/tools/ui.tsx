"use client";

import { useId, useState, type ReactNode } from "react";
import { Check, Copy, RotateCcw, Share2 } from "lucide-react";
import type { Errors, ToolLang } from "@/lib/tools/core";

type Values = Record<string, string>;

/** Form state for a calculator. Errors show after a field is left; results need a form without errors. */
export function useToolForm<T extends Values>(sample: T, check: (v: T) => Errors<T>) {
  const [values, setValues] = useState(sample);
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});
  const errors = check(values);
  const set = (key: keyof T, value: string) => setValues((v) => ({ ...v, [key]: value }));
  const touch = (key: keyof T) => setTouched((t) => ({ ...t, [key]: true }));
  return {
    values,
    errors,
    set,
    valid: Object.keys(errors).length === 0,
    changed: Object.keys(sample).some((k) => values[k] !== sample[k]),
    /** Props for NumberField and DateField. */
    bind: (key: keyof T) => ({ value: values[key], error: touched[key] ? errors[key] : undefined, onChange: (value: string) => set(key, value), onBlur: () => touch(key) }),
    clear: () => {
      setTouched({});
      setValues((v) => Object.fromEntries(Object.entries(v).map(([k, value]) => [k, /^[\d.,-]*$/.test(sample[k]) ? "" : value])) as T);
    },
    reset: () => {
      setTouched({});
      setValues(sample);
    },
  };
}

export const box = (error?: string) =>
  `min-h-12 w-full rounded-lg border bg-ink px-3.5 text-base text-bone tabular-nums placeholder:text-smoke focus:outline-none focus:ring-2 focus:ring-crimson-2/40 light:[color-scheme:light] ${error ? "border-crimson-2" : "border-veil/25 focus:border-crimson-2"}`;

type FieldProps = { label: string; hint?: string; value: string; error?: string; onChange: (value: string) => void; onBlur: () => void };

export function FieldShell({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-base font-semibold text-bone">{label}</label>
      {hint && <p id={`${id}-hint`} className="mt-0.5 text-sm leading-snug text-mist">{hint}</p>}
      <div className="mt-2">{children}</div>
      {error && <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm font-medium text-crimson-2">{error}</p>}
    </div>
  );
}
export const describe = (id: string, hint?: string, error?: string) => [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;

/** A number typed as text, so commas and ₹ are allowed. `prefix` and `suffix` sit inside the box. */
export function NumberField({ label, hint, value, error, onChange, onBlur, prefix, suffix, placeholder }: FieldProps & { prefix?: string; suffix?: string; placeholder?: string }) {
  const id = useId();
  return (
    <FieldShell {...{ id, label, hint, error }}>
      <span className="relative block">
        {prefix && <span aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-base text-mist">{prefix}</span>}
        <input id={id} type="text" inputMode="decimal" autoComplete="off" value={value} placeholder={placeholder} aria-invalid={!!error} aria-describedby={describe(id, hint, error)} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} className={`${box(error)} ${prefix ? "pl-8" : ""} ${suffix ? "pr-24" : ""}`} />
        {suffix && <span aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-sm text-mist">{suffix}</span>}
      </span>
    </FieldShell>
  );
}

export function DateField({ label, hint, value, error, onChange, onBlur, todayLabel }: FieldProps & { todayLabel?: string }) {
  const id = useId();
  const today = () => {
    const now = new Date();
    onChange(new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10));
  };
  return (
    <FieldShell {...{ id, label, hint, error }}>
      <span className="flex gap-2">
        <input id={id} type="date" value={value} aria-invalid={!!error} aria-describedby={describe(id, hint, error)} onChange={(e) => onChange(e.target.value)} onBlur={onBlur} className={box(error)} />
        {todayLabel && <button type="button" onClick={today} className="min-h-12 shrink-0 rounded-lg border border-veil/25 px-4 text-sm font-semibold text-bone hover:border-bone">{todayLabel}</button>}
      </span>
    </FieldShell>
  );
}

/** A small set of answers, shown as buttons that behave like radio buttons. */
export function ChoiceField<V extends string>({ label, hint, value, options, onChange }: { label: string; hint?: string; value: V; options: { value: V; label: string }[]; onChange: (value: V) => void }) {
  const name = useId();
  return (
    <fieldset>
      <legend className="text-base font-semibold text-bone">{label}</legend>
      {hint && <p className="mt-0.5 text-sm leading-snug text-mist">{hint}</p>}
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o.value} className="flex min-h-11 cursor-pointer items-center rounded-lg border border-veil/25 px-4 text-base text-bone transition-colors hover:border-bone has-[:checked]:border-crimson has-[:checked]:bg-crimson has-[:checked]:font-semibold has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-crimson-2">
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="sr-only" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function SelectField<V extends string>({ label, hint, value, options, onChange }: { label: string; hint?: string; value: V; options: { value: V; label: string }[]; onChange: (value: V) => void }) {
  const id = useId();
  return (
    <FieldShell {...{ id, label, hint }}>
      <select id={id} value={value} aria-describedby={describe(id, hint)} onChange={(e) => onChange(e.target.value as V)} className={box()}>
        {options.map((o) => <option key={o.value} value={o.value} className="bg-ink text-bone">{o.label}</option>)}
      </select>
    </FieldShell>
  );
}

/** The panel at the top of every tool: the form on the left, the answer on the right. */
export function Calculator({ label, form, result, below }: { label: string; form: ReactNode; result: ReactNode; below?: ReactNode }) {
  return (
    <section aria-label={label} className="overflow-hidden rounded-2xl border border-veil/15 bg-ink-2">
      <div className="grid xl:grid-cols-2">
        <form noValidate onSubmit={(e) => e.preventDefault()} className="space-y-6 p-5 sm:p-7">{form}</form>
        <div className="border-t border-veil/15 p-5 sm:p-7 xl:border-l xl:border-t-0">{result}</div>
      </div>
      {below && <div className="border-t border-veil/15 p-5 sm:p-7">{below}</div>}
    </section>
  );
}

const words = {
  en: { sample: "These are sample numbers. Change them to yours.", clear: "Clear the numbers", reset: "Show the sample again", fix: "Fill in the form to see the answer.", errors: "Correct the fields marked in red to see the answer.", copy: "Copy the result", copied: "Copied", failed: "Could not copy", share: "Send on WhatsApp" },
  mr: { sample: "हे नमुन्याचे आकडे आहेत. तुमचे आकडे लिहा.", clear: "आकडे पुसा", reset: "नमुना पुन्हा दाखवा", fix: "उत्तर पाहण्यासाठी सर्व रकाने भरा.", errors: "उत्तर पाहण्यासाठी लाल रंगातील चुका दुरुस्त करा.", copy: "उत्तर कॉपी करा", copied: "कॉपी झाले", failed: "कॉपी झाले नाही", share: "WhatsApp वर पाठवा" },
};

/** The line above a form that says whether the numbers are samples. */
export function FormTools({ form, lang = "en" }: { form: { changed: boolean; clear: () => void; reset: () => void }; lang?: ToolLang }) {
  const w = words[lang];
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-veil/15 pb-4 text-sm text-mist">
      <span>{form.changed ? "" : w.sample}</span>
      <button type="button" onClick={form.changed ? form.reset : form.clear} className="inline-flex min-h-9 items-center gap-2 font-semibold text-bone hover:text-crimson-2"><RotateCcw className="size-3.5" aria-hidden /> {form.changed ? w.reset : w.clear}</button>
    </div>
  );
}

/** Shows the answer, or says what is missing. `share` is the plain text that Copy and WhatsApp use. */
export function Answer({ valid, label, value, note, share, lang = "en", children }: { valid: boolean; label: string; value: string; note?: ReactNode; share: string; lang?: ToolLang; children?: ReactNode }) {
  const w = words[lang];
  const [state, setState] = useState<"copy" | "copied" | "failed">("copy");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(share);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("copy"), 1800);
  };
  if (!valid) return <p role="status" className="text-base leading-relaxed text-mist">{w.errors}</p>;
  const button = "inline-flex min-h-11 items-center gap-2 rounded-full border border-veil/25 px-4 text-sm font-semibold text-bone hover:border-bone";
  return (
    <div>
      <div aria-live="polite" aria-atomic="true">
        <p className="text-base font-semibold text-mist">{label}</p>
        <p className="mt-1 font-display text-[clamp(2.6rem,5vw,4rem)] leading-none tracking-wide text-bone">{value}</p>
        {note && <p className="mt-3 text-base leading-relaxed text-bone">{note}</p>}
      </div>
      {children}
      <div className="mt-6 flex flex-wrap gap-2">
        <button type="button" onClick={copy} className={button}>{state === "copied" ? <Check className="size-4 text-crimson-2" aria-hidden /> : <Copy className="size-4" aria-hidden />} <span aria-live="polite">{w[state]}</span></button>
        <a href={`https://wa.me/?text=${encodeURIComponent(share)}`} target="_blank" rel="noopener noreferrer" className={button}><Share2 className="size-4" aria-hidden /> {w.share}</a>
      </div>
    </div>
  );
}

/** Ruled rows under the main answer. A strong row is a total. */
export function Rows({ rows }: { rows: { label: ReactNode; value: ReactNode; strong?: boolean }[] }) {
  return (
    <dl className="mt-5 border-t border-veil/15">
      {rows.map((r, i) => (
        <div key={i} className={`flex items-baseline justify-between gap-5 border-b border-veil/15 py-2.5 text-base ${r.strong ? "font-semibold text-bone" : "text-mist"}`}>
          <dt>{r.label}</dt>
          <dd className="text-right tabular-nums text-bone">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}
