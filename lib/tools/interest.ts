import { addMonths, dateError, numberError, onlyErrors, parseDate, parseNumber, rupees, type Errors, type ToolLang } from "./core";

export type InterestValues = {
  principal: string;
  /** Rupees on ₹100 for a month, or percent for a year. */
  unit: "per100" | "yearly";
  rate: string;
  from: string;
  to: string;
  type: "simple" | "compound";
  rest: "monthly" | "yearly";
  count: "months" | "actual";
  date1: string;
  paid1: string;
  date2: string;
  paid2: string;
  date3: string;
  paid3: string;
};

export type InterestStep = { from: number; to: number; months: number; opening: number; interest: number; paid: number; closing: number };

const PAYMENTS = [["date1", "paid1"], ["date2", "paid2"], ["date3", "paid3"]] as const;

/** Months between two dates: full calendar months plus days ÷ 30, or real days ÷ 365. */
export function monthsBetween(from: number, to: number, count: InterestValues["count"]) {
  if (count === "actual") return ((to - from) / 365) * 12;
  let full = 0;
  while (addMonths(from, full + 1) <= to) full++;
  return full + Math.min(1, (to - addMonths(from, full)) / 30);
}

/** Percent for one month. */
const monthlyRate = (v: InterestValues) => (v.unit === "per100" ? parseNumber(v.rate) : parseNumber(v.rate) / 12);

function run(v: InterestValues) {
  const from = parseDate(v.from);
  const to = parseDate(v.to);
  const rate = monthlyRate(v) / 100;
  const payments = PAYMENTS.filter(([d]) => v[d]).map(([d, p]) => ({ key: p, day: parseDate(v[d]), amount: parseNumber(v[p]) })).sort((a, b) => a.day - b.day);
  const stops = new Set([...payments.map((p) => p.day), to]);
  const rests = new Set<number>();
  if (v.type === "compound") {
    const gap = v.rest === "monthly" ? 1 : 12;
    for (let i = gap; addMonths(from, i) <= to; i += gap) rests.add(addMonths(from, i));
  }
  let principal = parseNumber(v.principal);
  let unpaid = 0;
  let interest = 0;
  let last = from;
  let elapsed = 0;
  const steps: InterestStep[] = [];
  let tooMuch: { key: (typeof PAYMENTS)[number][1]; owed: number } | undefined;

  for (const day of [...new Set([...stops, ...rests])].sort((a, b) => a - b)) {
    // Measured from the first day each time, so a part-payment does not change the day count.
    const until = monthsBetween(from, day, v.count);
    const opening = principal + unpaid;
    const added = principal * rate * (until - elapsed);
    interest += added;
    unpaid += added;
    let paid = 0;
    for (const p of payments.filter((x) => x.day === day)) {
      if (p.amount > principal + unpaid + 0.5) tooMuch ??= { key: p.key, owed: principal + unpaid };
      const toInterest = Math.min(p.amount, unpaid);
      unpaid -= toInterest;
      principal = Math.max(0, principal - (p.amount - toInterest));
      paid += p.amount;
    }
    if (rests.has(day)) {
      principal += unpaid;
      unpaid = 0;
    }
    if (day > last || paid) steps.push({ from: last, to: day, months: until - elapsed, opening, interest: added, paid, closing: principal + unpaid });
    last = day;
    elapsed = until;
  }
  return { from, to, months: elapsed, interest, paid: payments.reduce((sum, p) => sum + p.amount, 0), left: principal + unpaid, steps, tooMuch };
}

export function checkInterest(v: InterestValues, lang: ToolLang = "en"): Errors<InterestValues> {
  const mr = lang === "mr";
  const early = { min: "1990-01-01" };
  const errors: Errors<InterestValues> = {
    principal: numberError(v.principal, mr ? "मूळ रक्कम" : "the amount", { min: 1, max: 1_000_000_000, money: true }, lang),
    rate: numberError(v.rate, mr ? "व्याजदर" : "the interest rate", { min: 0.01, max: v.unit === "per100" ? 20 : 240 }, lang),
    from: dateError(v.from, mr ? "पैसे दिल्याची तारीख" : "the date the money was given", early, lang),
    to: dateError(v.to, mr ? "कोणत्या तारखेपर्यंत व्याज हवे ती तारीख" : "the date to calculate up to", early, lang),
  };
  if (!errors.from && !errors.to && parseDate(v.to) < parseDate(v.from)) errors.to = mr ? "ही तारीख पैसे दिल्याच्या तारखेआधीची आहे." : "This date is before the money was given.";
  for (const [date, paid] of PAYMENTS) {
    if (!v[date] && !v[paid].trim()) continue;
    errors[date] = dateError(v[date], mr ? "पैसे परत दिल्याची तारीख" : "the date of this payment", early, lang);
    errors[paid] = numberError(v[paid], mr ? "परत दिलेली रक्कम" : "the amount paid", { min: 1, max: 1_000_000_000, money: true }, lang);
    if (!errors[date] && !errors.from && !errors.to && (parseDate(v[date]) < parseDate(v.from) || parseDate(v[date]) > parseDate(v.to)))
      errors[date] = mr ? "ही तारीख वरच्या दोन तारखांच्या मधली हवी." : "This date must be between the two dates above.";
  }
  const found = onlyErrors(errors);
  if (Object.keys(found).length) return found;
  const { tooMuch } = run(v);
  if (!tooMuch) return found;
  const owed = rupees(tooMuch.owed);
  return { [tooMuch.key]: mr ? `त्या दिवशी एकूण ${owed} च देणे होते. त्यापेक्षा जास्त रक्कम लिहू नका.` : `Only ${owed} was owed on that day. Enter that amount or less.` };
}

export function calculateInterest(v: InterestValues) {
  const principal = parseNumber(v.principal);
  const month = monthlyRate(v);
  const r = run(v);
  return { ...r, principal, total: principal + r.interest, days: r.to - r.from, per100: month, yearly: month * 12 };
}
