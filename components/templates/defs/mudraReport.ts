import { addMonths, dateError, emi, numberError, parseDate, parseNumber, percent, rupees } from "@/lib/tools/core";
import { LINE, type Block, type Cell, type Data, type Field, type Template } from "@/lib/templates/model";
import { rupeesInWords } from "@/lib/templates/words";

export const MUDRA_LIMIT = 2_000_000;
/** Limits since 24 October 2024. */
export const mudraCategory = (loan: number) => (loan <= 0 || loan > MUDRA_LIMIT ? "" : loan <= 50_000 ? "Shishu" : loan <= 500_000 ? "Kishor" : loan <= 1_000_000 ? "Tarun" : "Tarun Plus");

const zero = (n: number) => (Number.isFinite(n) ? n : 0);
const monthName = (day: number, i: number) => (Number.isNaN(day) ? `Month ${i + 1}` : new Intl.DateTimeFormat("en-IN", { month: "short", year: "numeric", timeZone: "UTC" }).format(addMonths(day, i) * 86_400_000));
const yearNames = (day: number) => {
  if (Number.isNaN(day)) return ["Year before last", "Last year", "This year (estimate)"];
  const d = new Date(day * 86_400_000);
  const start = d.getUTCMonth() >= 3 ? d.getUTCFullYear() : d.getUTCFullYear() - 1;
  const name = (y: number) => `${y}-${String(y + 1).slice(2)}`;
  return [name(start - 2), name(start - 1), `${name(start)} (estimate)`];
};

export function mudraNumbers(d: Data) {
  const uses = d.rows("uses").map((r) => ({ item: r.raw("item"), from: r.raw("from"), amount: r.n("amount") }));
  const total = uses.reduce((a, u) => a + zero(u.amount), 0);
  const own = zero(d.n("own"));
  const loan = Math.max(0, total - own);
  const months = zero(d.n("years")) * 12;
  const rate = zero(d.n("rate"));
  const instalment = emi(loan, rate, months);

  const schedule: { opening: number; interest: number; principal: number; closing: number }[] = [];
  let balance = loan;
  for (let i = 0; i < months; i++) {
    const interest = (balance * rate) / 1200;
    const principal = i === months - 1 ? balance : instalment - interest;
    schedule.push({ opening: balance, interest, principal, closing: Math.max(0, balance - principal) });
    balance -= principal;
  }
  const byYear = Array.from({ length: Math.ceil(months / 12) }, (_, y) => {
    const part = schedule.slice(y * 12, y * 12 + 12);
    return { opening: part[0].opening, interest: part.reduce((a, m) => a + m.interest, 0), principal: part.reduce((a, m) => a + m.principal, 0), closing: part.at(-1)!.closing };
  });

  const margin = zero(d.n("margin")) / 100;
  const costs = zero(d.n("costs"));
  const home = zero(d.n("home"));
  const oldEmi = zero(d.n("oldEmi"));
  let cash = zero(d.n("cash"));
  const cashRows = Array.from({ length: 12 }, (_, i) => {
    const sales = d.n(`m${i + 1}`);
    const goods = zero(sales) * (1 - margin);
    const pay = oldEmi + (i < months ? instalment : 0);
    cash += zero(sales) - goods - costs - pay - home;
    return { sales, goods, costs, pay, home, end: cash };
  });
  const nextSales = cashRows.reduce((a, m) => a + zero(m.sales), 0);
  const beforeInterest = nextSales * margin - costs * 12;
  const firstInterest = byYear[0]?.interest ?? 0;
  const normalProfit = beforeInterest / 12;
  const allEmi = instalment + oldEmi;
  return { uses, total, own, loan, months, rate, instalment, schedule, byYear, margin, costs, home, oldEmi, openingCash: zero(d.n("cash")), cashRows, nextSales, nextProfit: beforeInterest - firstInterest, normalProfit, allEmi, share: normalProfit > 0 ? (allEmi / normalProfit) * 100 : NaN, lowest: Math.min(...cashRows.map((m) => m.end)) };
}

