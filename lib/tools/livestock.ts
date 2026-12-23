import { emi, numberError, onlyErrors, parseNumber, type Errors } from "./core";

/** Units and project costs of Maharashtra's livestock scheme (Mukhyamantri Gramin Pashudhan Udyojakta Yojana). */
export const SCHEME = {
  checked: "23 December 2026",
  dairy: { animals: 5, cost: 1_135_180 },
  goats: { females: 50, males: 5, cost: 1_138_554 },
};
const DAYS = 30;
/** The bad-time test: the price falls by 10% and there is 20% less to sell. */
export const BAD = { price: 0.9, quantity: 0.8 };

type Money = { setup: string; loan: string; rate: string; years: string; subsidy: "0" | "50" | "75" };
export type DairyValues = Money & { animals: string; inMilk: string; litres: string; price: string; feedMilk: string; feedDry: string; labour: string; other: string };
export type GoatValues = Money & { females: string; males: string; kids: string; survival: string; keep: string; weight: string; price: string; months: string; feedAdult: string; feedKid: string; other: string };

function checkMoney(v: Money): Errors<Money> {
  const hasLoan = parseNumber(v.loan) > 0;
  const errors: Errors<Money> = {
    setup: numberError(v.setup, "the setup cost", { min: 1, max: 100_000_000, money: true }),
    loan: numberError(v.loan, "the loan, or 0", { max: 100_000_000, money: true }),
    rate: hasLoan ? numberError(v.rate, "the interest rate", { max: 40 }) : undefined,
    years: hasLoan ? numberError(v.years, "the loan period", { min: 1, max: 20 }) : undefined,
  };
  if (!errors.setup && !errors.loan && parseNumber(v.loan) > parseNumber(v.setup)) errors.loan = "The loan is larger than the setup cost.";
  return errors;
}

export function checkDairy(v: DairyValues): Errors<DairyValues> {
  const errors: Errors<DairyValues> = {
    ...checkMoney(v),
    animals: numberError(v.animals, "the number of animals", { min: 1, max: 1000, integer: true }),
    inMilk: numberError(v.inMilk, "the animals in milk", { min: 1, max: 1000, integer: true }),
    litres: numberError(v.litres, "the litres", { min: 0.5, max: 50 }),
    price: numberError(v.price, "the milk price", { min: 1, max: 500, money: true }),
    feedMilk: numberError(v.feedMilk, "the feed cost", { max: 2000, money: true }),
    feedDry: numberError(v.feedDry, "the feed cost", { max: 2000, money: true }),
    labour: numberError(v.labour, "the labour cost, or 0", { max: 10_000_000, money: true }),
    other: numberError(v.other, "the other costs, or 0", { max: 10_000_000, money: true }),
  };
  if (!errors.animals && !errors.inMilk && parseNumber(v.inMilk) > parseNumber(v.animals)) errors.inMilk = "This is more than all your animals.";
  return onlyErrors(errors);
}

const survivorsOf = (v: GoatValues) => (parseNumber(v.females) * parseNumber(v.kids) * parseNumber(v.survival)) / 100;

export function checkGoats(v: GoatValues): Errors<GoatValues> {
  const errors: Errors<GoatValues> = {
    ...checkMoney(v),
    females: numberError(v.females, "the number of female goats", { min: 1, max: 5000, integer: true }),
    males: numberError(v.males, "the number of male goats, or 0", { max: 500, integer: true }),
    kids: numberError(v.kids, "the kids born per female", { min: 0.1, max: 4 }),
    survival: numberError(v.survival, "the share that survives", { min: 1, max: 100 }),
    keep: numberError(v.keep, "the kids you keep, or 0", { integer: true }),
    weight: numberError(v.weight, "the sale weight", { min: 1, max: 100 }),
    price: numberError(v.price, "the price per kg", { min: 1, max: 5000, money: true }),
    months: numberError(v.months, "the months until sale", { min: 1, max: 36 }),
    feedAdult: numberError(v.feedAdult, "the feed cost", { max: 10_000, money: true }),
    feedKid: numberError(v.feedKid, "the feed cost", { max: 10_000, money: true }),
    other: numberError(v.other, "the other costs, or 0", { max: 100_000_000, money: true }),
  };
  if (!errors.females && !errors.kids && !errors.survival && !errors.keep && parseNumber(v.keep) >= survivorsOf(v)) errors.keep = "No kids are left to sell. Enter a smaller number.";
  return onlyErrors(errors);
}

