import { emi, numberError, onlyErrors, parseNumber, type Errors, type ToolLang } from "./core";

export const PMEGP_CHECKED = "23 December 2026";
/** The bank keeps the subsidy in a deposit for this many months before it reduces the loan. */
export const LOCK_IN_MONTHS = 36;

export type PmegpSector = "manufacturing" | "service";
/** Project cost that earns a subsidy. */
export const PMEGP_LIMITS: Record<"new" | "second", Record<PmegpSector, number>> = {
  new: { manufacturing: 5_000_000, service: 2_000_000 },
  second: { manufacturing: 10_000_000, service: 2_500_000 },
};

export type PmegpValues = {
  unit: "new" | "second";
  sector: PmegpSector;
  area: "urban" | "rural";
  category: "general" | "special";
  region: "plain" | "hill";
  cost: string;
  rate: string;
  years: string;
};

const names = {
  en: { cost: "the project cost", rate: "the interest rate", years: "the loan period in years" },
  mr: { cost: "प्रकल्पाचा खर्च", rate: "व्याजदर", years: "कर्जाची मुदत वर्षांत" },
};

export function checkPmegp(v: PmegpValues, lang: ToolLang = "en"): Errors<PmegpValues> {
  const w = names[lang];
  return onlyErrors({
    cost: numberError(v.cost, w.cost, { min: 10_000, max: v.unit === "second" ? PMEGP_LIMITS.second[v.sector] : 100_000_000, money: true }, lang),
    rate: numberError(v.rate, w.rate, { min: 1, max: 30 }, lang),
    years: numberError(v.years, w.years, { min: 3, max: 10, integer: true }, lang),
  });
}

export function calculatePmegp(v: PmegpValues) {
  const second = v.unit === "second";
  const cost = parseNumber(v.cost);
  const rate = parseNumber(v.rate);
  const months = parseNumber(v.years) * 12;
  const limit = PMEGP_LIMITS[v.unit][v.sector];
  const ownRate = !second && v.category === "special" ? 5 : 10;
  const subsidyRate = second ? (v.region === "hill" ? 20 : 15) : { general: { urban: 15, rural: 25 }, special: { urban: 25, rural: 35 } }[v.category][v.area];
  const eligibleCost = Math.min(cost, limit);
  const own = (cost * ownRate) / 100;
  const bank = cost - own;
  const subsidy = (eligibleCost * subsidyRate) / 100;
  const monthly = emi(bank, rate, months);

  let balance = bank;
  for (let i = 0; i < LOCK_IN_MONTHS; i++) balance -= monthly - (balance * rate) / 1200;
  const balanceAtLockIn = Math.max(0, Math.round(balance * 100) / 100);
  return {
    cost, limit, eligibleCost, ownRate, subsidyRate, own, bank, subsidy, emi: monthly, months,
    overLimit: cost > limit,
    balanceAtLockIn,
    balanceAfterSubsidy: Math.max(0, balanceAtLockIn - subsidy),
    /** Marks out of 100 that a new application needs. */
    score: second ? undefined : cost > 1_000_000 ? 60 : 50,
    needsClass8: !second && cost > (v.sector === "manufacturing" ? 1_000_000 : 500_000),
  };
}
