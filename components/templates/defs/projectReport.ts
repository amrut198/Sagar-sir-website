import { count, emi, percent, rupees } from "@/lib/tools/core";
import type { Block, Cell, Data, Field, RowsField, Sheet } from "@/lib/templates/model";

/** What a scheme decides: who pays how much of the project cost. */
export type Finance = { own: number; ownPercent: number; loan: number; counted: number; countedLimit: number; subsidy: number; subsidyPercent: number };
export type SchemeInput = { sector: "manufacturing" | "service"; area: "urban" | "rural"; category: "general" | "special"; cost: number; working: number; rate: string; years: string };
export type Scheme = { name: string; full: string; finance: (x: SchemeInput) => Finance; warning: string; documents: string[] };

/** Working capital allowed, as a share of the project cost. The same in both schemes. */
export const WORKING_LIMIT = { manufacturing: 40, service: 60 } as const;
/** Written off every year, on the original cost. A simple estimate, not the income tax method. */
const WEAR = { machines: 15, building: 10 };
const HALF = 0.5;
const zero = (n: number) => (Number.isFinite(n) ? n : 0);

export function readReport(d: Data, scheme: Scheme) {
  const n = (key: string) => zero(d.n(key));
  const sector = d.raw("sector") === "service" ? "service" : "manufacturing";
  const machines = d.rows("machines").map((r) => ({ name: r.raw("name"), supplier: r.raw("supplier"), qty: zero(r.n("qty")), price: zero(r.n("price")), amount: zero(r.n("qty") * r.n("price")) }));
  const materials = d.rows("materials").map((r) => ({ name: r.raw("name"), amount: zero(r.n("amount")) }));
  const staff = d.rows("staff").map((r) => ({ name: r.raw("name"), people: zero(r.n("people")), pay: zero(r.n("pay")), amount: zero(r.n("people") * r.n("pay")) }));
  const sum = (list: { amount: number }[]) => list.reduce((a, x) => a + x.amount, 0);

  const machineCost = sum(machines);
  const working = n("working");
  const cost = machineCost + n("building") + n("other") + working;
  const area = d.raw("area") === "urban" ? "urban" : "rural";
  const category = d.raw("category") === "general" ? "general" : "special";
  const finance = scheme.finance({ sector, area, category, cost, working, rate: String(n("rate")), years: String(n("years")) });

  const rate = n("rate");
  const months = Math.round(n("years")) * 12;
  const monthlyEmi = emi(finance.loan, rate, months);
  const loanYears: { opening: number; interest: number; principal: number; closing: number; paid: number }[] = [];
  let balance = finance.loan;
  for (let y = 0; y < months / 12; y++) {
    const opening = balance;
    let interest = 0;
    for (let m = 0; m < 12; m++) {
      const part = (balance * rate) / 1200;
      interest += part;
      balance += part - monthlyEmi;
    }
    loanYears.push({ opening, interest, principal: opening - balance, closing: Math.max(0, balance), paid: monthlyEmi * 12 });
  }

  const salesFull = n("units") * n("price") * 12;
  const materialsFull = sum(materials) * 12;
  const fixedCash = (sum(staff) + n("rent") + n("power") + n("expenses")) * 12;
  const wear = ((machineCost + n("other")) * WEAR.machines + n("building") * WEAR.building) / 100;
  const loads = [n("load1"), n("load2"), n("load3"), n("load3"), n("load3")].map((x) => x / 100);
  const years = loads.map((load, i) => {
    const sales = salesFull * load;
    const material = materialsFull * load;
    const before = sales - material - fixedCash;
    const interest = loanYears[i]?.interest ?? 0;
    const principal = loanYears[i]?.principal ?? 0;
    const debt = interest + principal;
    const profit = before - interest - wear;
    const share = sales > 0 ? (sales - material) / sales : 0;
    const breakEven = share > 0 ? (fixedCash + interest + wear) / share : 0;
    return { load, sales, material, fixedCash, before, interest, wear, profit, principal, debt, left: before - debt, dscr: debt > 0 ? before / debt : 0, breakEven, breakEvenLoad: salesFull > 0 ? breakEven / salesFull : 0 };
  });
  const first = years[0];
  const half = { sales: first.sales * HALF, before: (first.sales - first.material) * HALF - fixedCash };
  return { sector, area, category, machines, materials, staff, machineCost, working, cost, finance, rate, months, monthlyEmi, loanYears, salesFull, materialsFull, fixedCash, years, half: { ...half, left: half.before - first.debt } } as const;
}
export type Report = ReturnType<typeof readReport>;