const money = (key: string, label: string, sample: string, more: Partial<Field> = {}): Field => ({ key, label, kind: "number", prefix: "₹", max: 100_000_000, half: true, sample, ...more });
const monthSample = ["310000", "325000", "320000", "335000", "300000", "295000", "345000", "350000", "390000", "410000", "340000", "340000"];

export const mudraReport: Template = {
  slug: "mudra-loan-project-report",
  langs: ["en"],
  fields: [
    { key: "shop", label: "Business name", shop: true, group: "The business and the owner", sample: "Savita Kirana and General Stores" },
    { key: "owner", label: "Owner’s name", sample: "Savita More" },
    { key: "address", label: "Business address", kind: "long", maxLength: 200, sample: "Shop 3, Market Road, Narayangaon, Pune district" },
    { key: "phone", label: "Mobile number", kind: "phone", half: true, sample: "98765 43210" },
    { key: "udyam", label: "Udyam number", hint: "Leave empty if you have none.", half: true, maxLength: 24, sample: "" },
    { key: "form", label: "Type of ownership", kind: "select", half: true, sample: "One owner", options: ["One owner", "Partnership", "Private limited company", "Other"].map((x) => ({ value: x, label: x })) },
    { key: "premises", label: "The place is", kind: "select", half: true, sample: "Rented", options: ["Rented", "Owned"].map((x) => ({ value: x, label: x })) },
    { key: "since", label: "Running since", kind: "date", half: true, sample: "2019-06-10" },
    { key: "date", label: "Date of this report", hint: "The year names on the paper come from it.", kind: "date", half: true, sample: "2026-12-23" },
    { key: "activity", label: "What do you sell, and to whom?", kind: "long", maxLength: 400, sample: "Grocery, snacks and household goods for about 180 families near the market. Around 60 of them buy their full monthly list from this shop." },
    { key: "why", label: "Why do you need the loan now?", hint: "Say what will change after it.", kind: "long", maxLength: 400, sample: "Customers ask for milk products, ice cream and frozen peas, and go to another shop for them. A freezer, better racks and first stock will let us sell these here." },
    money("sales1", "Sales, year before last", "3120000", { group: "Sales and profit from your books" }),
    money("profit1", "Profit, year before last", "330000"),
    money("sales2", "Sales, last year", "3540000"),
    money("profit2", "Profit, last year", "384000"),
    money("sales3", "Sales, this year (estimate)", "3780000"),
    money("profit3", "Profit, this year (estimate)", "402000"),
    money("soldNow", "Sales this year up to today", "2740000", { half: false, hint: "From 1 April to the date of this report. The branch asks for this figure." }),
    money("stock", "Stock in the shop today", "280000", { group: "What you have today" }),
    money("debtors", "Money customers owe you", "45000"),
    money("creditors", "Money you owe suppliers", "90000"),
    money("cash", "Cash and bank balance", "60000"),
    money("own", "Your own money", "50000", { group: "The loan", half: false, hint: "The rest of the total cost becomes the loan." }),
    { key: "rate", label: "Interest rate", hint: "Ask the branch. This is a sample.", kind: "number", max: 40, suffix: "% a year", half: true, sample: "11" },
    { key: "years", label: "Repay in", hint: "Whole years.", kind: "number", min: 1, max: 10, integer: true, suffix: "years", half: true, sample: "3" },
    money("oldEmi", "EMI you already pay", "0", { hint: "All old loans together." }),
    { key: "tarun", label: "Earlier Tarun loan", hint: "Matters only above ₹10 lakh.", kind: "select", half: true, sample: "None", options: ["None", "Fully repaid", "Still running"].map((x) => ({ value: x, label: x })) },
    { key: "margin", label: "Average margin on sales", hint: "Buy at ₹83 and sell at ₹100: 17%.", kind: "number", max: 95, suffix: "%", half: true, group: "The next 12 months", sample: "17" },
    money("costs", "Shop costs a month", "20000", { hint: "Rent, staff, electricity, transport." }),
    money("home", "Money you take home a month", "22000", { hint: "Leave it empty and the plan looks better than it is." }),
    { key: "start", label: "First month of the loan", hint: "Pick any day in that month.", kind: "date", half: true, sample: "2027-02-01" },
    ...monthSample.map((sample, i) => money(`m${i + 1}`, `Sales, month ${i + 1}`, sample)),
  ],
  rows: [
    {
      key: "uses", label: "What will you buy?", hint: "Use the amounts in your quotations.", add: "Add a line", max: 10, blankLines: 5,
      columns: [
        { key: "item", label: "Item", maxLength: 100, sample: "" },
        { key: "from", label: "Supplier and quotation number", maxLength: 80, sample: "" },
        { key: "amount", label: "Amount", kind: "number", prefix: "₹", max: 100_000_000, sample: "" },
      ],
      sample: [
        { item: "Deep freezer, 300 litres", from: "Quotation 118, Junnar dealer", amount: "62000" },
        { item: "Steel racks, 6 pieces", from: "Quotation 42, Bhosari maker", amount: "48000" },
        { item: "Billing computer and printer", from: "Quotation 9, Narayangaon", amount: "40000" },
        { item: "First stock of dairy and frozen goods", from: "Price lists of 3 distributors", amount: "150000" },
      ],
    },
  ],
  check: (v) => {
    const total = v.rows.uses.reduce((a, r) => a + zero(parseNumber(r.amount ?? "")), 0);
    const own = zero(parseNumber(v.fields.own ?? ""));
    const loan = total - own;
    return {
      own: total > 0 && loan <= 0 ? "Your own money covers the full cost, so there is no loan to ask for." : loan > MUDRA_LIMIT ? `The loan becomes ${rupees(loan)}. Mudra loans stop at ₹20,00,000.` : undefined,
      tarun: loan > 1_000_000 && loan <= MUDRA_LIMIT && v.fields.tarun !== "Fully repaid" ? "A loan above ₹10 lakh is only for people who have repaid a Tarun loan." : undefined,
      since: v.fields.since && v.fields.date && !dateError(v.fields.since, "x") && v.fields.since > v.fields.date ? "This is after the date of the report." : undefined,
      soldNow: v.fields.soldNow && v.fields.sales3 && !numberError(v.fields.sales3, "x") && parseNumber(v.fields.soldNow) > parseNumber(v.fields.sales3) ? "This is more than your estimate for the full year." : undefined,
    };
  },
  build: (d) => {
    const n = mudraNumbers(d);
    const show = (x: number) => (d.blank || Number.isNaN(x) ? "" : rupees(x));
    const line = (key: string) => (Number.isNaN(d.n(key)) ? LINE : rupees(d.n(key)));
    const start = parseDate(d.raw("start"));
    const names = yearNames(parseDate(d.raw("date")));
    const category = mudraCategory(n.loan);
    const ready = !d.blank && n.loan > 0 && n.months > 0;
    const verdict = !ready
      ? `EMI: ${LINE}   Normal monthly profit: ${LINE}`
      : n.normalProfit <= 0
        ? `**Warning:** these figures leave no profit in a normal month, so the EMI of ${rupees(n.allEmi)} cannot be paid from the business.`
        : n.share > 50
          ? `**Warning:** all EMIs together are ${rupees(n.allEmi)} a month. That is ${percent(n.share, 0)} of the normal monthly profit of ${rupees(n.normalProfit)}, which is more than half. One slow month could make an instalment late. A smaller loan or a longer period would be safer.`
          : `All EMIs together are ${rupees(n.allEmi)} a month. That is ${percent(n.share, 0)} of the normal monthly profit of ${rupees(n.normalProfit)}.`;
    return [
      { t: "title", text: "Project Report for a Mudra Loan", sub: `**${d.v("shop", "______________________")}**` },
      { t: "p", text: `Pradhan Mantri Mudra Yojana  |  Date: ${d.date("date")}`, align: "center" },
      { t: "head", text: "1. The request in short" },
      { t: "pairs", rows: [["Total cost", ready ? rupees(n.total) : LINE], ["Own money", d.blank ? LINE : rupees(n.own)], ["Loan requested", ready ? `${rupees(n.loan)} (${rupeesInWords(n.loan)})` : LINE], ["Mudra category", ready && category ? category : LINE], ["Repayment", ready ? `${n.months} monthly instalments of ${rupees(n.instalment)} at ${percent(n.rate, 2)} a year (assumed rate)` : LINE]] },
      { t: "head", text: "2. The business and the owner" },
      { t: "pairs", rows: [["Owner", d.v("owner")], ["Address", d.v("address")], ["Mobile", d.v("phone")], ["Ownership", d.blank ? LINE : d.raw("form")], ["Running since", d.date("since")], ["Premises", d.blank ? "Rented / Owned" : d.raw("premises")], ["Udyam number", d.v("udyam")]] },
      { t: "p", text: d.v("activity", `What we sell, and to whom: ${LINE}${LINE}${LINE}`) },
      { t: "p", text: d.v("why", `Why we need the loan: ${LINE}${LINE}${LINE}`) },
      { t: "head", text: "3. What the money will buy" },
      { t: "table", head: ["No.", "Item", "Supplier and quotation", "Amount"], rows: [...n.uses.map((u, i) => [String(i + 1), u.item, u.from, show(u.amount)]), ["", "Total cost", "", show(n.total)], ["", "Less own money", "", show(n.own)], ["", "Loan requested", "", show(n.loan)]], strong: [n.uses.length, n.uses.length + 2], align: ["left", "left", "left", "right"], widths: [1.1, 4.4, 4, 2.4] },
      { t: "p", text: "Copies of the quotations are attached.", small: true },
      { t: "head", text: "4. Sales and profit" },
      { t: "table", head: ["Year", "Sales", "Profit"], rows: [[names[0], show(d.n("sales1")), show(d.n("profit1"))], [names[1], show(d.n("sales2")), show(d.n("profit2"))], [names[2], show(d.n("sales3")), show(d.n("profit3"))], ["First 12 months after the loan", show(n.nextSales), show(n.nextProfit)]], strong: [3], align: ["left", "right", "right"], widths: [4, 3, 3] },
      { t: "p", text: `Sales in the present financial year up to the date of this report: **${line("soldNow")}**. The last row is a forecast. Its profit is after interest on the new loan, and before depreciation, income tax and the owner’s own drawings.`, small: true },
      { t: "head", text: "5. What the business has today" },
      { t: "pairs", rows: [["Stock", line("stock")], ["Customers owe us", line("debtors")], ["We owe suppliers", line("creditors")], ["Cash and bank", line("cash")]] },
      { t: "break" },
      { t: "head", text: "6. Cash, month by month" },
      { t: "table", head: ["Month", "Sales", "Goods", "Shop costs", "EMI", "For home", "Cash left"], rows: n.cashRows.map((m, i) => [monthName(start, i), show(m.sales), show(m.goods), show(m.costs), show(m.pay), show(m.home), show(m.end)]), align: ["left", "right", "right", "right", "right", "right", "right"], widths: [2.2, 2.3, 2.3, 2, 1.8, 2, 2.2] },
      { t: "p", text: d.blank ? `Opening cash: ${LINE}` : `The table starts with ${rupees(n.openingCash)} of cash. Goods are ${percent(100 - n.margin * 100)} of sales. The loan money goes straight to the items in part 3, so it is not shown as income. ${n.lowest < 0 ? `**Warning:** cash falls below zero, to ${rupees(n.lowest)}, in the weakest month.` : `The lowest balance is ${rupees(n.lowest)}.`}`, small: true },
      { t: "head", text: "7. Can the business pay the EMI?" },
      { t: "p", text: verdict },
      { t: "p", text: "Normal monthly profit is one month’s average margin less the shop’s costs, before any EMI and before the owner’s drawings.", small: true },
      { t: "head", text: "8. Repayment, year by year" },
      { t: "table", head: ["Year", "Loan at start", "Interest", "Loan repaid", "Loan left"], rows: (ready ? n.byYear : Array(3).fill(null)).map((y, i) => [String(i + 1), show(y?.opening ?? NaN), show(y?.interest ?? NaN), show(y?.principal ?? NaN), show(y?.closing ?? NaN)]), align: ["left", "right", "right", "right", "right"], widths: [1, 2.4, 2, 2.4, 2.4] },
      { t: "head", text: "9. Papers attached" },
      { t: "list", items: ["Proof of identity and residence of the owner", "Proof of the business: registration, licence and address", "Bank statement for the last six months", "Balance sheets and tax returns for the last two years, for a loan of ₹2 lakh or more", "Projected balance sheet, for a loan of ₹2 lakh or more", "Statement of sales in this year up to today", "Quotations for every item in part 3", "Two photographs, and the partnership deed or company papers if they apply"] },
      { t: "p", text: "The figures above are true to the best of my knowledge. Forecasts are my own estimates." },
      { t: "sign", left: ["Place: ______________", `Date: ${d.date("date")}`], right: ["______________________", d.v("owner", "Name of the owner"), d.v("shop", "Name of the business")] },
    ] satisfies Block[];
  },
  excel: (d) => {
    const n = mudraNumbers(d);
    const val = (x: number) => (Number.isNaN(x) ? "" : x);
    const num = (key: string) => val(d.n(key));
    const start = parseDate(d.raw("start"));
    // Sheet "Loan": lines 4 to 15, totals below them.
    const lines = [...n.uses, ...Array(Math.max(0, 12 - n.uses.length)).fill(null)];
    const last = 3 + lines.length;
    const at = { total: last + 1, own: last + 2, loan: last + 3, rate: last + 4, years: last + 5, emi: last + 6 };
    const L = (row: number) => `Loan!$C$${row}`;
    const loan: Cell[][] = [
      [{ v: d.raw("shop") || "Mudra loan project report", bold: true, span: 3 }, null, null],
      [{ v: "Fill the yellow cells. The rest is worked out.", span: 3 }, null, null],
      ["Item", "Supplier and quotation", "Amount"].map((v) => ({ v, head: true })),
      ...lines.map((u): Cell[] => [{ v: u?.item ?? "", input: true }, { v: u?.from ?? "", input: true }, { v: u ? val(u.amount) : "", input: true, money: true }]),
      [{ v: "Total cost", bold: true }, null, { f: `SUM(C4:C${last})`, v: n.total, money: true, border: true }],
      [{ v: "Own money", bold: true }, null, { v: num("own"), input: true, money: true }],
      [{ v: "Loan needed", bold: true }, null, { f: `MAX(0,C${at.total}-C${at.own})`, v: n.loan, money: true, border: true, bold: true }],
      [{ v: "Interest rate a year", bold: true }, null, { v: Number.isNaN(d.n("rate")) ? "" : n.rate / 100, input: true, percent: true }],
      [{ v: "Years", bold: true }, null, { v: num("years"), input: true }],
      [{ v: "EMI", bold: true }, null, { f: `IF(C${at.years}*12=0,0,IF(C${at.rate}=0,C${at.loan}/(C${at.years}*12),C${at.loan}*(C${at.rate}/12)/(1-(1+C${at.rate}/12)^(-C${at.years}*12))))`, v: n.instalment, money: true, border: true, bold: true }],
      [{ v: "Mudra category", bold: true }, null, { f: `IF(C${at.loan}<=0,"",IF(C${at.loan}<=50000,"Shishu",IF(C${at.loan}<=500000,"Kishor",IF(C${at.loan}<=1000000,"Tarun",IF(C${at.loan}<=2000000,"Tarun Plus","Above the Mudra limit")))))`, v: mudraCategory(n.loan) || " ", border: true }],
    ];
    // Sheet "Cash": assumptions in rows 2 to 6, months in rows 9 to 20.
    const cash: Cell[][] = [
      [{ v: "Cash for the first 12 months", bold: true, span: 7 }, null, null, null, null, null, null],
      [{ v: "Margin on sales", bold: true, span: 2 }, null, { v: Number.isNaN(d.n("margin")) ? "" : n.margin, input: true, percent: true }],
      [{ v: "Shop costs a month", bold: true, span: 2 }, null, { v: num("costs"), input: true, money: true }],
      [{ v: "For home a month", bold: true, span: 2 }, null, { v: num("home"), input: true, money: true }],
      [{ v: "Old EMI a month", bold: true, span: 2 }, null, { v: num("oldEmi"), input: true, money: true }],
      [{ v: "Cash at the start", bold: true, span: 2 }, null, { v: num("cash"), input: true, money: true }],
      [],
      ["Month", "Sales", "Goods", "Shop costs", "EMI", "For home", "Cash left"].map((v) => ({ v, head: true })),
      ...n.cashRows.map((m, i): Cell[] => {
        const r = 9 + i;
        return [{ v: monthName(start, i), border: true }, { v: val(m.sales), input: true, money: true }, { f: `B${r}*(1-$C$2)`, v: m.goods, money: true, border: true }, { f: "$C$3+0", v: m.costs, money: true, border: true }, { f: `$C$5+IF(${i + 1}<=${L(at.years)}*12,${L(at.emi)},0)`, v: m.pay, money: true, border: true }, { f: "$C$4+0", v: m.home, money: true, border: true }, { f: `${i ? `G${r - 1}` : "$C$6"}+B${r}-C${r}-D${r}-E${r}-F${r}`, v: m.end, money: true, border: true }];
      }),
      [{ v: "Total", bold: true, border: true }, ...["B", "C", "D", "E", "F"].map((c, i): Cell => ({ f: `SUM(${c}9:${c}20)`, v: n.cashRows.reduce((a, m) => a + zero([m.sales, m.goods, m.costs, m.pay, m.home][i]), 0), money: true, bold: true, border: true })), null],
      [],
      [{ v: "Normal monthly profit", bold: true, span: 2 }, null, { f: "(B21-C21-D21)/12", v: n.normalProfit, money: true, border: true }],
      [{ v: "EMIs as a share of it", bold: true, span: 2 }, null, { f: `IF(C23<=0,0,(${L(at.emi)}+C5)/C23)`, v: Number.isNaN(n.share) ? 0 : n.share / 100, percent: true, border: true }],
      [{ v: "Check", bold: true, span: 2 }, null, { f: 'IF(C23<=0,"No profit left for an EMI",IF(C24>0.5,"More than half. Risky","Half or less"))', v: n.normalProfit <= 0 ? "No profit left for an EMI" : n.share > 50 ? "More than half. Risky" : "Half or less", border: true, span: 3 }, null, null],
    ];
    const count = Math.max(60, n.months);
    const repay: Cell[][] = [
      ["Month", "Loan at start", "Interest", "Loan repaid", "Loan left"].map((v) => ({ v, head: true })),
      ...Array.from({ length: count }, (_, i): Cell[] => {
        const r = i + 2;
        const m = n.schedule[i];
        return [{ v: i + 1, border: true }, { f: i ? `E${r - 1}+0` : `${L(at.loan)}+0`, v: m?.opening ?? 0, money: true, border: true }, { f: `B${r}*${L(at.rate)}/12`, v: m?.interest ?? 0, money: true, border: true }, { f: `IF(A${r}>=${L(at.years)}*12,B${r},${L(at.emi)}-C${r})`, v: m?.principal ?? 0, money: true, border: true }, { f: `ROUND(B${r}-D${r},2)`, v: m?.closing ?? 0, money: true, border: true }];
      }),
      [{ v: "Total", bold: true }, null, { f: `SUM(C2:C${count + 1})`, v: n.schedule.reduce((a, m) => a + m.interest, 0), money: true, bold: true, border: true }, { f: `SUM(D2:D${count + 1})`, v: n.loan, money: true, bold: true, border: true }, null],
    ];
    return [
      { name: "Loan", widths: [38, 30, 18], rows: loan, sticky: 3 },
      { name: "Cash", widths: [13, 17, 17, 17, 16, 16, 17], rows: cash, landscape: true },
      { name: "Repayment", widths: [10, 19, 17, 19, 19], rows: repay, sticky: 1 },
    ];
  },
};
