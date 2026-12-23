import { rupees } from "@/lib/tools/core";
import { LINE, type Cell, type Data, type Template } from "@/lib/templates/model";
import { rupeesInWords } from "@/lib/templates/words";

/** Rates found on 23 December 2026. All are editable or optional in the form and in Excel. */
export const PF_CEILING = 25000;
export const ESI_RATE = 0.0075;

const MONTHS = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  mr: ["जानेवारी", "फेब्रुवारी", "मार्च", "एप्रिल", "मे", "जून", "जुलै", "ऑगस्ट", "सप्टेंबर", "ऑक्टोबर", "नोव्हेंबर", "डिसेंबर"],
};

const T = {
  en: {
    title: "SALARY SLIP", name: "Employee", parent: "Father’s, mother’s or spouse’s name", role: "Work", id: "Employee no.", uan: "UAN (PF number)", bank: "Bank account", days: "Days in the wage period", paid: "Days paid", ot: "Overtime hours", otRate: "Overtime rate an hour",
    head: ["Earnings", "Full month", "This month", "Deductions", "Amount"], basic: "Basic pay", da: "Dearness allowance", hra: "House rent allowance", other: "Other allowances", overtime: "Overtime", pf: "Provident fund (PF)", esi: "ESI", pt: "Professional tax", advance: "Advance taken back", less: "Other deduction", gross: "Total earnings", total: "Total deductions", net: "Net pay", words: "In words", mode: "Paid by", on: "on",
    sign: "Employer’s signature", got: "Received by the employee", staff: "SALARY SHEET", note: "Fill the yellow cells. PT: M for men, W for women, N for none. PF and ESI: Y or N.",
    cols: ["No.", "Name", "Work", "PT", "Days", "Paid days", "Basic", "DA", "HRA", "Other", "OT hours", "OT rate", "PF?", "ESI?", "Advance", "Other cut"], payCols: ["No.", "Name", "Total earnings", "PF", "ESI", "Prof. tax", "Advance", "Other cut", "Total cut", "Net pay"], pfRate: "PF rate", pfLimit: "PF wage limit", esiRate: "ESI rate", month: "Month number (1 to 12)", pick: "Employee number on the slip",
  },
  mr: {
    title: "पगार पत्रक", name: "कर्मचाऱ्याचे नाव", parent: "वडील, आई किंवा जोडीदाराचे नाव", role: "काम", id: "कर्मचारी क्रमांक", uan: "यूएएन (पीएफ क्रमांक)", bank: "बँक खाते", days: "पगाराच्या कालावधीतील दिवस", paid: "पगार देय दिवस", ot: "जादा कामाचे तास", otRate: "जादा कामाचा तासाचा दर",
    head: ["मिळकत", "पूर्ण महिना", "या महिन्यात", "कपात", "रक्कम"], basic: "मूळ पगार", da: "महागाई भत्ता", hra: "घरभाडे भत्ता", other: "इतर भत्ते", overtime: "जादा कामाचे पैसे", pf: "भविष्य निर्वाह निधी (पीएफ)", esi: "ईएसआय", pt: "व्यवसाय कर", advance: "उचल परतफेड", less: "इतर कपात", gross: "एकूण मिळकत", total: "एकूण कपात", net: "हातात मिळणारा पगार", words: "अक्षरी", mode: "पैसे दिल्याची पद्धत", on: "दिनांक",
    sign: "मालकाची सही", got: "कर्मचाऱ्याची सही", staff: "पगार तक्ता", note: "पिवळे रकाने भरा. व्यवसाय कर: पुरुष M, महिला W, लागू नसल्यास N. पीएफ आणि ईएसआय: Y किंवा N.",
    cols: ["क्र.", "नाव", "काम", "व्य. कर", "दिवस", "देय दिवस", "मूळ पगार", "महागाई भत्ता", "घरभाडे", "इतर", "जादा तास", "तासाचा दर", "पीएफ?", "ईएसआय?", "उचल", "इतर कपात"], payCols: ["क्र.", "नाव", "एकूण मिळकत", "पीएफ", "ईएसआय", "व्यवसाय कर", "उचल", "इतर कपात", "एकूण कपात", "हातात पगार"], pfRate: "पीएफ दर", pfLimit: "पीएफ पगार मर्यादा", esiRate: "ईएसआय दर", month: "महिन्याचा क्रमांक (1 ते 12)", pick: "पत्रकावरील कर्मचारी क्रमांक",
  },
};