/** Checks that need more than one field. */
export function checkReport(d: Data, scheme: Scheme, ceiling?: Record<"manufacturing" | "service", number>): Record<string, string | undefined> {
  const r = readReport(d, scheme);
  if (r.cost === 0) return {};
  const share = (r.working / r.cost) * 100;
  const limit = WORKING_LIMIT[r.sector];
  const classEight = r.sector === "manufacturing" ? 1_000_000 : 500_000;
  const tooBig = ceiling && r.cost > ceiling[r.sector] ? `The project cost is now ${rupees(r.cost)}. ${scheme.name} allows ${rupees(ceiling[r.sector])} for this kind of unit.` : undefined;
  const capital = r.cost === r.working ? "Add at least one machine or other fixed cost. The scheme does not finance working capital alone." : undefined;
  return {
    working: capital ?? tooBig ?? (share > limit ? `This is ${Math.round(share)}% of the project cost. The limit for this kind of unit is ${limit}%.` : undefined),
    education: d.raw("education") === "Below class 8" && r.cost > classEight ? `A project above ${rupees(classEight)} needs a pass in class 8.` : undefined,
    age: Number(d.raw("age")) > 0 && Number(d.raw("age")) < 18 ? "The applicant must be 18 or older." : undefined,
  };
}

const money = (key: string, label: string, sample: string, more: Partial<Field> = {}): Field => ({ key, label, kind: "number", prefix: "₹", max: 100_000_000, half: true, sample, ...more });

