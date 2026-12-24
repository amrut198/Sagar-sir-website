import { addMonths, dateError, numberError, onlyErrors, parseDate, parseNumber, type Errors, type ToolLang } from "./core";

export const PT_CHECKED = "23 December 2026";
/** The same date for the Marathi page. */
export const PT_CHECKED_MR = "23 डिसेंबर 2026";

export type PtValues = {
  kind: "monthly" | "annual" | "ptec";
  tax: string;
  /** Salary month, "m01" to "m12". The letter keeps the form's Clear button from emptying a list. */
  month: string;
  /** Calendar year of the salary month, such as "y2026". */
  year: string;
  /** Financial year by its first year: "f2025" is 2025-26. */
  start: string;
  enrolled: "yes" | "no";
  dueMode: "rule" | "own";
  ownDue: string;
  paid: string;
  filed: string;
};

export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const MONTHS_MR = ["जानेवारी", "फेब्रुवारी", "मार्च", "एप्रिल", "मे", "जून", "जुलै", "ऑगस्ट", "सप्टेंबर", "ऑक्टोबर", "नोव्हेंबर", "डिसेंबर"];
export const PT_YEARS = [2027, 2026, 2025, 2024, 2023, 2022, 2021, 2020];
const nth = (value: string) => Number(value.slice(1));
/** The first day on which the due dates of the February 2026 notification apply. */
const NEW_RULE = parseDate("2026-02-28");
const day = (year: number, month: number, date: number) => Date.UTC(year, month, date) / 86_400_000;

export function ptDueDate(v: PtValues) {
  if (v.kind === "ptec") return day(nth(v.start) + 1, 2, 31);
  const [year, month] = v.kind === "annual" ? [nth(v.start) + 1, 2] : [nth(v.year), nth(v.month)];
  const fifteenth = day(year, month, 15);
  return fifteenth > NEW_RULE ? fifteenth : day(year, month + 1, 0);
}

export function checkPt(v: PtValues, lang: ToolLang = "en"): Errors<PtValues> {
  const say = (en: string, mr: string) => (lang === "mr" ? mr : en);
  const lateEnrolment = v.kind === "ptec" && v.enrolled === "no";
  return onlyErrors<PtValues>({
    tax: v.kind === "ptec" ? numberError(v.tax, say("the unpaid tax", "थकलेला कर"), { min: 1, max: 2500, money: true }, lang) : numberError(v.tax, say("the unpaid tax, or 0", "थकलेला कर किंवा 0"), { min: 0, max: 1_000_000_000, money: true }, lang),
    ownDue: v.dueMode === "own" && !lateEnrolment ? dateError(v.ownDue, say("the due date", "शेवटची तारीख"), { min: "2020-01-01" }, lang) : undefined,
    paid: dateError(v.paid, say("the payment date", "कर भरण्याची तारीख"), { min: "2020-01-01" }, lang),
    filed: v.kind === "ptec" ? undefined : dateError(v.filed, say("the return date", "रिटर्नची तारीख"), { min: "2020-01-01" }, lang),
  });
}

/** Rule 11C-1: the rate for each month, counting the first late month as 1. */
export const ptRate = (month: number) => (month === 1 ? 1.25 : month <= 3 ? 1.5 : 2);

export type PtMonth = { number: number; from: number; to: number; rate: number; interest: number };

export function calculatePt(v: PtValues) {
  const tax = parseNumber(v.tax);
  const paid = parseDate(v.paid);
  const lateEnrolment = v.kind === "ptec" && v.enrolled === "no";
  // Without enrolment, interest runs from 1 July of the financial year at one flat rate.
  const due = lateEnrolment ? day(nth(v.start), 5, 30) : v.dueMode === "own" ? parseDate(v.ownDue) : ptDueDate(v);

  const months: PtMonth[] = [];
  for (let i = 0; addMonths(due + 1, i) <= paid; i++) {
    const rate = lateEnrolment ? 1.25 : ptRate(i + 1);
    months.push({ number: i + 1, from: addMonths(due + 1, i), to: Math.min(addMonths(due + 1, i + 1) - 1, paid), rate, interest: (tax * rate) / 100 });
  }
  const rate = months.reduce((sum, m) => sum + m.rate, 0);
  const interest = months.reduce((sum, m) => sum + m.interest, 0);
  const returnDays = v.kind === "ptec" ? 0 : Math.max(0, parseDate(v.filed) - due);
  const fee = returnDays === 0 ? 0 : returnDays <= 30 ? 200 : 1000;
  return { tax, due, paid, lateEnrolment, months, rate, interest, returnDays, fee, extra: interest + fee, total: tax + interest + fee, lateDays: Math.max(0, paid - due) };
}
