import { rupees } from "@/lib/tools/core";
import { LINE, type Block, type Cell, type Template } from "@/lib/templates/model";
import { rupeesInWords } from "@/lib/templates/words";

const T = {
  en: { title: "QUOTATION", to: "To", no: "Quotation no.", date: "Date", valid: "Valid until", head: ["No.", "Item or work", "Qty", "Rate", "Amount"], sub: "Total before tax", tax: "GST", grand: "Total to pay", words: "In words", terms: "Terms", delivery: "Delivery", payment: "Payment", note: "Not included", thanks: "Please reply to this message or sign below to accept the quotation.", accept: "Accepted by the customer", sign: "Signature and date", gst: "GST number", phone: "Phone" },
  mr: { title: "दरपत्रक", to: "प्रति", no: "दरपत्रक क्रमांक", date: "दिनांक", valid: "या तारखेपर्यंत वैध", head: ["क्र.", "वस्तू किंवा काम", "नग", "दर", "रक्कम"], sub: "कर वगळून एकूण", tax: "जीएसटी", grand: "एकूण देय रक्कम", words: "अक्षरी", terms: "अटी", delivery: "काम किंवा माल कधी मिळेल", payment: "पैसे कसे द्यायचे", note: "यात समाविष्ट नाही", thanks: "दर मान्य असल्यास खाली सही करा किंवा या संदेशाला उत्तर द्या.", accept: "ग्राहकाची मान्यता", sign: "सही आणि दिनांक", gst: "जीएसटी क्रमांक", phone: "फोन" },
};