/** The questions are the same for both schemes; only the sample business changes. */
export function reportFields(s: Record<string, string>): Field[] {
  return [
    { key: "name", label: "Your full name", group: "You", sample: s.name },
    { key: "age", label: "Age", kind: "number", min: 18, max: 90, integer: true, half: true, sample: s.age },
    { key: "phone", label: "Phone", kind: "phone", half: true, sample: s.phone },
    { key: "address", label: "Home address", kind: "long", maxLength: 200, sample: s.address },
    { key: "education", label: "Education", kind: "select", half: true, sample: s.education, options: ["Below class 8", "Class 8 or 9", "Class 10", "Class 12", "ITI or diploma", "Graduate or above"].map((x) => ({ value: x, label: x })) },
    { key: "category", label: "Category", hint: "Special: SC, ST, OBC, women, minority, ex-servicemen, disabled.", kind: "select", half: true, sample: s.category, options: [{ value: "general", label: "General" }, { value: "special", label: "Special" }] },
    { key: "experience", label: "Your training and experience in this work", hint: "Give places and years. The bank may call them.", kind: "long", sample: s.experience },

    { key: "shop", label: "Name of the unit", group: "The unit", shop: true, sample: s.shop },
    { key: "sector", label: "Kind of unit", kind: "select", half: true, sample: s.sector, options: [{ value: "manufacturing", label: "Makes a product" }, { value: "service", label: "Gives a service" }] },
    { key: "area", label: "Area", kind: "select", half: true, sample: s.area, options: [{ value: "rural", label: "Rural" }, { value: "urban", label: "Urban" }] },
    { key: "place", label: "Address of the unit, and who owns the place", kind: "long", maxLength: 240, sample: s.place },
    { key: "product", label: "What will the unit make or do?", kind: "long", sample: s.product },
    { key: "permits", label: "Registrations and licences", hint: "Which ones you have, and which you will apply for.", kind: "long", maxLength: 300, sample: s.permits },

    { key: "customers", label: "Who will buy, and how much?", hint: "Names of shops or areas are better than “everybody”.", kind: "long", group: "The market", sample: s.customers },
    { key: "basis", label: "How did you reach this sales figure?", hint: "Orders, letters, or customers that you counted yourself.", kind: "long", sample: s.basis },
    { key: "rivals", label: "Who else sells this nearby?", kind: "long", sample: s.rivals },

    { key: "unit", label: "What do you count?", hint: "Such as kg, pieces or vehicles.", half: true, maxLength: 20, group: "Sales at full capacity", sample: s.unit },
    { key: "units", label: "How many in a month?", hint: "If the unit worked fully every working day.", kind: "number", max: 10_000_000, half: true, sample: s.units },
    money("price", "Average price for one", s.price, { half: false, hint: "The price you keep, without GST.", max: 10_000_000 }),
    { key: "load1", label: "First year", hint: "Share of full capacity.", kind: "number", suffix: "%", min: 1, max: 100, half: true, sample: s.load1 },
    { key: "load2", label: "Second year", hint: "Share of full capacity.", kind: "number", suffix: "%", min: 1, max: 100, half: true, sample: s.load2 },
    { key: "load3", label: "Third year and later", kind: "number", suffix: "%", min: 1, max: 100, half: true, sample: s.load3 },

    money("rent", "Rent", s.rent, { group: "Monthly costs that stay the same" }),
    money("power", "Electricity and water", s.power),
    money("expenses", "Transport, phone, repairs and other", s.expenses),
    money("living", "Money your family needs from the unit", s.living, { hint: "This is not a cost in the profit table. It shows if you can live on it." }),
    { key: "support", label: "Other income of the family", hint: "Who pays the house costs in the first year?", kind: "long", maxLength: 240, sample: s.support },

    money("building", "Shed, repair or shop fitting", s.building, { group: "Project cost, without land", hint: "Leave out the price of land." }),
    money("other", "Furniture, wiring, licence fees", s.other),
    money("working", "Working capital", s.working, { half: false, hint: "Material, wages and bills until customers pay you. At most 40% of the cost if you make a product, 60% for a service." }),

    { key: "rate", label: "Interest rate a year", hint: "Ask your branch.", kind: "number", suffix: "%", min: 1, max: 30, half: true, group: "The loan", sample: s.rate },
    { key: "years", label: "Loan period", kind: "number", suffix: "years", min: 3, max: 10, integer: true, half: true, sample: s.years },
    { key: "risk", label: "What can go wrong, and what will you do?", kind: "long", sample: s.risk },
  ];
}

type Row = Record<string, string>;
export function reportRows(samples: { machines: Row[]; materials: Row[]; staff: Row[] }): RowsField[] {
  return [
    {
      key: "machines", label: "Machines and equipment", hint: "Copy the figures from the supplier’s quotation.", add: "Add a machine", max: 12, blankLines: 5, sample: samples.machines,
      columns: [
        { key: "name", label: "Machine", maxLength: 100, sample: "" },
        { key: "supplier", label: "Supplier and quotation number", maxLength: 100, sample: "" },
        { key: "qty", label: "Quantity", kind: "number", max: 1000, integer: true, half: true, sample: "" },
        { key: "price", label: "Price for one", kind: "number", prefix: "₹", max: 50_000_000, half: true, sample: "" },
      ],
    },
    {
      key: "materials", label: "Raw material and consumables", hint: "Cost for one month at full capacity.", add: "Add a material", max: 10, blankLines: 4, sample: samples.materials,
      columns: [{ key: "name", label: "Material", maxLength: 100, sample: "" }, { key: "amount", label: "Cost in a month", kind: "number", prefix: "₹", max: 50_000_000, sample: "" }],
    },
    {
      key: "staff", label: "People you will employ", hint: "Do not count yourself here.", add: "Add a role", max: 10, blankLines: 3, sample: samples.staff,
      columns: [{ key: "name", label: "Role", maxLength: 60, sample: "" }, { key: "people", label: "How many", kind: "number", max: 500, integer: true, half: true, sample: "" }, { key: "pay", label: "Pay for one a month", kind: "number", prefix: "₹", max: 1_000_000, half: true, sample: "" }],
    },
  ];
}