/** Maharashtra's monthly slabs. February carries ₹300 so that the year adds up to ₹2,500. */
export function professionalTax(gross: number, who: string, month: number) {
  if (who === "none" || gross <= 0) return 0;
  const full = month === 2 ? 300 : 200;
  if (who === "women") return gross > 25000 ? full : 0;
  return gross > 10000 ? full : gross > 7500 ? 175 : 0;
}

export function salaryOf(d: Data) {
  const days = d.n("days");
  const share = days > 0 ? d.n("paid") / days : NaN;
  const zero = (n: number) => (Number.isNaN(n) ? 0 : n);
  const part = (key: string) => Math.round(zero(d.n(key) * share));
  const [basic, da, hra, other] = ["basic", "da", "hra", "other"].map(part);
  const overtime = Math.round(zero(d.n("otHours") * d.n("otRate")));
  const gross = basic + da + hra + other + overtime;
  const pfWage = d.raw("pf") === "limit" ? Math.min(basic + da, PF_CEILING) : d.raw("pf") === "full" ? basic + da : 0;
  const pf = Math.round((pfWage * zero(d.n("pfRate"))) / 100);
  const esi = d.raw("esi") === "yes" ? Math.ceil(Number((gross * ESI_RATE).toFixed(6))) : 0;
  const pt = professionalTax(gross, d.raw("pt"), Number(d.raw("month")));
  const advance = zero(d.n("advance"));
  const less = zero(d.n("less"));
  const cut = pf + esi + pt + advance + less;
  return { basic, da, hra, other, overtime, gross, pf, esi, pt, advance, less, cut, net: gross - cut };
}

