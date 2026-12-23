import { rupees } from "@/lib/tools/core";
import { LINE, type Block, type Cell, type Data, type Template } from "@/lib/templates/model";
import { rupeesInWords } from "@/lib/templates/words";

const STATES: [code: string, name: string][] = [
  ["35", "Andaman and Nicobar Islands"], ["37", "Andhra Pradesh"], ["12", "Arunachal Pradesh"], ["18", "Assam"], ["10", "Bihar"], ["04", "Chandigarh"], ["22", "Chhattisgarh"], ["26", "Dadra and Nagar Haveli and Daman and Diu"], ["07", "Delhi"], ["30", "Goa"],
  ["24", "Gujarat"], ["06", "Haryana"], ["02", "Himachal Pradesh"], ["01", "Jammu and Kashmir"], ["20", "Jharkhand"], ["29", "Karnataka"], ["32", "Kerala"], ["38", "Ladakh"], ["31", "Lakshadweep"], ["23", "Madhya Pradesh"], ["27", "Maharashtra"], ["14", "Manipur"], ["17", "Meghalaya"],
  ["15", "Mizoram"], ["13", "Nagaland"], ["21", "Odisha"], ["34", "Puducherry"], ["03", "Punjab"], ["08", "Rajasthan"], ["11", "Sikkim"], ["33", "Tamil Nadu"], ["36", "Telangana"], ["16", "Tripura"], ["09", "Uttar Pradesh"], ["05", "Uttarakhand"], ["19", "West Bengal"],
];
/** Union territories without their own legislature charge UTGST in place of SGST. */
const UT = ["04", "26", "31", "35", "38"];
const stateName = (code: string) => STATES.find(([c]) => c === code)?.[1] ?? "";
const states = STATES.map(([value, name]) => ({ value, label: `${name} (${value})` }));
const RATES = ["0", "0.25", "1.5", "3", "5", "18", "40"];
const paise = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

/** Amounts of the invoice. Tax is worked out for each rate, on the total taxable value at that rate. */
export function invoiceTotals(d: Data) {
  const taxed = d.raw("kind") === "regular";
  const inter = d.raw("state") !== d.raw("place");
  const reverse = taxed && d.raw("reverse") === "yes";
  const items = d.rows("items").map((r) => {
    const discount = r.raw("discount") ? r.n("discount") : 0;
    return { name: r.raw("name"), hsn: r.raw("hsn"), qty: r.raw("qty"), unit: r.raw("unit"), rate: r.n("rate"), discount, gst: taxed ? Number(r.raw("gst")) : 0, taxable: paise(r.n("qty") * r.n("rate") * (1 - discount / 100)) };
  });
  const byRate = [...new Set(items.filter((i) => i.taxable > 0).map((i) => i.gst))].sort((a, b) => a - b).map((rate) => {
    const taxable = paise(items.filter((i) => i.gst === rate && i.taxable > 0).reduce((a, i) => a + i.taxable, 0));
    const half = inter ? 0 : paise((taxable * rate) / 200);
    return { rate, taxable, cgst: half, sgst: half, igst: inter ? paise((taxable * rate) / 100) : 0 };
  });
  const sum = (key: "taxable" | "cgst" | "sgst" | "igst") => paise(byRate.reduce((a, r) => a + r[key], 0));
  const taxable = sum("taxable");
  const tax = paise(sum("cgst") + sum("sgst") + sum("igst"));
  const exact = paise(taxable + (reverse ? 0 : tax));
  return { taxed, inter, reverse, items, byRate, taxable, cgst: sum("cgst"), sgst: sum("sgst"), igst: sum("igst"), tax, round: paise(Math.round(exact) - exact), total: Math.round(exact) };
}

const TITLES: Record<string, string> = { regular: "TAX INVOICE", composition: "BILL OF SUPPLY", none: "BILL" };