function money(v: Money, unit: { fits: boolean; cost: number }) {
  const setup = parseNumber(v.setup);
  const loan = parseNumber(v.loan);
  const subsidy = unit.fits ? (Number(v.subsidy) / 100) * Math.min(setup, unit.cost) : 0;
  return {
    setup,
    loan,
    emi: loan > 0 ? emi(loan, parseNumber(v.rate), parseNumber(v.years) * 12) : 0,
    ownFirst: setup - loan,
    subsidy,
    ownFinal: Math.max(0, setup - loan - subsidy),
    /** A subsidy was chosen, but the scheme does not cover this number of animals. */
    subsidyMissed: v.subsidy !== "0" && !unit.fits,
  };
}

const monthsToRecover = (own: number, monthly: number) => (own === 0 ? 0 : monthly > 0 ? own / monthly : null);

export function calculateDairy(v: DairyValues) {
  const animals = parseNumber(v.animals);
  const inMilk = parseNumber(v.inMilk);
  const m = money(v, { fits: animals === SCHEME.dairy.animals, cost: SCHEME.dairy.cost });
  const litres = inMilk * parseNumber(v.litres) * DAYS;
  const income = litres * parseNumber(v.price);
  const feed = (inMilk * parseNumber(v.feedMilk) + (animals - inMilk) * parseNumber(v.feedDry)) * DAYS;
  const costs = feed + parseNumber(v.labour) + parseNumber(v.other);
  const profit = income - costs;
  const left = profit - m.emi;
  return { ...m, litres, income, feed, costs, profit, left, costPerLitre: costs / litres, breakEven: (costs + m.emi) / litres, bad: income * BAD.price * BAD.quantity - costs - m.emi, recover: monthsToRecover(m.ownFinal, left) };
}

export function calculateGoats(v: GoatValues) {
  const females = parseNumber(v.females);
  const males = parseNumber(v.males);
  const m = money(v, { fits: females === SCHEME.goats.females && males === SCHEME.goats.males, cost: SCHEME.goats.cost });
  const survivors = survivorsOf(v);
  const sold = survivors - parseNumber(v.keep);
  const kilos = sold * parseNumber(v.weight);
  const income = kilos * parseNumber(v.price);
  const feed = (females + males) * parseNumber(v.feedAdult) * 12 + survivors * parseNumber(v.months) * parseNumber(v.feedKid);
  const costs = feed + parseNumber(v.other);
  const profit = income - costs;
  const yearlyEmi = m.emi * 12;
  const left = profit - yearlyEmi;
  return { ...m, yearlyEmi, survivors, sold, kilos, income, feed, costs, profit, left, perFemale: left / females, breakEven: (costs + yearlyEmi) / kilos, bad: income * BAD.price * BAD.quantity - costs - yearlyEmi, recover: monthsToRecover(m.ownFinal, left / 12) };
}

export const sampleDairy: DairyValues = { animals: "5", inMilk: "4", litres: "9", price: "42", feedMilk: "170", feedDry: "90", labour: "4000", other: "3500", setup: "600000", loan: "300000", rate: "11", years: "5", subsidy: "0" };
export const sampleGoats: GoatValues = { females: "50", males: "5", kids: "2", survival: "85", keep: "10", weight: "22", price: "300", months: "8", feedAdult: "250", feedKid: "120", other: "96000", setup: "1138554", loan: "400000", rate: "11", years: "5", subsidy: "0" };
