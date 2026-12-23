import { count, isoDate, parseDate, percent, rupees } from "@/lib/tools/core";
import { type Block, type Cell, type Data, type Lang, type Template } from "@/lib/templates/model";

const T = {
  en: {
    title: "DAILY SALES REPORT", date: "Date", person: "Salesperson", head: ["No.", "Customer", "What they need", "Came through", "Amount", "Result", "Next call"],
    source: { walkin: "Walk-in", phone: "Phone call", whatsapp: "WhatsApp", reference: "Reference", online: "Google or social media", other: "Other" },
    status: { new: "New", quote: "Price given", order: "Order", lost: "Lost" },
    day: "The day in numbers", enquiries: "Enquiries", orders: "Orders", conversion: "Enquiries that became orders", value: "Value of the orders", target: "Target for the day", left: "Short of the target", above: "Above the target", open: "Still open, worth",
    money: "Money today", cash: "Cash", upi: "UPI and bank", received: "Received today", credit: "Sold on credit", calls: "Calls for tomorrow", none: "No call is due tomorrow.", learned: "What we learned today", sign: "Salesperson", owner: "Seen by the owner",
    daySheet: "One day", monthSheet: "Month", dayNo: "Day", total: "Total", month: "Month", copy: "At closing time, write the totals from the One day sheet in the line of that date. Yellow cells are yours to fill.", write: "Write the result exactly as New, Price given, Order or Lost, so that the totals are correct.",
  },
  mr: {
    title: "रोजचा विक्री अहवाल", date: "दिनांक", person: "विक्री प्रतिनिधी", head: ["क्र.", "ग्राहक", "काय हवे आहे", "कसे आले", "रक्कम", "निकाल", "पुढचा फोन"],
    source: { walkin: "दुकानात आले", phone: "फोन", whatsapp: "WhatsApp", reference: "ओळखीतून", online: "Google किंवा सोशल मीडिया", other: "इतर" },
    status: { new: "नवीन", quote: "दर दिला", order: "ऑर्डर", lost: "नाही म्हणाले" },
    day: "आजचे आकडे", enquiries: "चौकशी", orders: "ऑर्डर", conversion: "चौकशीतून मिळालेल्या ऑर्डर", value: "ऑर्डरची रक्कम", target: "आजचे लक्ष्य", left: "लक्ष्यापेक्षा कमी", above: "लक्ष्यापेक्षा जास्त", open: "अजून निर्णय बाकी असलेली रक्कम",
    money: "आजचे पैसे", cash: "रोख", upi: "UPI आणि बँक", received: "आज मिळालेले पैसे", credit: "उधारीवर दिलेला माल", calls: "उद्या करायचे फोन", none: "उद्या कोणालाही फोन करायचा नाही.", learned: "आज काय शिकलो", sign: "विक्री प्रतिनिधी", owner: "मालकांनी पाहिले",
    daySheet: "एक दिवस", monthSheet: "महिना", dayNo: "दिवस", total: "एकूण", month: "महिना", copy: "दुकान बंद करताना “एक दिवस” या पानावरील बेरीज त्या तारखेच्या ओळीत लिहा. पिवळे रकाने तुम्ही भरायचे आहेत.", write: "निकाल नेमका असाच लिहा: नवीन, दर दिला, ऑर्डर किंवा नाही म्हणाले. तरच बेरीज बरोबर येईल.",
  },
};
type Source = keyof (typeof T)["en"]["source"];
type Status = keyof (typeof T)["en"]["status"];

export function dayTotals(d: Data) {
  const leads = d.rows("leads").map((r) => ({ name: r.raw("name"), phone: r.raw("phone"), need: r.raw("need"), source: r.raw("source") as Source, amount: r.n("amount"), status: r.raw("status") as Status, next: r.raw("next"), nextText: r.date("next", "") }));
  const real = d.blank ? [] : leads.filter((l) => l.name || l.need);
  const sum = (list: typeof leads) => list.reduce((a, l) => a + (l.amount || 0), 0);
  const orders = real.filter((l) => l.status === "order");
  const open = real.filter((l) => l.status === "new" || l.status === "quote");
  const day = parseDate(d.raw("date"));
  const tomorrow = Number.isNaN(day) ? "" : isoDate(day + 1);
  const value = sum(orders);
  const target = d.n("target");
  return {
    leads, enquiries: real.length, orders: orders.length, conversion: real.length ? (orders.length / real.length) * 100 : NaN, value, target, gap: value - target,
    open: sum(open), cash: d.n("cash"), upi: d.n("upi"), credit: d.n("credit"), received: (d.n("cash") || 0) + (d.n("upi") || 0),
    calls: open.filter((l) => l.next && (!tomorrow || l.next <= tomorrow)).sort((a, b) => (b.amount || 0) - (a.amount || 0)),
  };
}