export const quotation: Template = {
  slug: "quotation-format",
  langs: ["en", "mr"],
  fields: [
    { key: "shop", label: "Your business name", shop: true, sample: "Patil Fabrication Works", sampleMr: "पाटील फॅब्रिकेशन वर्क्स" },
    { key: "address", label: "Your address", kind: "long", maxLength: 200, sample: "Gala 4, MIDC Road, Bhosari, Pune", sampleMr: "गाळा ४, एमआयडीसी रस्ता, भोसरी, पुणे" },
    { key: "phone", label: "Phone", kind: "phone", half: true, sample: "98765 43210" },
    { key: "gstin", label: "GST number", hint: "Leave it empty if you have none.", kind: "gstin", half: true, sample: "" },
    { key: "customer", label: "Customer’s name", group: "Customer", sample: "Mrs. Kulkarni", sampleMr: "श्रीमती कुलकर्णी" },
    { key: "place", label: "Customer’s address or area", sample: "Flat 302, Shanti Nagar, Pimpri", sampleMr: "फ्लॅट ३०२, शांती नगर, पिंपरी" },
    { key: "number", label: "Quotation number", half: true, maxLength: 20, group: "Quotation", sample: "Q-27" },
    { key: "date", label: "Date", kind: "date", half: true, sample: "2026-12-23" },
    { key: "valid", label: "Valid until", hint: "Prices change. Fifteen days is common.", kind: "date", half: true, sample: "2027-01-07" },
    { key: "tax", label: "GST rate", hint: "One rate for the whole quotation.", kind: "select", half: true, sample: "0", options: [{ value: "0", label: "No GST" }, { value: "5", label: "5%" }, { value: "18", label: "18%" }, { value: "40", label: "40%" }] },
    { key: "delivery", label: "When will it be ready?", group: "Terms", sample: "12 days after the advance", sampleMr: "आगाऊ रक्कम मिळाल्यापासून १२ दिवसांत" },
    { key: "payment", label: "How will the customer pay?", sample: "50% in advance, the rest on the day of fitting", sampleMr: "५०% आगाऊ, उरलेली रक्कम बसवण्याच्या दिवशी" },
    { key: "excluded", label: "What is not included?", hint: "Many arguments start here, so write it down.", kind: "long", maxLength: 240, sample: "Civil work, electrical work and transport to upper floors", sampleMr: "बांधकाम, वीजकाम आणि वरच्या मजल्यावर माल नेण्याचा खर्च" },
  ],
  rows: [
    {
      key: "items", label: "Items", add: "Add an item", max: 15, blankLines: 6,
      columns: [
        { key: "name", label: "Item or work", sample: "" , maxLength: 120 },
        { key: "qty", label: "Quantity", kind: "number", max: 100000, half: true, sample: "" },
        { key: "rate", label: "Rate", kind: "number", prefix: "₹", max: 10_000_000, half: true, sample: "" },
      ],
      sample: [{ name: "Safety door, mild steel, 7 × 3 feet, painted", qty: "1", rate: "9500" }, { name: "Window grill, 4 × 4 feet", qty: "3", rate: "2400" }, { name: "Fitting at site", qty: "1", rate: "1200" }],
      sampleMr: [{ name: "सेफ्टी दरवाजा, लोखंडी, ७ × ३ फूट, रंगासह", qty: "1", rate: "9500" }, { name: "खिडकीची जाळी, ४ × ४ फूट", qty: "3", rate: "2400" }, { name: "जागेवर बसवणे", qty: "1", rate: "1200" }],
    },
  ],
  check: (v) => ({ valid: v.fields.valid && v.fields.date && v.fields.valid < v.fields.date ? "This date is before the quotation date." : undefined }),
  build: (d, lang) => {
    const w = T[lang];
    const items = d.rows("items").map((r) => ({ name: r.raw("name"), qty: r.raw("qty"), rate: r.n("rate"), amount: r.n("qty") * r.n("rate") }));
    const sum = items.reduce((a, i) => a + (Number.isNaN(i.amount) ? 0 : i.amount), 0);
    const rate = Number(d.raw("tax"));
    const tax = (sum * rate) / 100;
    const money = (n: number) => (d.blank || Number.isNaN(n) ? "" : rupees(n, 2));
    const rows = items.map((i, k) => [String(k + 1), i.name, i.qty, money(i.rate), money(i.amount)]);
    const totals = [["", w.sub, "", "", money(sum)], ...(rate ? [["", `${w.tax} ${rate}%`, "", "", money(tax)]] : []), ["", w.grand, "", "", money(sum + tax)]];
    return [
      { t: "title", text: d.v("shop", "______________________"), sub: [d.v("address", "______________________________"), `${w.phone}: ${d.v("phone")}`, d.raw("gstin") && `${w.gst}: ${d.raw("gstin")}`].filter(Boolean).join("  |  ") },
      { t: "p", text: `**${w.title}**`, align: "center" },
      { t: "sides", left: [`${w.to},`, `**${d.v("customer")}**`, d.v("place")], right: [`${w.no}: **${d.v("number", "________")}**`, `${w.date}: ${d.date("date")}`, `${w.valid}: **${d.date("valid")}**`], rightAlign: true },
      { t: "table", head: w.head, rows: [...rows, ...totals], strong: [rows.length + totals.length - 1], align: ["left", "left", "right", "right", "right"], widths: [1.2, 5.6, 1.4, 2.5, 2.7] },
      { t: "p", text: `${w.words}: ${d.blank ? LINE + LINE : rupeesInWords(sum + tax, lang)}` },
      { t: "head", text: w.terms },
      { t: "pairs", rows: [[w.delivery, d.v("delivery")], [w.payment, d.v("payment")], [w.note, d.v("excluded")]] },
      { t: "p", text: w.thanks },
      { t: "sign", left: [w.accept, "", w.sign], right: [d.v("shop"), "", w.sign] },
    ] satisfies Block[];
  },
  excel: (d, lang) => {
    const w = T[lang];
    const items = d.rows("items");
    const lines = [...items, ...Array(Math.max(0, 15 - items.length)).fill(null)];
    const first = 9;
    const last = first + lines.length - 1;
    const rate = Number(d.raw("tax")) / 100;
    const sum = items.reduce((a, r) => a + (r.n("qty") * r.n("rate") || 0), 0);
    const rows: Cell[][] = [
      [{ v: d.raw("shop") || w.title, bold: true, span: 5, align: "center" }, null, null, null, null],
      [{ v: [d.raw("address"), d.raw("phone"), d.raw("gstin")].filter(Boolean).join("  |  "), span: 5, align: "center" }, null, null, null, null],
      [{ v: w.title, bold: true, span: 5, align: "center" }, null, null, null, null],
      [{ v: w.to, bold: true }, { v: d.raw("customer"), input: true }, null, { v: w.no, bold: true }, { v: d.raw("number"), input: true }],
      [null, { v: d.raw("place"), input: true }, null, { v: w.date, bold: true }, { v: d.date("date", ""), input: true }],
      [null, null, null, { v: w.valid, bold: true }, { v: d.date("valid", ""), input: true }],
      [],
      w.head.map((h) => ({ v: h, head: true })),
      ...lines.map((r, i): Cell[] => {
        const row = first + i;
        const qty = r?.n("qty");
        const price = r?.n("rate");
        return [{ v: i + 1, border: true }, { v: r?.raw("name") ?? "", input: true }, { v: qty || "", input: true }, { v: price || "", input: true, money: true }, { f: `IF(OR(C${row}="",D${row}=""),0,C${row}*D${row})`, v: qty && price ? qty * price : 0, money: true, border: true }];
      }),
      [null, null, null, { v: w.sub, bold: true }, { f: `SUM(E${first}:E${last})`, v: sum, money: true, border: true }],
      [null, null, { v: rate, input: true, percent: true }, { v: w.tax, bold: true }, { f: `E${last + 1}*C${last + 2}`, v: sum * rate, money: true, border: true }],
      [null, null, null, { v: w.grand, bold: true }, { f: `E${last + 1}+E${last + 2}`, v: sum * (1 + rate), money: true, bold: true, border: true }],
      [],
      [{ v: w.delivery, bold: true, span: 2 }, null, { v: d.raw("delivery"), input: true, span: 3 }, null, null],
      [{ v: w.payment, bold: true, span: 2 }, null, { v: d.raw("payment"), input: true, span: 3 }, null, null],
      [{ v: w.note, bold: true, span: 2 }, null, { v: d.raw("excluded"), input: true, span: 3 }, null, null],
    ];
    return [{ name: lang === "mr" ? "दरपत्रक" : "Quotation", widths: [7, 36, 9, 17, 15], rows }];
  },
};