export const gstInvoice: Template = {
  slug: "gst-invoice-format",
  langs: ["en"],
  fields: [
    { key: "kind", label: "Are you registered under GST?", kind: "select", sample: "regular", options: [{ value: "regular", label: "Yes, regular: tax invoice" }, { value: "composition", label: "Yes, composition scheme: bill of supply" }, { value: "none", label: "Not registered: plain bill without tax" }] },
    { key: "shop", label: "Your business name", hint: "As it appears on your GST certificate.", shop: true, sample: "Shree Ganesh Electricals" },
    { key: "address", label: "Your address", kind: "long", maxLength: 200, sample: "Shop 6, Market Yard Road, Satara 415001" },
    { key: "state", label: "Your state", kind: "select", options: states, half: true, sample: "27" },
    { key: "gstin", label: "Your GST number", kind: "gstin", half: true, sample: "" },
    { key: "phone", label: "Phone", kind: "phone", half: true, sample: "98765 43210" },
    { key: "customer", label: "Buyer’s name", group: "Buyer", sample: "Deshmukh Hotel" },
    { key: "place_address", label: "Buyer’s address", kind: "long", maxLength: 200, sample: "Station Road, Karad 415110" },
    { key: "buyer_state", label: "Buyer’s state", kind: "select", options: states, half: true, sample: "27" },
    { key: "buyer_gstin", label: "Buyer’s GST number", hint: "Leave it empty for an unregistered buyer.", kind: "gstin", half: true, sample: "" },
    { key: "number", label: "Invoice number", hint: "16 characters at most: letters, digits, - and /.", half: true, maxLength: 16, group: "Invoice", sample: "SGE/26-27/118" },
    { key: "date", label: "Invoice date", kind: "date", half: true, sample: "2026-12-23" },
    { key: "place", label: "Place of supply", hint: "For goods, usually the state where they are delivered. This decides CGST and SGST, or IGST.", kind: "select", options: states, sample: "27" },
    { key: "delivery", label: "Delivery address, if it is different", maxLength: 200, sample: "" },
    { key: "reverse", label: "Does the buyer pay the tax under reverse charge?", hint: "Choose No unless your CA has told you otherwise.", kind: "select", sample: "no", options: [{ value: "no", label: "No" }, { value: "yes", label: "Yes" }] },
    { key: "bank", label: "Bank details or UPI ID for payment", group: "Payment", kind: "long", maxLength: 200, sample: "UPI: shreeganesh@examplebank" },
    { key: "terms", label: "When must the buyer pay?", sample: "Within 15 days of this invoice" },
  ],
  rows: [
    {
      key: "items", label: "Goods or services", add: "Add an item", max: 15, blankLines: 8,
      columns: [
        { key: "name", label: "Description", maxLength: 120, sample: "" },
        { key: "hsn", label: "HSN or SAC code", hint: "4, 6 or 8 digits.", half: true, maxLength: 8, sample: "" },
        { key: "gst", label: "GST rate", hint: "Check the rate for your item.", kind: "select", half: true, sample: "18", options: RATES.map((r) => ({ value: r, label: r === "0" ? "0% or exempt" : `${r}%` })) },
        { key: "qty", label: "Quantity", kind: "number", max: 1_000_000, half: true, sample: "" },
        { key: "unit", label: "Unit", hint: "Nos, kg, metre, hour.", half: true, maxLength: 12, sample: "" },
        { key: "rate", label: "Rate before tax", kind: "number", prefix: "₹", max: 100_000_000, half: true, sample: "" },
        { key: "discount", label: "Discount", kind: "number", suffix: "%", max: 100, half: true, sample: "" },
      ],
      sample: [
        { name: "LED panel light, 18 watt", hsn: "9405", gst: "18", qty: "20", unit: "Nos", rate: "340", discount: "5" },
        { name: "Copper wire, 1.5 sq mm, 90 metre coil", hsn: "8544", gst: "18", qty: "4", unit: "Coils", rate: "1450", discount: "" },
        { name: "Fitting and testing", hsn: "9954", gst: "18", qty: "1", unit: "Job", rate: "3500", discount: "" },
      ],
    },
  ],
  check: (v) => {
    const f = v.fields;
    const errors: Record<string, string | undefined> = {};
    if (f.number && !/^[A-Za-z0-9/-]*$/.test(f.number.trim())) errors.number = "Use only letters, digits, - and /.";
    if (f.gstin && f.kind === "none") errors.gstin = "You chose “Not registered”. Remove this number, or change the first answer.";
    else if (f.gstin && f.gstin.slice(0, 2) !== f.state) errors.gstin = `This number begins with ${f.gstin.slice(0, 2)}, but ${stateName(f.state)} is ${f.state}. Check the state or the number.`;
    if (f.buyer_gstin && f.buyer_gstin.slice(0, 2) !== f.buyer_state) errors.buyer_gstin = `This number begins with ${f.buyer_gstin.slice(0, 2)}, but ${stateName(f.buyer_state)} is ${f.buyer_state}. Check the state or the number.`;
    v.rows.items.forEach((r, i) => {
      if (r.hsn?.trim() && !/^(\d{4}|\d{6}|\d{8})$/.test(r.hsn.trim())) errors[`items.${i}.hsn`] = "Use 4, 6 or 8 digits.";
    });
    return errors;
  },
  build: (d) => {
    const t = invoiceTotals(d);
    const money = (n: number) => (d.blank || Number.isNaN(n) ? "" : rupees(n, 2));
    const state = (key: string) => (d.blank ? LINE : `${stateName(d.raw(key))} (${d.raw(key)})`);
    const registered = d.raw("kind") !== "none";
    const second = UT.includes(d.raw("state")) ? "UTGST" : "SGST";
    const rows = t.items.map((i, k) => [
      String(k + 1), i.name, i.hsn, [i.qty, i.unit].filter(Boolean).join(" "), money(i.rate), d.blank || !i.discount || Number.isNaN(i.discount) ? "" : `${i.discount}%`,
      ...(t.taxed ? [d.blank ? "" : `${i.gst}%`] : []), money(i.taxable),
    ]);
    const span = Array(t.taxed ? 5 : 4).fill("");
    const line = (label: string, n: number) => ["", label, ...span, money(n)];
    const taxLines = !t.taxed ? [] : d.blank ? [line("CGST", 0), line("SGST", 0), line("IGST", 0)] : t.reverse ? [] : t.inter ? [line("IGST", t.igst)] : [line("CGST", t.cgst), line(second, t.sgst)];
    const totals = [line(t.taxed ? "Taxable value" : "Total", t.taxable), ...taxLines, ...(d.blank || t.round !== 0 ? [line("Round off", t.round)] : []), line("Total to pay", t.total)];
    return [
      { t: "title", text: TITLES[d.raw("kind")] },
      {
        t: "sides",
        left: [`**${d.v("shop", "______________________")}**`, d.v("address", "______________________________"), `State: ${state("state")}`, ...(registered ? [`GSTIN: **${d.v("gstin", "______________________")}**`] : []), `Phone: ${d.v("phone")}`],
        right: [`Invoice no.: **${d.v("number")}**`, `Date: ${d.date("date")}`, `Place of supply: ${state("place")}`, ...(t.taxed ? [`Reverse charge: ${d.blank ? "Yes / No" : t.reverse ? "Yes" : "No"}`] : [])],
        rightAlign: true,
      },
      { t: "sides", left: ["Billed to", `**${d.v("customer", "______________________")}**`, d.v("place_address", "______________________________"), `State: ${state("buyer_state")}`, `GSTIN: ${d.raw("buyer_gstin") || (d.blank ? "______________________" : "Not registered")}`], right: d.raw("delivery") || d.blank ? ["Delivered to", d.v("delivery", "______________________________")] : [], rightAlign: true },
      {
        t: "table",
        head: ["No.", "Description", "HSN / SAC", "Qty", "Rate", "Disc.", ...(t.taxed ? ["GST"] : []), t.taxed ? "Taxable value" : "Amount"],
        rows: [...rows, ...totals],
        strong: [rows.length + totals.length - 1],
        align: ["left", "left", "left", "right", "right", "right", ...(t.taxed ? ["right" as const] : []), "right"],
        widths: [0.9, 4.6, 1.5, 1.5, 1.9, 1.1, ...(t.taxed ? [1.1] : []), 2.3],
      },
      { t: "p", text: `In words: ${d.blank ? LINE + LINE + LINE : rupeesInWords(t.total)}` },
      ...(t.taxed
        ? ([
            { t: "head", text: t.reverse ? "Tax that the buyer pays to the government" : "Tax by rate" },
            { t: "table", head: ["GST rate", "Taxable value", "CGST", second, "IGST", "Total tax"], rows: d.blank ? [1, 2].map(() => Array(6).fill("")) : t.byRate.length ? t.byRate.map((r) => [`${r.rate}%`, money(r.taxable), money(r.cgst), money(r.sgst), money(r.igst), money(r.cgst + r.sgst + r.igst)]) : [Array(6).fill("")], align: ["left", "right", "right", "right", "right", "right"], widths: [1, 1.4, 1.2, 1.2, 1.2, 1.2] },
          ] satisfies Block[])
        : []),
      ...(d.raw("kind") === "composition" ? ([{ t: "p", text: "**Composition taxable person, not eligible to collect tax on supplies.**" }] satisfies Block[]) : []),
      ...(!registered ? ([{ t: "p", text: "The seller is not registered under GST. No tax is charged on this bill." }] satisfies Block[]) : []),
      ...(t.reverse ? ([{ t: "p", text: "**Tax on this supply is payable under reverse charge by the buyer. It is not included in the total.**" }] satisfies Block[]) : []),
      { t: "pairs", rows: [["Payment", d.v("terms")], ["Bank or UPI", d.v("bank")]] },
      { t: "sign", left: ["Received by the buyer", "", "Signature"], right: [`For ${d.v("shop")}`, "", "Authorised signature"] },
    ];
  },
  excel: (d) => {
    const t = invoiceTotals(d);
    const items = d.rows("items");
    const lines = [...items, ...Array(Math.max(0, 15 - items.length)).fill(null)];
    const first = 11;
    const last = first + lines.length - 1;
    const total = last + 1;
    const blanks = (n: number): Cell[] => Array(n).fill(null);
    const num = (n: number) => (Number.isNaN(n) || !n ? "" : n);
    const text = (key: string): Cell => ({ v: d.raw(key), input: true });
    const second = UT.includes(d.raw("state")) ? "UTGST" : "SGST";
    const invoice: Cell[][] = [
      [{ v: TITLES[d.raw("kind")], bold: true, span: 12, align: "center" }, ...blanks(11)],
      [{ v: "Seller", bold: true }, { ...(text("shop") as object), span: 5 }, ...blanks(4), null, { v: "Invoice no.", bold: true, span: 2 }, null, { ...(text("number") as object), span: 3 }, null, null],
      [{ v: "Address", bold: true }, { ...(text("address") as object), span: 5 }, ...blanks(4), null, { v: "Date", bold: true, span: 2 }, null, { v: d.date("date", ""), input: true, span: 3 }, null, null],
      [{ v: "GSTIN", bold: true }, { ...(text("gstin") as object), span: 5 }, ...blanks(4), null, { v: "Your state code", bold: true, span: 2 }, null, { v: d.blank ? "" : d.raw("state"), input: true, span: 3 }, null, null],
      [{ v: "Buyer", bold: true }, { ...(text("customer") as object), span: 5 }, ...blanks(4), null, { v: "Place of supply code", bold: true, span: 2 }, null, { v: d.blank ? "" : d.raw("place"), input: true, span: 3 }, null, null],
      [{ v: "Address", bold: true }, { ...(text("place_address") as object), span: 5 }, ...blanks(4), null, { v: "Reverse charge", bold: true, span: 2 }, null, { v: t.reverse ? "Yes" : "No", input: true, span: 3 }, null, null],
      [{ v: "GSTIN", bold: true }, { ...(text("buyer_gstin") as object), span: 5 }, ...blanks(4), null, { v: "Charge GST?", bold: true, span: 2 }, null, { v: t.taxed ? "Yes" : "No", input: true, span: 3 }, null, null],
      [{ v: "Fill the yellow cells. Same state codes give CGST and SGST, different codes give IGST. Type Yes or No in the last two boxes.", span: 12 }, ...blanks(11)],
      [],
      ["No.", "Description", "HSN / SAC", "Qty", "Unit", "Rate", "Discount", "Taxable value", "GST rate", "CGST", second, "IGST"].map((v) => ({ v, head: true })),
      ...lines.map((r, i): Cell[] => {
        const n = first + i;
        const x = r ? t.items[i] : null;
        const tax = x && x.taxable > 0 ? (x.taxable * x.gst) / 100 : 0;
        const half = t.inter ? 0 : paise(tax / 2);
        const whole = t.inter ? paise(tax) : 0;
        const value = x && x.taxable > 0 ? x.taxable : 0;
        const same = "$J$4=$J$5";
        return [
          { v: i + 1, border: true }, { v: x?.name ?? "", input: true }, { v: x?.hsn ?? "", input: true }, { v: num(r?.n("qty") ?? 0), input: true }, { v: x?.unit ?? "", input: true }, { v: num(x?.rate ?? 0), input: true, money: true },
          { v: x ? x.discount / 100 || 0 : 0, input: true, percent: true }, { f: `ROUND(N(D${n})*N(F${n})*(1-N(G${n})),2)`, v: value, money: true, border: true }, { v: x && !d.blank ? x.gst / 100 : 0, input: true, percent: true },
          { f: `IF(AND($J$7="Yes",${same}),ROUND(H${n}*I${n}/2,2),0)`, v: half, money: true, border: true }, { f: `J${n}`, v: half, money: true, border: true }, { f: `IF(AND($J$7="Yes",NOT(${same})),ROUND(H${n}*I${n},2),0)`, v: whole, money: true, border: true },
        ];
      }),
    ];
    const column = (c: string) => `SUM(${c}${first}:${c}${last})`;
    const sums = lines.map((r, i) => (r ? t.items[i] : null)).filter((x) => x && x.taxable > 0) as typeof t.items;
    const halves = t.inter ? 0 : paise(sums.reduce((a, x) => a + paise((x.taxable * x.gst) / 200), 0));
    const wholes = t.inter ? paise(sums.reduce((a, x) => a + paise((x.taxable * x.gst) / 100), 0)) : 0;
    const exact = paise(t.taxable + (t.reverse ? 0 : halves * 2 + wholes));
    invoice.push(
      [...blanks(4), { v: "Total", bold: true, span: 3 }, null, null, { f: column("H"), v: t.taxable, money: true, border: true }, null, { f: column("J"), v: halves, money: true, border: true }, { f: column("K"), v: halves, money: true, border: true }, { f: column("L"), v: wholes, money: true, border: true }],
      [...blanks(4), { v: "GST to add", bold: true, span: 3 }, null, null, { f: `IF($J$6="Yes",0,J${total}+K${total}+L${total})`, v: t.reverse ? 0 : paise(halves * 2 + wholes), money: true, border: true }],
      [...blanks(4), { v: "Round off", bold: true, span: 3 }, null, null, { f: `ROUND(H${total}+H${total + 1},0)-H${total}-H${total + 1}`, v: paise(Math.round(exact) - exact), money: true, border: true }],
      [...blanks(4), { v: "Total to pay", bold: true, span: 3 }, null, null, { f: `SUM(H${total}:H${total + 2})`, v: Math.round(exact), money: true, bold: true, border: true }],
      [],
      [{ v: "Payment", bold: true }, { ...(text("terms") as object), span: 5 }, ...blanks(4)],
      [{ v: "Bank", bold: true }, { ...(text("bank") as object), span: 5 }, ...blanks(4)],
    );
    const log: Cell[][] = [
      [{ v: "Every bill of the year, in one continuous series", bold: true, span: 9 }, ...blanks(8)],
      ["Date", "Bill number", "Buyer", "Buyer’s GSTIN", "Taxable value", "Tax", "Total", "Received", "Still to come"].map((v) => ({ v, head: true })),
      ...Array.from({ length: 100 }, (_, i): Cell[] => {
        const n = i + 3;
        const one = i === 0 && !d.blank;
        const tax = t.reverse ? 0 : paise(halves * 2 + wholes);
        return [
          { v: one ? d.date("date", "") : "", input: true }, { v: one ? d.raw("number") : "", input: true }, { v: one ? d.raw("customer") : "", input: true }, { v: one ? d.raw("buyer_gstin") : "", input: true }, { v: one ? num(t.taxable) : "", input: true, money: true }, { v: one ? num(tax) : "", input: true, money: true },
          { f: `ROUND(N(E${n})+N(F${n}),0)`, v: one ? Math.round(exact) : 0, money: true, border: true }, { v: "", input: true, money: true }, { f: `G${n}-N(H${n})`, v: one ? Math.round(exact) : 0, money: true, border: true },
        ];
      }),
      [null, null, null, { v: "Total", bold: true }, ...["E", "F", "G", "H", "I"].map((c, i): Cell => ({ f: `SUM(${c}3:${c}102)`, v: d.blank ? 0 : [t.taxable, t.reverse ? 0 : paise(halves * 2 + wholes), Math.round(exact), 0, Math.round(exact)][i], money: true, bold: true, border: true }))],
    ];
    return [
      { name: "Invoice", widths: [8, 23, 9, 6, 6, 12, 8, 13, 7, 11, 11, 11], rows: invoice, landscape: true },
      { name: "Bill register", widths: [16, 14, 20, 17, 12, 11, 12, 12, 12], rows: log, sticky: 2, landscape: true },
    ];
  },
};
