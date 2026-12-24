import { addMonths, dateError, numberError, onlyErrors, parseDate, parseNumber, type Errors, type ToolLang } from "./core";

/** RBI Bank Rate from each date. Check rbi.org.in after every policy meeting and add a row when it changes. */
export const BANK_RATES: [from: string, rate: number][] = [
  ["2019-10-04", 5.4], ["2020-03-27", 4.65], ["2020-05-22", 4.25], ["2022-05-04", 4.65], ["2022-06-08", 5.15],
  ["2022-08-05", 5.65], ["2022-09-30", 6.15], ["2022-12-07", 6.5], ["2023-02-08", 6.75], ["2025-02-07", 6.5],
  ["2025-04-09", 6.25], ["2025-06-06", 5.75], ["2025-12-05", 5.5], ["2026-10-07", 5.75], ["2026-12-04", 6.25],
];
export const RATES_CHECKED = "23 December 2026";

const steps = BANK_RATES.map(([from, rate]) => ({ from: parseDate(from), rate }));
export const bankRateOn = (day: number) => steps.findLast((s) => s.from <= day)!.rate;

export type MsmeValues = { amount: string; accepted: string; agreement: "yes" | "no"; days: string; until: string };

const names = {
  en: { amount: "the unpaid amount", accepted: "the date the goods were accepted", days: "the agreed number of days", until: "the date to calculate up to" },
  mr: { amount: "थकलेली रक्कम", accepted: "माल स्वीकारल्याची तारीख", days: "ठरलेले दिवस", until: "कोणत्या तारखेपर्यंत ते" },
};

export function checkMsme(v: MsmeValues, lang: ToolLang = "en"): Errors<MsmeValues> {
  const w = names[lang];
  const errors: Errors<MsmeValues> = onlyErrors({
    amount: numberError(v.amount, w.amount, { min: 1, max: 1_000_000_000, money: true }, lang),
    accepted: dateError(v.accepted, w.accepted, { min: "2020-01-01" }, lang),
    days: v.agreement === "yes" ? numberError(v.days, w.days, { min: 0, max: 365, integer: true }, lang) : undefined,
    until: dateError(v.until, w.until, { min: "2020-01-01" }, lang),
  });
  if (!errors.accepted && !errors.until && parseDate(v.until) < parseDate(v.accepted)) errors.until = lang === "mr" ? "ही तारीख माल स्वीकारण्याआधीची आहे." : "This date is before the goods were accepted.";
  return errors;
}

export type MsmeMonth = { from: number; to: number; days: number; rate: number; opening: number; interest: number; closing: number };

export function calculateMsme(v: MsmeValues) {
  const amount = parseNumber(v.amount);
  const accepted = parseDate(v.accepted);
  const until = parseDate(v.until);
  const agreed = parseNumber(v.days);
  const allowed = v.agreement === "yes" ? Math.min(agreed, 45) : 15;
  const due = accepted + allowed;
  const start = due + 1;
  const months: MsmeMonth[] = [];
  let balance = amount;

  // Each month runs to the day before the next monthly date. `until` counts as an unpaid day.
  for (let i = 0; addMonths(start, i) <= until; i++) {
    const from = addMonths(start, i);
    const next = addMonths(start, i + 1);
    const to = Math.min(next - 1, until);
    let interest = 0;
    for (let day = from; day <= to; day++) interest += (balance * 3 * bankRateOn(day)) / 100 / 12 / (next - from);
    months.push({ from, to, days: to - from + 1, rate: 3 * bankRateOn(to), opening: balance, interest, closing: balance + interest });
    balance += interest;
  }
  return { amount, due, allowed, capped: v.agreement === "yes" && agreed > 45, lateDays: Math.max(0, until - due), months, interest: balance - amount, total: balance, until, rateNow: 3 * bankRateOn(until) };
}