const LEADS = 25;

function excel(d: Data, lang: Lang) {
  const w = T[lang];
  const t = dayTotals(d);
  const num = (n: number) => (Number.isNaN(n) ? undefined : n);
  const blanks = (n: number): Cell[] => Array(n).fill(null);
  const first = 6;
  const last = first + LEADS - 1;
  const at = last + 2;
  const share = (n: number) => (Number.isNaN(n) ? undefined : n / 100);
  const line = (label: string, cell: Cell): Cell[] => [{ v: label, bold: true, span: 3 }, null, null, cell];
  const dayRows: Cell[][] = [
    [{ v: d.raw("shop") || w.title, bold: true, span: 7 }, ...blanks(6)],
    [{ v: w.title, bold: true, span: 7 }, ...blanks(6)],
    [{ v: w.date, bold: true }, { v: d.date("date", ""), input: true }, null, { v: w.person, bold: true }, { v: d.raw("person"), input: true, span: 2 }, null],
    [{ v: w.write, span: 7 }, ...blanks(6)],
    w.head.map((h): Cell => ({ v: h, head: true })),
    ...Array.from({ length: LEADS }, (_, i): Cell[] => {
      const l = t.leads[i];
      const used = !d.blank && !!(l?.name || l?.need);
      return [{ v: i + 1, border: true }, { v: used ? [l.name, l.phone].filter(Boolean).join(", ") : "", input: true }, { v: used ? l.need : "", input: true }, { v: used ? w.source[l.source] : "", input: true }, { v: used ? num(l.amount) : undefined, input: true, money: true }, { v: used ? w.status[l.status] : "", input: true }, { v: used ? l.nextText : "", input: true }];
    }),
    [],
    line(w.enquiries, { f: `COUNTA(B${first}:B${last})`, v: t.enquiries, border: true }),
    line(w.orders, { f: `COUNTIF(F${first}:F${last},"${w.status.order}")`, v: t.orders, border: true }),
    line(w.conversion, { f: `IF(D${at}=0,"",D${at + 1}/D${at})`, v: share(t.conversion), percent: true, border: true }),
    line(w.value, { f: `SUMIF(F${first}:F${last},"${w.status.order}",E${first}:E${last})`, v: t.value, money: true, bold: true, border: true }),
    line(w.target, { v: num(t.target), input: true, money: true }),
    line(`${w.value} − ${w.target}`, { f: `D${at + 3}-D${at + 4}`, v: t.value - (t.target || 0), money: true, border: true }),
    line(w.cash, { v: num(t.cash), input: true, money: true }),
    line(w.upi, { v: num(t.upi), input: true, money: true }),
    line(w.received, { f: `D${at + 6}+D${at + 7}`, v: t.received, money: true, bold: true, border: true }),
    line(w.credit, { v: num(t.credit), input: true, money: true }),
  ];

  const dayOf = Number(d.raw("date").slice(8, 10));
  const top = 5;
  const end = top + 30;
  const filled = { b: t.enquiries, c: t.orders, e: t.value, f: num(t.target), h: num(t.cash), i: num(t.upi), k: num(t.credit) };
  const ratio = (r: number) => `IF(B${r}=0,"",C${r}/B${r})`;
  const total = (c: string, v: number, money = true): Cell => ({ f: `SUM(${c}${top}:${c}${end})`, v, money, bold: true, border: true });
  const monthRows: Cell[][] = [
    [{ v: d.raw("shop") || w.title, bold: true, span: 5 }, ...blanks(4), { v: w.month, bold: true }, { v: "", input: true, span: 2 }, null, { v: w.person, bold: true }, { v: d.raw("person"), input: true, span: 2 }, null],
    [{ v: w.copy, span: 11 }, ...blanks(10)],
    [],
    [w.dayNo, w.enquiries, w.orders, w.conversion, w.value, w.target, `${w.value} − ${w.target}`, w.cash, w.upi, w.received, w.credit].map((h): Cell => ({ v: h, head: true })),
    ...Array.from({ length: 31 }, (_, i): Cell[] => {
      const r = top + i;
      const x = !d.blank && i + 1 === dayOf ? filled : undefined;
      return [
        { v: i + 1, border: true }, { v: x?.b, input: true }, { v: x?.c, input: true }, { f: ratio(r), v: x && share(t.conversion), percent: true, border: true },
        { v: x?.e, input: true, money: true }, { v: x?.f, input: true, money: true }, { f: `E${r}-F${r}`, v: (x?.e ?? 0) - (x?.f ?? 0), money: true, border: true },
        { v: x?.h, input: true, money: true }, { v: x?.i, input: true, money: true }, { f: `H${r}+I${r}`, v: (x?.h ?? 0) + (x?.i ?? 0), money: true, border: true }, { v: x?.k, input: true, money: true },
      ];
    }),
  ];
  const on = !d.blank && dayOf ? filled : undefined;
  const m = end + 1;
  monthRows.push([
    { v: w.total, bold: true, border: true }, total("B", on?.b ?? 0, false), total("C", on?.c ?? 0, false), { f: ratio(m), v: on && share(t.conversion), percent: true, bold: true, border: true },
    total("E", on?.e ?? 0), total("F", on?.f ?? 0), total("G", on ? on.e - (on.f ?? 0) : 0), total("H", on?.h ?? 0), total("I", on?.i ?? 0), total("J", (on?.h ?? 0) + (on?.i ?? 0)), total("K", on?.k ?? 0),
  ]);

  return [
    { name: w.monthSheet, widths: [6, 10, 8, 12, 14, 13, 14, 12, 13, 13, 11], rows: monthRows, sticky: 4, landscape: true },
    { name: w.daySheet, widths: [7, 24, 27, 18, 15, 14, 18], rows: dayRows, sticky: 5, landscape: true },
  ];
}

