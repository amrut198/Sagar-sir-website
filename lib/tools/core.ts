export type ToolLang = "en" | "mr";
export type Errors<T> = Partial<Record<keyof T, string>>;

/** Reads "₹1,20,000", " 12.5 " or Marathi digits. Returns NaN for anything else. */
export function parseNumber(raw: string) {
  const text = raw.replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x0966)).replace(/[₹,\s]/g, "");
  return /^-?(\d+\.?\d*|\.\d+)$/.test(text) ? Number(text) : NaN;
}

const plain = (n: number) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(n);
export const rupees = (n: number, decimals = 0) => {
  const rounded = Number(Math.abs(n).toFixed(decimals));
  const text = new Intl.NumberFormat("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(rounded);
  return `${n < 0 && rounded !== 0 ? "−" : ""}₹${text}`;
};
export const percent = (n: number, decimals = 1) => `${n < 0 ? "−" : ""}${plain(Number(Math.abs(n).toFixed(decimals)))}%`;
export const count = plain;

type NumberRule = { min?: number; max?: number; integer?: boolean; optional?: boolean; money?: boolean };

/** Returns an error message, or undefined when the text is a number inside the limits. */
export function numberError(raw: string, name: string, { min = 0, max, integer, optional, money }: NumberRule = {}, lang: ToolLang = "en") {
  const mr = lang === "mr";
  if (!raw.trim()) return optional ? undefined : mr ? `${name} लिहा.` : `Enter ${name}.`;
  const n = parseNumber(raw);
  const show = money ? rupees : plain;
  if (Number.isNaN(n)) return mr ? "फक्त आकडा लिहा, जसे 1500." : "Use numbers only, such as 1500.";
  if (integer && !Number.isInteger(n)) return mr ? "पूर्ण आकडा लिहा." : "Use a whole number.";
  if (n < min) return mr ? `${show(min)} किंवा त्यापेक्षा जास्त लिहा.` : `This must be ${show(min)} or more.`;
  if (max !== undefined && n > max) return mr ? `${show(max)} किंवा त्यापेक्षा कमी लिहा.` : `This must be ${show(max)} or less.`;
}

const DAY = 86_400_000;
/** Days since 1970 for an input value such as "2026-12-23", or NaN when the date does not exist. */
export function parseDate(raw: string) {
  const m = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return NaN;
  const time = Date.UTC(+m[1], +m[2] - 1, +m[3]);
  return new Date(time).toISOString().slice(0, 10) === raw ? time / DAY : NaN;
}
export const isoDate = (day: number) => new Date(day * DAY).toISOString().slice(0, 10);
export const showDate = (day: number, lang: ToolLang = "en") =>
  new Intl.DateTimeFormat(lang === "mr" ? "mr-IN-u-nu-latn" : "en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(day * DAY);

export const shortDate = (day: number) => new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "2-digit", timeZone: "UTC" }).format(day * DAY);

export function dateError(raw: string, name: string, { min = "2000-01-01", max = "2050-12-31" }: { min?: string; max?: string } = {}, lang: ToolLang = "en") {
  const mr = lang === "mr";
  if (!raw) return mr ? `${name} निवडा.` : `Choose ${name}.`;
  const day = parseDate(raw);
  if (Number.isNaN(day)) return mr ? "ही तारीख बरोबर नाही." : "This date does not exist.";
  if (day < parseDate(min)) return mr ? `${showDate(parseDate(min), lang)} किंवा त्यानंतरची तारीख निवडा.` : `Choose ${showDate(parseDate(min))} or later.`;
  if (day > parseDate(max)) return mr ? `${showDate(parseDate(max), lang)} किंवा त्याआधीची तारीख निवडा.` : `Choose ${showDate(parseDate(max))} or earlier.`;
}

export const addDays = (day: number, days: number) => day + days;

/** The same date some months later; 31 January plus one month is the last day of February. */
export function addMonths(day: number, months: number) {
  const d = new Date(day * DAY);
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + months + 1, 0)).getUTCDate();
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + months, Math.min(d.getUTCDate(), last)) / DAY;
}

/** Equal monthly instalment on a reducing balance. */
export function emi(loan: number, yearlyRate: number, months: number) {
  const r = yearlyRate / 1200;
  if (months <= 0) return 0;
  return r === 0 ? loan / months : (loan * r) / (1 - (1 + r) ** -months);
}

/** Drops keys without a message, so an empty object means the form is valid. */
export function onlyErrors<T>(errors: Errors<T>): Errors<T> {
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message)) as Errors<T>;
}