export const salarySlip: Template = {
  slug: "salary-slip-format",
  langs: ["en", "mr"],
  fields: [
    { key: "shop", label: "Your business name", shop: true, sample: "Sai Super Market", sampleMr: "साई सुपर मार्केट" },
    { key: "address", label: "Your address", maxLength: 160, sample: "Main Road, Baramati, Pune", sampleMr: "मेन रोड, बारामती, पुणे" },
    { key: "month", label: "Salary month", kind: "select", half: true, sample: "12", options: MONTHS.en.map((label, i) => ({ value: String(i + 1), label })) },
    { key: "year", label: "Year", kind: "number", integer: true, min: 2020, max: 2050, half: true, sample: "2026" },
    { key: "name", label: "Employee’s name", group: "Employee", sample: "Ravi Shinde", sampleMr: "रवी शिंदे" },
    { key: "parent", label: "Father’s, mother’s or spouse’s name", sample: "Suresh Shinde", sampleMr: "सुरेश शिंदे" },
    { key: "role", label: "Work", half: true, sample: "Counter staff", sampleMr: "काउंटर विक्रेता" },
    { key: "id", label: "Employee number", half: true, maxLength: 20, sample: "07" },
    { key: "uan", label: "UAN", hint: "12 digits, if PF applies.", half: true, maxLength: 12, sample: "" },
    { key: "bank", label: "Bank account", hint: "The last 4 digits are enough.", half: true, maxLength: 30, sample: "XXXX 4821" },
    { key: "days", label: "Days in the wage period", hint: "Calendar days, or 26 if that is your rule.", kind: "number", max: 31, min: 1, half: true, group: "Attendance", sample: "31" },
    { key: "paid", label: "Days to pay for", hint: "Worked days, weekly offs and paid leave.", kind: "number", max: 31, half: true, sample: "29" },
    { key: "otHours", label: "Overtime hours", kind: "number", max: 200, half: true, sample: "6" },
    { key: "otRate", label: "Overtime rate an hour", hint: "The law asks for twice the normal rate.", kind: "number", prefix: "₹", max: 10000, half: true, sample: "190" },
    { key: "basic", label: "Basic pay", kind: "number", prefix: "₹", max: 10_000_000, half: true, group: "Pay for a full month", sample: "12000" },
    { key: "da", label: "Dearness allowance", kind: "number", prefix: "₹", max: 10_000_000, half: true, sample: "3000" },
    { key: "hra", label: "House rent allowance", kind: "number", prefix: "₹", max: 10_000_000, half: true, sample: "3000" },
    { key: "other", label: "Other allowances", kind: "number", prefix: "₹", max: 10_000_000, half: true, sample: "1000" },
    { key: "pf", label: "Provident fund", hint: "On basic pay and dearness allowance.", kind: "select", group: "Deductions", sample: "limit", options: [{ value: "limit", label: "Yes, on pay up to ₹25,000" }, { value: "full", label: "Yes, on the full pay" }, { value: "none", label: "PF does not apply" }] },
    { key: "pfRate", label: "PF rate", hint: "Usually 12%.", kind: "number", suffix: "%", max: 20, half: true, sample: "12" },
    { key: "esi", label: "ESI at 0.75%", kind: "select", half: true, sample: "yes", options: [{ value: "yes", label: "Yes" }, { value: "no", label: "Does not apply" }] },
    { key: "pt", label: "Professional tax, Maharashtra", hint: "The slab is different for men and women.", kind: "select", sample: "men", options: [{ value: "men", label: "Slab for men" }, { value: "women", label: "Slab for women" }, { value: "none", label: "Do not deduct" }] },
    { key: "advance", label: "Advance taken back", kind: "number", prefix: "₹", max: 10_000_000, half: true, sample: "1000" },
    { key: "less", label: "Other deduction", kind: "number", prefix: "₹", max: 10_000_000, half: true, sample: "" },
    { key: "mode", label: "How was it paid?", half: true, group: "Payment", sample: "Bank transfer", sampleMr: "बँक खात्यात जमा" },
    { key: "date", label: "Date of payment", kind: "date", half: true, sample: "2027-01-05" },
  ],
  check: (v) => {
    const f = v.fields;
    const n = (k: string) => Number((f[k] ?? "").replace(/[₹,\s]/g, "")) || 0;
    const errors: Record<string, string | undefined> = {};
    if (f.paid && f.days && n("paid") > n("days")) errors.paid = "This is more than the days in the wage period.";
    if (f.uan?.trim() && !/^\d{12}$/.test(f.uan.trim())) errors.uan = "A UAN has 12 digits.";
    const reader = { raw: (k: string) => (f[k] ?? "").trim(), n: (k: string) => (f[k]?.trim() ? n(k) : NaN) } as Data;
    const s = salaryOf(reader);
    if (s.gross > 0 && s.cut > s.gross / 2) errors[s.advance >= s.less ? "advance" : "less"] = `All deductions together are ${rupees(s.cut)}. The law allows half of the pay, ${rupees(Math.floor(s.gross / 2))}, in one month.`;
    return errors;
  },
  build: (d, lang) => {
    const w = T[lang];
    const s = salaryOf(d);
    const money = (n: number) => (d.blank ? "" : rupees(n));
    const full = (key: string) => (d.blank || Number.isNaN(d.n(key)) ? "" : rupees(d.n(key)));
    const earn: [string, string, string][] = [[w.basic, full("basic"), money(s.basic)], [w.da, full("da"), money(s.da)], [w.hra, full("hra"), money(s.hra)], [w.other, full("other"), money(s.other)], [w.overtime, "", money(s.overtime)]];
    const cut: [string, string][] = [[w.pf, money(s.pf)], [w.esi, money(s.esi)], [w.pt, money(s.pt)], [w.advance, money(s.advance)], [w.less, money(s.less)]];
    const month = d.blank ? LINE : `${MONTHS[lang][Number(d.raw("month")) - 1]} ${d.v("year", "______")}`;
    return [
      { t: "title", text: d.v("shop", "______________________"), sub: d.v("address", "______________________________") },
      { t: "p", text: `**${w.title}: ${month}**`, align: "center" },
      { t: "pairs", rows: [[w.name, d.v("name")], [w.parent, d.v("parent")], [w.role, d.v("role")], [w.id, d.v("id")], ...(d.raw("uan") || d.blank ? [[w.uan, d.v("uan")] as [string, string]] : []), [w.bank, d.v("bank")], [`${w.days} / ${w.paid}`, `${d.v("days", "______")} / ${d.v("paid", "______")}`], [`${w.ot} / ${w.otRate}`, `${d.v("otHours", d.blank ? "______" : "0")} / ${d.blank ? "______" : full("otRate") || "₹0"}`]] },
      { t: "table", head: w.head, rows: [...earn.map((e, i) => [...e, ...cut[i]]), [w.gross, "", money(s.gross), w.total, money(s.cut)]], strong: [5], align: ["left", "right", "right", "left", "right"], widths: [2.6, 1.6, 1.6, 2.8, 1.5] },
      { t: "p", text: `**${w.net}: ${d.blank ? LINE : rupees(s.net)}**` },
      { t: "p", text: `${w.words}: ${d.blank ? LINE + LINE : s.net >= 0 ? rupeesInWords(s.net, lang) : LINE}` },
      { t: "p", text: `${w.mode}: ${d.v("mode")}, ${w.on} ${d.date("date")}` },
      { t: "sign", left: [w.got, "", LINE], right: [d.v("shop"), "", w.sign] },
    ];
  },
  excel: (d, lang) => {
    const w = T[lang];
    const s = salaryOf(d);
    const blanks = (n: number): Cell[] => Array(n).fill(null);
    const val = (key: string) => (Number.isNaN(d.n(key)) ? "" : d.n(key));
    const first = 9;
    const code = { men: "M", women: "W", none: "N" }[d.raw("pt")]!;
    const limited = d.raw("pf") === "full" ? 10_000_000 : PF_CEILING;
    const setting = (label: string, cell: Cell): Cell[] => [{ v: label, bold: true, span: 6 }, ...blanks(5), cell];
    const staff: Cell[][] = [
      [{ v: `${d.raw("shop") ? `${d.raw("shop")}: ` : ""}${w.staff}`, bold: true, span: 16 }, ...blanks(15)],
      setting(w.month, { v: d.blank ? "" : Number(d.raw("month")), input: true }),
      setting(w.pfRate, { v: (d.blank ? 12 : d.n("pfRate") || 0) / 100, input: true, percent: true }),
      setting(w.pfLimit, { v: limited, input: true }),
      setting(`${w.esiRate} (%)`, { v: ESI_RATE * 100, input: true }),
      [{ v: w.note, span: 16 }, ...blanks(15)],
      [],
      w.cols.map((v) => ({ v, head: true })),
      ...Array.from({ length: 10 }, (_, i): Cell[] => {
        const input = (v: string | number, money = false): Cell => ({ v: i === 0 && !d.blank ? v : "", input: true, money });
        return [
          { v: i + 1, border: true }, input(d.raw("name")), input(d.raw("role")), input(code), input(val("days")), input(val("paid")),
          input(val("basic")), input(val("da")), input(val("hra")), input(val("other")), input(val("otHours")), input(val("otRate")),
          input(d.raw("pf") === "none" ? "N" : "Y"), input(d.raw("esi") === "yes" ? "Y" : "N"), input(val("advance")), input(val("less")),
        ];
      }),
    ];
    const payFirst = 3;
    const pay: Cell[][] = [
      [{ v: w.staff, bold: true, span: 10 }, ...blanks(9)],
      w.payCols.map((v) => ({ v, head: true })),
      ...Array.from({ length: 10 }, (_, i): Cell[] => {
        const n = first + i;
        const row = payFirst + i;
        const one = i === 0 && !d.blank;
        const out = (f: string, v: number): Cell => ({ f, v: one ? v : 0, money: true, border: true });
        const from = (c: string) => `N(Staff!${c}${n})`;
        const part = (c: string) => `ROUND(${from(c)}*${from("F")}/${from("E")},0)`;
        const who = `Staff!D${n}`;
        const high = "IF(Staff!$G$2=2,300,200)";
        return [
          { v: i + 1, border: true }, { f: `Staff!B${n}&""`, v: one ? d.raw("name") : "", border: true },
          out(`IF(${from("E")}=0,0,${["G", "H", "I", "J"].map(part).join("+")}+ROUND(${from("K")}*${from("L")},0))`, s.gross),
          out(`IF(AND(Staff!M${n}="Y",${from("E")}>0),ROUND(MIN(${part("G")}+${part("H")},Staff!$G$4)*Staff!$G$3,0),0)`, s.pf),
          out(`IF(Staff!N${n}="Y",ROUNDUP(ROUND(C${row}*Staff!$G$5/100,6),0),0)`, s.esi),
          out(`IF(${who}="W",IF(C${row}>25000,${high},0),IF(${who}="M",IF(C${row}>10000,${high},IF(C${row}>7500,175,0)),0))`, s.pt),
          out(from("O"), s.advance), out(from("P"), s.less), out(`SUM(D${row}:H${row})`, s.cut), { ...(out(`C${row}-I${row}`, s.net) as object), bold: true },
        ];
      }),
      [null, null, ...["C", "D", "E", "F", "G", "H", "I", "J"].map((c, i): Cell => ({ f: `SUM(${c}3:${c}12)`, v: d.blank ? 0 : [s.gross, s.pf, s.esi, s.pt, s.advance, s.less, s.cut, s.net][i], money: true, bold: true, border: true }))],
    ];
    const at = (c: string) => `INDEX(Staff!${c}9:${c}18,$C$3)`;
    const paid = (c: string, v: number): Cell => ({ f: `INDEX(Pay!${c}3:${c}12,$C$3)`, v: d.blank ? 0 : v, money: true, border: true });
    const show = (c: string, v: string | number): Cell => ({ f: typeof v === "number" ? `N(${at(c)})` : `${at(c)}&""`, v: d.blank ? (typeof v === "number" ? 0 : "") : v, border: true, align: "right" });
    const part = (c: string, v: number): Cell => ({ f: `IF(N(${at("E")})=0,0,ROUND(N(${at(c)})*${at("F")}/${at("E")},0))`, v: d.blank ? 0 : v, money: true, border: true });
    const label = (v: string): Cell => ({ v, border: true });
    const number = (k: string) => (Number.isNaN(d.n(k)) ? 0 : d.n(k));
    const slip: Cell[][] = [
      [{ v: d.raw("shop") || w.title, bold: true, span: 4, align: "center" }, null, null, null],
      [{ v: `${w.title}${d.blank ? "" : `: ${MONTHS[lang][Number(d.raw("month")) - 1]} ${d.raw("year")}`}`, bold: true, span: 4, align: "center" }, null, null, null],
      [{ v: w.pick, bold: true, span: 2 }, null, { v: 1, input: true }, null],
      [],
      [label(w.name), show("B", d.raw("name")), label(w.role), show("C", d.raw("role"))],
      [label(w.days), show("E", number("days")), label(w.paid), show("F", number("paid"))],
      [],
      [w.head[0], w.head[2], w.head[3], w.head[4]].map((v) => ({ v, head: true })),
      [label(w.basic), part("G", s.basic), label(w.pf), paid("D", s.pf)],
      [label(w.da), part("H", s.da), label(w.esi), paid("E", s.esi)],
      [label(w.hra), part("I", s.hra), label(w.pt), paid("F", s.pt)],
      [label(w.other), part("J", s.other), label(w.advance), paid("G", s.advance)],
      [label(w.overtime), { f: `ROUND(N(${at("K")})*N(${at("L")}),0)`, v: d.blank ? 0 : s.overtime, money: true, border: true }, label(w.less), paid("H", s.less)],
      [{ v: w.gross, bold: true, border: true }, { f: "SUM(B9:B13)", v: d.blank ? 0 : s.gross, money: true, bold: true, border: true }, { v: w.total, bold: true, border: true }, { f: "SUM(D9:D13)", v: d.blank ? 0 : s.cut, money: true, bold: true, border: true }],
      [],
      [null, null, { v: w.net, bold: true }, { f: "B14-D14", v: d.blank ? 0 : s.net, money: true, bold: true, border: true }],
      [],
      [],
      [{ v: w.got }, null, { v: w.sign }, null],
    ];
    return [
{ name: "Staff", widths: [4, 14, 10, 5, 5, 6, 10, 9, 9, 9, 6, 7, 5, 5, 10, 9], rows: staff, sticky: 8, landscape: true },
      { name: "Pay", widths: [5, 19, 14, 11, 10, 10, 12, 11, 13, 14], rows: pay, landscape: true },
      { name: "Slip", widths: [26, 15, 28, 15], rows: slip },
    ];
  },
};
