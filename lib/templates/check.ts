import { dateError, numberError, type ToolLang } from "@/lib/tools/core";
import type { Field, Template, Values } from "./model";

const DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
/** The last character of a GSTIN is worked out from the first fourteen. */
export function validGstin(raw: string) {
  const text = raw.trim().toUpperCase();
  if (!/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(text)) return false;
  const sum = [...text.slice(0, 14)].reduce((total, c, i) => {
    const product = DIGITS.indexOf(c) * (i % 2 ? 2 : 1);
    return total + Math.floor(product / 36) + (product % 36);
  }, 0);
  return DIGITS[(36 - (sum % 36)) % 36] === text[14];
}

/** An empty field is fine: it becomes a line to write on. */
export function fieldError(f: Field, raw: string, lang: ToolLang = "en"): string | undefined {
  const mr = lang === "mr";
  const text = raw.trim();
  if (!text) return undefined;
  const limit = f.maxLength ?? (f.kind === "long" ? 600 : 90);
  if (text.length > limit) return mr ? `${limit} किंवा त्यापेक्षा कमी अक्षरे लिहा. आता ${text.length} आहेत.` : `Use ${limit} characters or fewer. You have ${text.length}.`;
  switch (f.kind) {
    case "number":
      return numberError(text, f.label, { min: f.min ?? 0, max: f.max ?? 1_000_000_000, integer: f.integer, money: f.prefix === "₹" }, lang);
    case "date":
      return dateError(text, f.label, { min: "1950-01-01" }, lang);
    case "gstin":
      return validGstin(text) ? undefined : mr ? "हा GST नंबर बरोबर नाही. त्यात 15 अक्षरे असतात, जसे 27AAAPL1234C1ZV." : "This GST number is not correct. It has 15 characters, such as 27AAAPL1234C1ZV.";
    case "phone":
      return /^(\+91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}$/.test(text) ? undefined : mr ? "10 अंकी मोबाईल नंबर लिहा." : "Enter a 10-digit mobile number.";
    case "email":
      return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(text) ? undefined : mr ? "पूर्ण ईमेल लिहा, जसे name@example.com." : "Enter a full email address, such as name@example.com.";
  }
}

export function templateErrors(t: Template, values: Values, lang: ToolLang = "en"): Record<string, string> {
  const errors: Record<string, string | undefined> = {};
  for (const f of t.fields) errors[f.key] = fieldError(f, values.fields[f.key] ?? "", lang);
  for (const r of t.rows ?? []) values.rows[r.key].forEach((row, i) => r.columns.forEach((c) => (errors[`${r.key}.${i}.${c.key}`] = fieldError(c, row[c.key] ?? "", lang))));
  for (const [key, message] of Object.entries(t.check?.(values) ?? {})) errors[key] ??= message;
  return Object.fromEntries(Object.entries(errors).filter((e): e is [string, string] => !!e[1]));
}
