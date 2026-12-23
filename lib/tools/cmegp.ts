import { emi, numberError, onlyErrors, parseNumber, rupees, type Errors } from "./core";

/** Limits and rates from the Maharashtra government resolution of 21 May 2025 and the portal FAQ. */
export const CMEGP_CHECKED = "23 December 2026";
export const CMEGP = {
  manufacturing: { ceiling: 10_000_000, counted: 5_000_000, classEightAbove: 1_000_000, workingCapital: 40 },
  service: { ceiling: 5_000_000, counted: 2_000_000, classEightAbove: 500_000, workingCapital: 60 },
  subsidy: { general: { urban: 15, rural: 25 }, special: { urban: 25, rural: 35 } },
  own: { general: 10, special: 5 },
  lockMonths: 36,
} as const;

export type CmegpValues = {
  unit: "manufacturing" | "service";
  area: "urban" | "rural";
  category: "general" | "special";
  cost: string;
  working: string;
  rate: string;
  years: string;
  age: "yes" | "no";
  classEight: "yes" | "no";
  isNew: "yes" | "no";
};

export function checkCmegp(v: CmegpValues): Errors<CmegpValues> {
  const { ceiling } = CMEGP[v.unit];
  const errors: Errors<CmegpValues> = onlyErrors({
    cost: numberError(v.cost, "the project cost", { min: 10_000, money: true }),
    working: numberError(v.working, "the working capital, or 0", { money: true }),
    rate: numberError(v.rate, "the interest rate", { max: 30 }),
    years: numberError(v.years, "the loan period", { min: 3, max: 10 }),
  });
  const cost = parseNumber(v.cost);
  if (!errors.cost && cost > ceiling) errors.cost = `CMEGP allows ${rupees(ceiling)} at most for a ${v.unit} unit.`;
  if (!errors.cost && !errors.working && parseNumber(v.working) >= cost) errors.working = "This must be less than the project cost. A project needs some machines or equipment too.";
  return errors;
}

export function calculateCmegp(v: CmegpValues) {
  const rule = CMEGP[v.unit];
  const cost = parseNumber(v.cost);
  const working = parseNumber(v.working);
  const rate = parseNumber(v.rate);
  const months = Math.round(parseNumber(v.years) * 12);
  const ownPercent = CMEGP.own[v.category];
  const subsidyPercent = CMEGP.subsidy[v.category][v.area];
  const own = (cost * ownPercent) / 100;
  const loan = cost - own;
  const counted = Math.min(cost, rule.counted);
  const subsidy = (counted * subsidyPercent) / 100;
  const repay = loan - subsidy;
  const fullEmi = emi(loan, rate, months);

  // The guidelines say that the bank charges no interest on the part of the loan that equals the deposited subsidy.
  let balance = loan;
  for (let i = 0; i < CMEGP.lockMonths; i++) balance = Math.max(0, balance + (Math.max(0, balance - subsidy) * rate) / 1200 - fullEmi);

  const problems: string[] = [];
  if (v.age === "no") problems.push("You must be 18 or older to apply.");
  if (v.isNew === "no") problems.push("CMEGP is only for a new unit. An existing business cannot use it to expand.");
  if (v.classEight === "no" && cost > rule.classEightAbove) problems.push(`For a ${v.unit} project above ${rupees(rule.classEightAbove)} you need to have passed class 8.`);
  const warnings: string[] = [];
  if (cost > rule.counted) warnings.push(`The subsidy counts only the first ${rupees(rule.counted)} of your cost. Ask the bank how it will finance the rest, because the official FAQ limits scheme benefits to that amount.`);
  if ((working / cost) * 100 > rule.workingCapital) warnings.push(`Working capital is ${Math.round((working / cost) * 100)}% of your cost. The limit for a ${v.unit} unit is ${rule.workingCapital}%.`);

  return { cost, own, ownPercent, loan, counted, subsidy, subsidyPercent, repay, fullEmi, lowEmi: emi(repay, rate, months), leftAfterThreeYears: Math.max(0, balance - subsidy), months, problems, warnings };
}