export const dailySales: Template = {
  slug: "daily-sales-report",
  langs: ["en", "mr"],
  fields: [
    { key: "shop", label: "Your business name", shop: true, sample: "Shubham Furniture", sampleMr: "शुभम फर्निचर" },
    { key: "date", label: "Date", kind: "date", half: true, sample: "2026-12-23" },
    { key: "person", label: "Salesperson", half: true, maxLength: 40, sample: "Akash Bhosale", sampleMr: "आकाश भोसले" },
    { key: "target", label: "Target for the day", hint: "The value of orders you want today.", kind: "number", prefix: "₹", sample: "40000" },
    { key: "cash", label: "Cash", group: "Money today", kind: "number", prefix: "₹", half: true, sample: "8000" },
    { key: "upi", label: "UPI and bank", kind: "number", prefix: "₹", half: true, sample: "12500" },
    { key: "credit", label: "Sold on credit", hint: "Goods that left the shop without full payment.", kind: "number", prefix: "₹", sample: "7600" },
    { key: "learned", label: "What did you learn today?", hint: "One line. A question many people asked, or a reason for a no.", kind: "long", maxLength: 200, sample: "Two people asked for delivery on Sunday.", sampleMr: "दोन ग्राहकांनी रविवारी घरपोच मिळेल का असे विचारले." },
  ],
  rows: [
    {
      key: "leads", label: "Enquiries", hint: "Write everybody who asked, and not only the people who bought.", add: "Add an enquiry", max: LEADS, blankLines: 10,
      columns: [
        { key: "name", label: "Customer", maxLength: 50, half: true, sample: "" },
        { key: "phone", label: "Phone", kind: "phone", half: true, sample: "" },
        { key: "need", label: "What do they need?", maxLength: 80, sample: "" },
        { key: "source", label: "Came through", kind: "select", half: true, sample: "walkin", options: Object.entries(T.en.source).map(([value, label]) => ({ value, label })) },
        { key: "amount", label: "Amount", kind: "number", prefix: "₹", max: 100_000_000, half: true, sample: "" },
        { key: "status", label: "Result", kind: "select", half: true, sample: "new", options: Object.entries(T.en.status).map(([value, label]) => ({ value, label })) },
        { key: "next", label: "Next call", kind: "date", half: true, sample: "" },
      ],
      sample: [
        { name: "Mr. Jadhav", phone: "", need: "Sofa for three", source: "walkin", amount: "24500", status: "order", next: "" },
        { name: "Mrs. Shaikh", phone: "98220 12345", need: "Study table for two children", source: "whatsapp", amount: "6800", status: "quote", next: "2026-12-24" },
        { name: "Om Classes", phone: "98220 54321", need: "12 benches", source: "reference", amount: "31200", status: "quote", next: "2026-12-26" },
        { name: "Mr. Pawar", phone: "98900 11223", need: "Double bed with storage", source: "phone", amount: "18000", status: "new", next: "2026-12-24" },
        { name: "Mrs. More", phone: "", need: "Two chairs", source: "walkin", amount: "3600", status: "order", next: "" },
        { name: "Mr. Deshpande", phone: "", need: "Wardrobe, three doors", source: "online", amount: "21000", status: "lost", next: "" },
      ],
      sampleMr: [
        { name: "श्री. जाधव", phone: "", need: "तीन जणांचा सोफा", source: "walkin", amount: "24500", status: "order", next: "" },
        { name: "श्रीमती शेख", phone: "98220 12345", need: "दोन मुलांसाठी अभ्यासाचे टेबल", source: "whatsapp", amount: "6800", status: "quote", next: "2026-12-24" },
        { name: "ओम क्लासेस", phone: "98220 54321", need: "१२ बाक", source: "reference", amount: "31200", status: "quote", next: "2026-12-26" },
        { name: "श्री. पवार", phone: "98900 11223", need: "सामान ठेवण्याची सोय असलेला डबल बेड", source: "phone", amount: "18000", status: "new", next: "2026-12-24" },
        { name: "श्रीमती मोरे", phone: "", need: "दोन खुर्च्या", source: "walkin", amount: "3600", status: "order", next: "" },
        { name: "श्री. देशपांडे", phone: "", need: "तीन दारांचे कपाट", source: "online", amount: "21000", status: "lost", next: "" },
      ],
    },
  ],
  check: (v) => {
    const errors: Record<string, string> = {};
    v.rows.leads.forEach((r, i) => {
      if (r.next && v.fields.date && r.next <= v.fields.date) errors[`leads.${i}.next`] = "The next call must be after the date of this report.";
      if (r.status === "order" && !(r.amount ?? "").trim()) errors[`leads.${i}.amount`] = "Write the amount of this order.";
      if (!(r.name ?? "").trim() && [r.phone, r.need, r.amount].some((x) => (x ?? "").trim())) errors[`leads.${i}.name`] = "Write a name, or “Walk-in customer”.";
    });
    return errors;
  },
  build: (d, lang) => {
    const w = T[lang];
    const t = dayTotals(d);
    const m = (n: number) => (d.blank || Number.isNaN(n) ? "" : rupees(n));
    const rows = t.leads.map((l, i) => {
      const used = !d.blank && (l.name || l.need);
      return [String(i + 1), [l.name, l.phone].filter(Boolean).join("\n"), l.need, used ? w.source[l.source] : "", m(l.amount), used ? w.status[l.status] : "", l.nextText];
    });
    return [
      { t: "title", text: d.v("shop", "______________________"), sub: `**${w.title}**` },
      { t: "sides", left: [`${w.person}: **${d.v("person")}**`], right: [`${w.date}: **${d.date("date")}**`], rightAlign: true },
      { t: "table", head: w.head, rows, align: ["left", "left", "left", "left", "right", "left", "left"], widths: [0.8, 2.4, 2.8, 1.8, 1.7, 1.5, 1.9] },
      { t: "head", text: w.day },
      { t: "pairs", rows: [[w.enquiries, d.blank ? "" : count(t.enquiries)], [w.orders, d.blank ? "" : count(t.orders)], [w.conversion, Number.isNaN(t.conversion) ? "" : percent(t.conversion)], [w.value, d.blank ? "" : `**${rupees(t.value)}**`], [w.target, m(t.target)], [t.gap > 0 ? w.above : w.left, m(Math.abs(t.gap))], [w.open, d.blank ? "" : rupees(t.open)]] },
      { t: "head", text: w.money },
      { t: "table", head: [w.cash, w.upi, w.received, w.credit], rows: [[m(t.cash), m(t.upi), d.blank ? "" : `**${rupees(t.received)}**`, m(t.credit)]] },
      { t: "head", text: w.calls },
      { t: "list", ordered: true, items: d.blank ? Array(4).fill("________________________________________________") : t.calls.length ? t.calls.map((l) => [l.name, l.phone, l.need, Number.isNaN(l.amount) ? "" : rupees(l.amount)].filter(Boolean).join(", ")) : [w.none] },
      { t: "head", text: w.learned },
      { t: "p", text: d.v("learned", "________________________________________________________________") },
      { t: "sign", left: [w.owner, ""], right: [w.sign, d.v("person")] },
    ] satisfies Block[];
  },
  excel,
};
