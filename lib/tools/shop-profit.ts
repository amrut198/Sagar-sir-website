import { numberError, onlyErrors, parseNumber, type Errors, type ToolLang } from "./core";

export const ROWS = [1, 2, 3, 4, 5, 6] as const;
export type Row = (typeof ROWS)[number];

export const COSTS = [
  { key: "rent", label: "Rent", mr: "भाडे" },
  { key: "salaries", label: "Staff salaries", mr: "कर्मचाऱ्यांचे पगार" },
  { key: "electricity", label: "Electricity", mr: "वीज" },
  { key: "emi", label: "Loan EMI", mr: "कर्जाचा EMI" },
  { key: "delivery", label: "Delivery and transport", mr: "डिलिव्हरी आणि वाहतूक" },
  { key: "wastage", label: "Expired and damaged goods", mr: "मुदत संपलेला आणि खराब माल" },
  { key: "other", label: "Other costs", mr: "इतर खर्च" },
] as const;
export type CostKey = (typeof COSTS)[number]["key"];

export type ShopValues = { basis: "selling" | "cost"; owner: string; days: string } & Record<CostKey, string> &
  Record<`on${Row}`, "yes" | "no"> &
  Record<`name${Row}` | `sales${Row}` | `margin${Row}`, string>;

export const shownRows = (v: ShopValues) => ROWS.filter((i) => v[`on${i}`] === "yes");

/** Margin as a share of the selling price. A markup of 25% on the cost is a margin of 20%. */
export const marginOnSelling = (rate: number, basis: ShopValues["basis"]) => (basis === "cost" ? (rate / (100 + rate)) * 100 : rate);

const cost = (raw: string) => (raw.trim() ? parseNumber(raw) : 0);

export function checkShop(v: ShopValues, lang: ToolLang = "en"): Errors<ShopValues> {
  const say = (en: string, mr: string) => (lang === "mr" ? mr : en);
  const errors: Errors<ShopValues> = {
    days: numberError(v.days, say("the number of days", "दिवस"), { min: 1, max: 31, integer: true }, lang),
    owner: numberError(v.owner, say("your own pay", "तुमचा पगार"), { optional: true, max: 10_000_000, money: true }, lang),
  };
  for (const c of COSTS) errors[c.key] = numberError(v[c.key], say(c.label, c.mr), { optional: true, max: 100_000_000, money: true }, lang);
  const rows = shownRows(v);
  for (const i of rows) {
    if (!v[`name${i}`].trim()) errors[`name${i}`] = say("Give this group a name.", "या गटाला नाव द्या.");
    errors[`sales${i}`] = numberError(v[`sales${i}`], say("the monthly sales", "महिन्याची विक्री"), { max: 1_000_000_000, money: true }, lang);
    errors[`margin${i}`] = numberError(v[`margin${i}`], say("the margin", "मार्जिन"), { max: v.basis === "cost" ? 900 : 90 }, lang);
  }
  if (rows.length && rows.every((i) => !errors[`sales${i}`] && parseNumber(v[`sales${i}`]) === 0)) errors[`sales${rows[0]}`] = say("At least one group needs sales above ₹0.", "किमान एका गटाची विक्री ₹0 पेक्षा जास्त हवी.");
  return onlyErrors(errors);
}

export type ShopGroup = { name: string; sales: number; margin: number; profit: number; salesShare: number; profitShare: number };

export function calculateShop(v: ShopValues) {
  const rows = shownRows(v).map((i) => {
    const sales = parseNumber(v[`sales${i}`]);
    const margin = marginOnSelling(parseNumber(v[`margin${i}`]), v.basis);
    return { name: v[`name${i}`].trim(), sales, margin, profit: (sales * margin) / 100 };
  });
  const sales = rows.reduce((sum, g) => sum + g.sales, 0);
  const gross = rows.reduce((sum, g) => sum + g.profit, 0);
  const costs = COSTS.reduce((sum, c) => sum + cost(v[c.key]), 0);
  const owner = cost(v.owner);
  const days = parseNumber(v.days);
  const average = (gross / sales) * 100;
  const net = gross - costs;
  const groups: ShopGroup[] = rows
    .map((g) => ({ ...g, salesShare: (g.sales / sales) * 100, profitShare: gross ? (g.profit / gross) * 100 : 0 }))
    .sort((a, b) => b.profit - a.profit);
  /** Sales that cover an amount; null when the shop earns no margin at all. */
  const needed = (amount: number) => (gross > 0 ? amount / (gross / sales) : null);
  const breakEven = needed(costs);
  const withPay = needed(costs + owner);

  return {
    sales,
    gross,
    costs,
    owner,
    net,
    average,
    netMargin: (net / sales) * 100,
    afterPay: net - owner,
    breakEven,
    breakEvenDay: breakEven === null ? null : breakEven / days,
    withPay,
    withPayDay: withPay === null ? null : withPay / days,
    salesDay: sales / days,
    groups,
    best: gross > 0 ? groups[0] : null,
    biggest: groups.reduce((a, b) => (b.sales > a.sales ? b : a)),
    netMoreMargin: net + sales * 0.01,
    netLessSales: gross * 0.9 - costs,
  };
}

export const shopSample: ShopValues = {
  basis: "selling",
  on1: "yes", name1: "Rice, atta, dal and oil", sales1: "180000", margin1: "6",
  on2: "yes", name2: "Biscuits and snacks", sales2: "70000", margin2: "12",
  on3: "yes", name3: "Milk and bread", sales3: "50000", margin3: "5",
  on4: "yes", name4: "Soap and personal care", sales4: "45000", margin4: "15",
  on5: "yes", name5: "Loose spices and dry fruit", sales5: "25000", margin5: "20",
  on6: "no", name6: "", sales6: "", margin6: "",
  rent: "8000", salaries: "7000", electricity: "2000", emi: "0", delivery: "1000", wastage: "2500", other: "1000",
  owner: "15000",
  days: "30",
};

export const shopSampleMr: ShopValues = { ...shopSample, name1: "तांदूळ, आटा, डाळ आणि तेल", name2: "बिस्किटे आणि स्नॅक्स", name3: "दूध आणि ब्रेड", name4: "साबण आणि पर्सनल केअर", name5: "सुटे मसाले आणि सुकामेवा" };