export function buildReport(d: Data, scheme: Scheme): Block[] {
  const r = readReport(d, scheme);
  const m = (n: number) => (d.blank ? "" : rupees(n));
  const f = r.finance;
  const yearly = (label: string, pick: (y: Report["years"][number]) => string) => [label, ...r.years.map((y) => (d.blank ? "" : pick(y)))];
  const five = ["", "Year 1", "Year 2", "Year 3", "Year 4", "Year 5"];
  const right = ["left", "right", "right", "right", "right", "right"] as const;
  const jobs = r.staff.reduce((a, s) => a + s.people, 0);
  const y1 = r.years[0];
  const worst = Math.min(...r.years.filter((y) => y.debt > 0).map((y) => y.dscr));
  const gap = zero(d.n("living")) * 12 - y1.left;

  return [
    { t: "title", text: d.v("shop", "______________________"), sub: `Project report for a loan under the ${scheme.full} (${scheme.name})` },
    { t: "pairs", rows: [["Applicant", d.v("name")], ["Unit", d.blank ? "" : r.sector === "manufacturing" ? "Manufacturing" : "Service"], ["Project cost, without land", m(r.cost)], ["Own share", d.blank ? "" : `${rupees(f.own)} (${f.ownPercent}%)`], ["Loan requested from the bank", m(f.loan)], ["People to be employed", d.blank ? "" : count(jobs)]] },

    { t: "head", text: "1. The applicant" },
    { t: "pairs", rows: [["Age", d.v("age")], ["Phone", d.v("phone")], ["Address", d.v("address")], ["Education", d.blank ? "" : d.raw("education")], ["Category", d.blank ? "" : d.raw("category") === "general" ? "General" : "Special, certificate attached where needed"], ["Training and experience", d.v("experience")]] },

    { t: "head", text: "2. The unit and what it will do" },
    { t: "pairs", rows: [["Place", d.v("place")], ["Area", d.blank ? "" : r.area === "rural" ? "Rural" : "Urban"], ["Work", d.v("product")], ["Registrations and licences", d.v("permits")]] },

    { t: "head", text: "3. The market" },
    { t: "p", text: `**Customers.** ${d.v("customers")}` },
    { t: "p", text: `**Basis of the sales figure.** ${d.v("basis")}` },
    { t: "p", text: `**Competitors.** ${d.v("rivals")}` },

    { t: "head", text: "4. Machines and equipment" },
    { t: "table", head: ["No.", "Machine", "Supplier and quotation", "Qty", "Price", "Amount"], rows: [...r.machines.map((x, i) => [String(i + 1), x.name, x.supplier, x.qty ? count(x.qty) : "", x.price ? m(x.price) : "", x.amount ? m(x.amount) : ""]), ["", "Total", "", "", "", m(r.machineCost)]], strong: [r.machines.length], align: ["left", "left", "left", "right", "right", "right"], widths: [0.7, 3, 3, 0.8, 1.7, 1.8] },

    { t: "head", text: "5. Project cost and who pays" },
    { t: "table", head: ["Project cost", "Amount"], rows: [["Machines and equipment", m(r.machineCost)], ["Shed, repair or shop fitting", m(zero(d.n("building")))], ["Furniture, wiring and licence fees", m(zero(d.n("other")))], [`Working capital${d.blank ? "" : ` (${percent(r.cost ? (r.working / r.cost) * 100 : 0, 0)} of the cost)`}`, m(r.working)], ["Total project cost", m(r.cost)]], strong: [4], align: ["left", "right"], widths: [3, 1.4] },
    { t: "table", head: ["Who pays", "Amount"], rows: [[`Own share${d.blank ? "" : `, ${f.ownPercent}%`}`, m(f.own)], ["Loan from the bank", m(f.loan)], ["Total", m(f.own + f.loan)]], strong: [2], align: ["left", "right"], widths: [3, 1.4] },
    { t: "p", text: d.blank ? "Subsidy that may be available under the scheme: ______________" : `If the application is approved, the scheme rate is ${f.subsidyPercent}% on ${rupees(f.counted)}, which is ${rupees(f.subsidy)}. The bank keeps this amount in a deposit for three years. It is not counted as income in this report, and the repayment table below does not depend on it.` },
    { t: "p", text: scheme.warning, small: true },

    { t: "head", text: "6. Monthly costs" },
    { t: "table", head: ["Raw material at full capacity", "In a month"], rows: [...r.materials.map((x) => [x.name, x.amount ? m(x.amount) : ""]), ["Total", m(r.materialsFull / 12)]], strong: [r.materials.length], align: ["left", "right"], widths: [3, 1.4] },
    { t: "table", head: ["People", "Number", "Pay a month", "Total"], rows: [...r.staff.map((x) => [x.name, x.people ? count(x.people) : "", x.pay ? m(x.pay) : "", x.amount ? m(x.amount) : ""]), ["Total", d.blank ? "" : count(jobs), "", m(r.staff.reduce((a, s) => a + s.amount, 0))]], strong: [r.staff.length], align: ["left", "right", "right", "right"], widths: [3, 1, 1.4, 1.4] },
    { t: "pairs", rows: [["Rent", m(zero(d.n("rent")))], ["Electricity and water", m(zero(d.n("power")))], ["Transport, phone, repairs and other", m(zero(d.n("expenses")))]] },

    { t: "head", text: "7. Sales and profit for five years" },
    { t: "p", text: d.blank ? "Sales at full capacity in a year: ______________" : `At full capacity the unit can sell ${count(zero(d.n("units")))} ${d.raw("unit") || "units"} a month at an average of ${rupees(zero(d.n("price")), Number.isInteger(zero(d.n("price"))) ? 0 : 2)}. That is ${rupees(r.salesFull)} in a year. The table begins lower and uses today’s prices for all five years.` },
    { t: "table", head: five, align: [...right], widths: [2.2, 1.5, 1.5, 1.5, 1.5, 1.5], strong: [4, 7], rows: [
      yearly("Capacity used", (y) => percent(y.load * 100, 0)),
      yearly("Sales", (y) => rupees(y.sales)),
      yearly("Raw material", (y) => rupees(y.material)),
      yearly("Pay, rent, power and other", (y) => rupees(y.fixedCash)),
      yearly("Profit before loan costs", (y) => rupees(y.before)),
      yearly("Interest", (y) => rupees(y.interest)),
      yearly("Depreciation", (y) => rupees(y.wear)),
      yearly("Profit before income tax", (y) => rupees(y.profit)),
    ] },
    { t: "p", text: `Depreciation is the yearly wear of the assets: ${WEAR.machines}% of the first cost of machines and fittings, and ${WEAR.building}% for the shed. It is a cost on paper, and no cash goes out. The income tax method is different, and the CA will use that one in the accounts.`, small: true },

    { t: "head", text: "8. Repayment of the loan" },
    { t: "p", text: d.blank ? "Interest rate: ________   Period: ________   EMI: ______________" : `Loan of ${rupees(f.loan)} at ${percent(r.rate, 2)} a year for ${count(r.months / 12)} years. The EMI is ${rupees(r.monthlyEmi)} a month, worked out on the full loan from the first month.` },
    { t: "table", head: ["Year", "Loan at the start", "Principal paid", "Interest paid", "Loan at the end"], align: ["left", "right", "right", "right", "right"], widths: [0.8, 1.6, 1.6, 1.6, 1.6], rows: d.blank ? Array.from({ length: 5 }, (_, i) => [String(i + 1), "", "", "", ""]) : r.loanYears.map((y, i) => [String(i + 1), rupees(y.opening), rupees(y.principal), rupees(y.interest), rupees(y.closing)]) },

    { t: "head", text: "9. Can the unit repay?" },
    { t: "table", head: five, align: [...right], widths: [2.2, 1.5, 1.5, 1.5, 1.5, 1.5], strong: [2], rows: [
      yearly("Cash before the loan", (y) => rupees(y.before)),
      yearly("EMIs in the year", (y) => rupees(y.debt)),
      yearly("DSCR", (y) => (y.debt > 0 ? count(Number(y.dscr.toFixed(2))) : "No loan")),
      yearly("Left after the EMIs", (y) => rupees(y.left)),
      yearly("Break-even sales", (y) => (y.breakEven ? rupees(y.breakEven) : "Not reached")),
      yearly("Break-even capacity", (y) => (y.breakEven ? percent(y.breakEvenLoad * 100, 0) : "Not reached")),
    ] },
    { t: "p", text: "**DSCR** is the cash that the unit earns in a year, divided by the EMIs of that year. At 1, all the money goes to the bank. The bank wants a figure clearly above 1." },
    { t: "p", text: "**Break-even sales** are the yearly fixed costs, interest and depreciation, divided by the share of each rupee that is left after raw material. Below this figure the unit makes a loss." },
    ...(d.blank ? [] : ([{ t: "p", text: `In this plan the lowest DSCR is ${Number.isFinite(worst) ? count(Number(worst.toFixed(2))) : "not available"}.${y1.left < 0 ? ` In the first year the unit is short by ${rupees(-y1.left)}, so the plan has to change before it goes to the bank.` : ""}` }] satisfies Block[])),

    { t: "head", text: "10. The family’s income" },
    { t: "p", text: d.blank ? `The family needs ______________ a month. ${d.v("support")}` : `The family needs ${rupees(zero(d.n("living")))} a month from the unit. ${gap > 0 ? `In the first year the unit leaves about ${rupees(Math.max(0, y1.left) / 12)} a month after the EMI, which is not enough.` : `In the first year the unit leaves about ${rupees(y1.left / 12)} a month after the EMI.`} ${d.v("support")}` },

    { t: "head", text: "11. If sales are only half" },
    { t: "p", text: d.blank ? "Shortage in a month if the sales of the first year are half: ______________" : `If the sales of the first year are half of the plan, the unit sells ${rupees(r.half.sales)} and buys half the material. Pay, rent and other fixed costs stay. After the EMIs ${r.half.left < 0 ? `it is short by ${rupees(-r.half.left)} in the year, or ${rupees(-r.half.left / 12)} a month` : `it still has ${rupees(r.half.left)} left in the year`}.` },
    { t: "p", text: `**Risks and the plan.** ${d.v("risk")}` },

    { t: "head", text: "12. Papers attached" },
    { t: "list", items: scheme.documents },
    { t: "p", text: "The figures are my own estimates. I can explain how I reached each one." },
    { t: "sign", left: ["Place: ______________", "Date: ______________"], right: ["", d.v("name"), "Signature of the applicant"] },
  ];
}

