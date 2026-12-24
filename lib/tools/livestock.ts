import { emi, numberError, onlyErrors, parseNumber, type Errors, type ToolLang } from "./core";

/** Units and project costs of Maharashtra's livestock scheme (Mukhyamantri Gramin Pashudhan Udyojakta Yojana). */
export const SCHEME = {
  checked: "23 December 2026",
  checkedMr: "23 डिसेंबर 2026",
  dairy: { animals: 5, cost: 1_135_180 },
  goats: { females: 50, males: 5, cost: 1_138_554 },
};
const DAYS = 30;
/** The bad-time test: the price falls by 10% and there is 20% less to sell. */
export const BAD = { price: 0.9, quantity: 0.8 };

type Money = { setup: string; loan: string; rate: string; years: string; subsidy: "0" | "50" | "75" };
export type DairyValues = Money & { animals: string; inMilk: string; litres: string; price: string; feedMilk: string; feedDry: string; labour: string; other: string };
export type GoatValues = Money & { females: string; males: string; kids: string; survival: string; keep: string; weight: string; price: string; months: string; feedAdult: string; feedKid: string; other: string };

function checkMoney(v: Money, lang: ToolLang): Errors<Money> {
  const say = (en: string, mr: string) => (lang === "mr" ? mr : en);
  const hasLoan = parseNumber(v.loan) > 0;
  const errors: Errors<Money> = {
    setup: numberError(v.setup, say("the setup cost", "सुरुवातीचा खर्च"), { min: 1, max: 100_000_000, money: true }, lang),
    loan: numberError(v.loan, say("the loan, or 0", "कर्जाची रक्कम किंवा 0"), { max: 100_000_000, money: true }, lang),
    rate: hasLoan ? numberError(v.rate, say("the interest rate", "व्याजदर"), { max: 40 }, lang) : undefined,
    years: hasLoan ? numberError(v.years, say("the loan period", "कर्जाची मुदत"), { min: 1, max: 20 }, lang) : undefined,
  };
  if (!errors.setup && !errors.loan && parseNumber(v.loan) > parseNumber(v.setup)) errors.loan = say("The loan is larger than the setup cost.", "कर्ज सुरुवातीच्या खर्चापेक्षा जास्त आहे.");
  return errors;
}

export function checkDairy(v: DairyValues, lang: ToolLang = "en"): Errors<DairyValues> {
  const say = (en: string, mr: string) => (lang === "mr" ? mr : en);
  const errors: Errors<DairyValues> = {
    ...checkMoney(v, lang),
    animals: numberError(v.animals, say("the number of animals", "जनावरांची संख्या"), { min: 1, max: 1000, integer: true }, lang),
    inMilk: numberError(v.inMilk, say("the animals in milk", "दूध देणारी जनावरे"), { min: 1, max: 1000, integer: true }, lang),
    litres: numberError(v.litres, say("the litres", "लिटर"), { min: 0.5, max: 50 }, lang),
    price: numberError(v.price, say("the milk price", "दुधाचा दर"), { min: 1, max: 500, money: true }, lang),
    feedMilk: numberError(v.feedMilk, say("the feed cost", "चाऱ्याचा खर्च"), { max: 2000, money: true }, lang),
    feedDry: numberError(v.feedDry, say("the feed cost", "चाऱ्याचा खर्च"), { max: 2000, money: true }, lang),
    labour: numberError(v.labour, say("the labour cost, or 0", "मजुरीचा खर्च किंवा 0"), { max: 10_000_000, money: true }, lang),
    other: numberError(v.other, say("the other costs, or 0", "इतर खर्च किंवा 0"), { max: 10_000_000, money: true }, lang),
  };
  if (!errors.animals && !errors.inMilk && parseNumber(v.inMilk) > parseNumber(v.animals)) errors.inMilk = say("This is more than all your animals.", "हे तुमच्या एकूण जनावरांपेक्षा जास्त आहे.");
  return onlyErrors(errors);
}

const survivorsOf = (v: GoatValues) => (parseNumber(v.females) * parseNumber(v.kids) * parseNumber(v.survival)) / 100;

export function checkGoats(v: GoatValues, lang: ToolLang = "en"): Errors<GoatValues> {
  const say = (en: string, mr: string) => (lang === "mr" ? mr : en);
  const errors: Errors<GoatValues> = {
    ...checkMoney(v, lang),
    females: numberError(v.females, say("the number of female goats", "शेळ्यांची संख्या"), { min: 1, max: 5000, integer: true }, lang),
    males: numberError(v.males, say("the number of male goats, or 0", "बोकडांची संख्या किंवा 0"), { max: 500, integer: true }, lang),
    kids: numberError(v.kids, say("the kids born per female", "एका शेळीला होणारी करडे"), { min: 0.1, max: 4 }, lang),
    survival: numberError(v.survival, say("the share that survives", "जगणाऱ्या करडांचे प्रमाण"), { min: 1, max: 100 }, lang),
    keep: numberError(v.keep, say("the kids you keep, or 0", "ठेवलेली करडे किंवा 0"), { integer: true }, lang),
    weight: numberError(v.weight, say("the sale weight", "विकतानाचे वजन"), { min: 1, max: 100 }, lang),
    price: numberError(v.price, say("the price per kg", "किलोमागे दर"), { min: 1, max: 5000, money: true }, lang),
    months: numberError(v.months, say("the months until sale", "विक्रीपर्यंतचे महिने"), { min: 1, max: 36 }, lang),
    feedAdult: numberError(v.feedAdult, say("the feed cost", "चाऱ्याचा खर्च"), { max: 10_000, money: true }, lang),
    feedKid: numberError(v.feedKid, say("the feed cost", "चाऱ्याचा खर्च"), { max: 10_000, money: true }, lang),
    other: numberError(v.other, say("the other costs, or 0", "इतर खर्च किंवा 0"), { max: 100_000_000, money: true }, lang),
  };
  if (!errors.females && !errors.kids && !errors.survival && !errors.keep && parseNumber(v.keep) >= survivorsOf(v)) errors.keep = say("No kids are left to sell. Enter a smaller number.", "विकायला एकही करडू उरत नाही. छोटा आकडा लिहा.");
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