const MACHINE_ROWS = 12;
const LIST_ROWS = 10;

/** Four linked sheets. Yellow cells are typed in; everything else is worked out. */
export function reportSheets(d: Data, scheme: Scheme): Sheet[] {
  const r = readReport(d, scheme);
  const f = r.finance;
  const val = (key: string) => (d.blank ? "" : zero(d.n(key)));
  const inp = (v: string | number, more: object = {}): Cell => ({ v: v || "", input: true, ...more });
  const rs = (fx: string, v: number, more: object = {}): Cell => ({ f: fx, v: d.blank ? 0 : v, money: true, border: true, ...more });
  const head = (...list: string[]): Cell[] => list.map((v) => ({ v, head: true }));
  const pad = <T,>(list: T[], n: number) => Array.from({ length: n }, (_, i) => list[i] as T | undefined);

  // Cost: machines in rows 5 to 16, totals in 17 to 21, finance in 24 to 31.
  const cost: Cell[][] = [
    [{ v: `${d.raw("shop") || "Project"}: cost and finance`, bold: true, span: 5 }, null, null, null, null],
    [{ v: `Fill in the yellow cells. Change the scheme limit if ${scheme.name} changes.`, span: 5 }, null, null, null, null],
    [],
    head("Machine", "Supplier and quotation", "Quantity", "Price", "Amount"),
    ...pad(r.machines, MACHINE_ROWS).map((x, i): Cell[] => [inp(x?.name ?? ""), inp(x?.supplier ?? ""), inp(x?.qty ?? ""), inp(x?.price ?? "", { money: true }), rs(`C${i + 5}*D${i + 5}`, x?.amount ?? 0)]),
    [{ v: "Machines and equipment", bold: true }, null, null, null, rs(`SUM(E5:E16)`, r.machineCost)],
    ["Shed, repair or shop fitting", null, null, null, inp(val("building"), { money: true })],
    ["Furniture, wiring and licence fees", null, null, null, inp(val("other"), { money: true })],
    ["Working capital", null, null, null, inp(val("working"), { money: true })],
    [{ v: "Total project cost", bold: true }, null, null, null, rs("SUM(E17:E20)", r.cost, { bold: true })],
    [],
    head("Who pays", "", "", "Rate", "Amount"),
    ["Own share", null, null, inp(f.ownPercent / 100, { percent: true }), rs("E21*D24", f.own)],
    [{ v: "Loan from the bank", bold: true }, null, null, null, rs("E21-E24", f.loan, { bold: true })],
    [],
    ["Largest cost that earns a subsidy", null, null, null, inp(f.countedLimit, { money: true })],
    ["Subsidy, if approved, kept in a deposit for three years", null, null, inp(f.subsidyPercent / 100, { percent: true }), rs("MIN(E21,E27)*D28", f.subsidy)],
    ["Working capital as a share of the cost", null, null, null, { f: "IF(E21=0,0,E20/E21)", v: r.cost && !d.blank ? r.working / r.cost : 0, percent: true, border: true }],
    ["Largest share allowed", null, null, null, inp(WORKING_LIMIT[r.sector] / 100, { percent: true })],
  ];

  // Monthly: sales in 4 to 5, materials in 9 to 18, staff in 22 to 31, other costs in 34 to 36.
  const monthly: Cell[][] = [
    [{ v: "One month", bold: true, span: 4 }, null, null, null],
    [],
    head("Sales at full capacity", d.raw("unit") || "Units", "Price for one", "Amount"),
    ["Sales in a month", inp(val("units")), inp(val("price"), { money: true }), rs("B4*C4", r.salesFull / 12)],
    ["Sales in a year", null, null, rs("D4*12", r.salesFull)],
    [],
    [{ v: "Raw material at full capacity", bold: true, span: 4 }, null, null, null],
    head("Material", "", "", "Cost in a month"),
    ...pad(r.materials, LIST_ROWS).map((x): Cell[] => [inp(x?.name ?? ""), null, null, inp(x?.amount ?? "", { money: true })]),
    [{ v: "Raw material", bold: true }, null, null, rs("SUM(D9:D18)", r.materialsFull / 12, { bold: true })],
    [],
    head("Role", "People", "Pay for one", "Amount"),
    ...pad(r.staff, LIST_ROWS).map((x, i): Cell[] => [inp(x?.name ?? ""), inp(x?.people ?? ""), inp(x?.pay ?? "", { money: true }), rs(`B${i + 22}*C${i + 22}`, x?.amount ?? 0)]),
    [{ v: "Pay of staff", bold: true }, null, null, rs("SUM(D22:D31)", r.staff.reduce((a, s) => a + s.amount, 0), { bold: true })],
    [],
    ["Rent", null, null, inp(val("rent"), { money: true })],
    ["Electricity and water", null, null, inp(val("power"), { money: true })],
    ["Transport, phone, repairs and other", null, null, inp(val("expenses"), { money: true })],
    [{ v: "Costs that stay the same", bold: true }, null, null, rs("D32+SUM(D34:D36)", r.fixedCash / 12, { bold: true })],
  ];

  const balance = (year: number) => `IF(${year}>=B4,0,IF(B3=0,B5*(1-${year}/B4),B5*(1+B3/12)^${year * 12}-B6*((1+B3/12)^${year * 12}-1)/(B3/12)))`;
  // Loan: one row for each year from row 9.
  const loan: Cell[][] = [
    [{ v: "Repayment of the loan", bold: true, span: 5 }, null, null, null, null],
    [],
    ["Interest rate a year", inp(d.blank ? 0.11 : r.rate / 100, { percent: true })],
    ["Years, from 3 to 10", inp(d.blank ? 7 : r.months / 12)],
    ["Loan", rs("Cost!E25", f.loan)],
    ["EMI on the full loan", rs("IF(B4=0,0,IF(B3=0,B5/(B4*12),B5*(B3/12)/(1-(1+B3/12)^(-B4*12))))", r.monthlyEmi, { bold: true })],
    [],
    head("Year", "Loan at the start", "Principal paid", "Interest paid", "Loan at the end"),
    ...Array.from({ length: 10 }, (_, i): Cell[] => {
      const y = r.loanYears[i];
      const row = i + 9;
      return [{ v: i + 1, border: true }, rs(i ? `E${row - 1}` : "B5", y?.opening ?? 0), rs(`B${row}-E${row}`, y?.principal ?? 0), rs(`IF(A${row}>B4,0,B6*12-C${row})`, y?.interest ?? 0), rs(balance(i + 1), y?.closing ?? 0)];
    }),
  ];

  const cols = ["B", "C", "D", "E", "F"];
  type Year = Report["years"][number];
  const line = (label: string, fx: (c: string, i: number) => string, pick: (y: Year) => number, more: object = {}): Cell[] => [{ v: label, bold: "bold" in more }, ...cols.map((c, i): Cell => rs(fx(c, i), pick(r.years[i]), more))];
  const plain = { money: false };
  const profit: Cell[][] = [
    [{ v: "Profit, repayment and break-even", bold: true, span: 6 }, null, null, null, null, null],
    [],
    head("", "Year 1", "Year 2", "Year 3", "Year 4", "Year 5"),
    ["Capacity used", ...r.years.map((y): Cell => inp(d.blank ? "" : y.load, { percent: true }))],
    line("Sales", (c) => `Monthly!D5*${c}4`, (y) => y.sales),
    line("Raw material", (c) => `Monthly!D19*12*${c}4`, (y) => y.material),
    line("Pay, rent, power and other", () => "Monthly!D37*12", (y) => y.fixedCash),
    line("Profit before loan costs", (c) => `${c}5-${c}6-${c}7`, (y) => y.before, { bold: true }),
    line("Interest", (_, i) => `Loan!D${i + 9}`, (y) => y.interest),
    line("Depreciation", () => `(Cost!E17+Cost!E19)*${WEAR.machines / 100}+Cost!E18*${WEAR.building / 100}`, (y) => y.wear),
    line("Profit before income tax", (c) => `${c}8-${c}9-${c}10`, (y) => y.profit, { bold: true }),
    [],
    line("EMIs in the year", (_, i) => `Loan!C${i + 9}+Loan!D${i + 9}`, (y) => y.debt),
    line("DSCR", (c) => `IF(${c}13=0,0,${c}8/${c}13)`, (y) => y.dscr, { ...plain, bold: true }),
    line("Left after the EMIs", (c) => `${c}8-${c}13`, (y) => y.left),
    line("Break-even sales", (c) => `IF(${c}5-${c}6<=0,0,(${c}7+${c}9+${c}10)/((${c}5-${c}6)/${c}5))`, (y) => y.breakEven),
    line("Break-even capacity", (c) => `IF(Monthly!D5=0,0,${c}16/Monthly!D5)`, (y) => y.breakEvenLoad, { ...plain, percent: true }),
    [],
    ["Year 1 with half the sales: left after the EMIs", rs("(B5-B6)/2-B7-B13", r.half.left)],
  ];
  return [
    { name: "Cost", widths: [42, 34, 11, 18, 20], rows: cost, sticky: 4, landscape: true },
    { name: "Monthly", widths: [36, 13, 17, 19], rows: monthly },
    { name: "Loan", widths: [26, 20, 20, 20, 20], rows: loan, landscape: true },
    { name: "Profit", widths: [36, 18, 18, 18, 18, 18], rows: profit, landscape: true },
  ];
}
