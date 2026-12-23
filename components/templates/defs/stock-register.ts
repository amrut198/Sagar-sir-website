import { count, parseNumber, rupees } from "@/lib/tools/core";
import { type Block, type Cell, type Data, type Lang, type Template } from "@/lib/templates/model";

const T = {
  en: {
    title: "STOCK REGISTER", period: "Period", keeper: "Kept by", counted: "Counted on",
    head: ["No.", "Item", "Unit", "Opening", "In", "Out", "Balance", "Order when", "Order?", "Rate", "Value", "Counted", "Difference"],
    order: "Order now", total: "Total", summary: "At the end of the count", value: "Value of the stock in the register", toOrder: "Items to order now", missing: "Value of the stock that is missing", none: "None",
    note: "Balance = opening + in − out. Difference = counted − balance. Rate is the purchase rate.", sign: "Signature and date",
    items: "Items", moves: "In and out", help: "How to use", date: "Date", bill: "Bill no.", check: "Check", notListed: "Item is not in the list",
    steps: [
      "1. Open the Items sheet. Write each item once, with its unit, opening stock, order level and purchase rate.",
      "2. Every time goods come in or go out, write one line in the “In and out” sheet: date, item, quantity and bill number.",
      "3. Spell the item exactly as it is in the Items sheet. If the last column says that the item is not in the list, correct the spelling.",
      "4. Do not type in the white columns. In, Out, Balance, Order, Value and Difference work themselves out.",
      "5. Once a week, count a few shelves and write the number under Counted. The Difference column shows what is missing or extra.",
      "6. At the start of a new month, save the file with a new name. Copy the counted stock into Opening, clear Counted, and clear the lines in the “In and out” sheet.",
      "Yellow cells are yours to fill. There is room for 100 items and 300 movements.",
    ],
  },
  mr: {
    title: "साठा नोंदवही", period: "कालावधी", keeper: "नोंद ठेवणारे", counted: "मोजणीची तारीख",
    head: ["क्र.", "वस्तू", "एकक", "सुरुवातीचा साठा", "आवक", "जावक", "शिल्लक", "मागणी पातळी", "मागवायचे?", "दर", "किंमत", "मोजलेला साठा", "फरक"],
    order: "आता मागवा", total: "एकूण", summary: "मोजणीनंतर", value: "नोंदवहीप्रमाणे साठ्याची किंमत", toOrder: "आता मागवायच्या वस्तू", missing: "कमी भरलेल्या साठ्याची किंमत", none: "काही नाही",
    note: "शिल्लक = सुरुवातीचा साठा + आवक − जावक. फरक = मोजलेला साठा − शिल्लक. दर म्हणजे खरेदीचा दर.", sign: "सही आणि दिनांक",
    items: "वस्तू", moves: "आवक जावक", help: "कसे वापरावे", date: "दिनांक", bill: "बिल क्रमांक", check: "तपासणी", notListed: "ही वस्तू यादीत नाही",
    steps: [
      "1. “वस्तू” हे पान उघडा. प्रत्येक वस्तू एकदाच लिहा. सोबत एकक, सुरुवातीचा साठा, मागणी पातळी आणि खरेदीचा दर लिहा.",
      "2. माल आला किंवा गेला की “आवक जावक” या पानावर एक ओळ लिहा: दिनांक, वस्तू, संख्या आणि बिल क्रमांक.",
      "3. वस्तूचे नाव “वस्तू” पानावर जसे आहे तसेच लिहा. शेवटच्या रकान्यात वस्तू यादीत नाही असे दिसले तर नाव दुरुस्त करा.",
      "4. पांढऱ्या रकान्यांत काही लिहू नका. आवक, जावक, शिल्लक, मागणी, किंमत आणि फरक आपोआप येतात.",
      "5. आठवड्यातून एकदा काही कप्प्यांतील माल मोजा आणि संख्या “मोजलेला साठा” या रकान्यात लिहा. किती कमी किंवा जास्त आहे ते “फरक” मध्ये दिसेल.",
      "6. नवीन महिना सुरू झाला की फाइल नव्या नावाने जतन करा. मोजलेला साठा “सुरुवातीचा साठा” मध्ये लिहा आणि आवक जावक पानावरील जुन्या ओळी पुसा.",
      "पिवळे रकाने तुम्ही भरायचे आहेत. 100 वस्तू आणि 300 नोंदींसाठी जागा आहे.",
    ],
  },
};

const tidy = (n: number) => Math.round(n * 1000) / 1000;
const known = (n: number) => !Number.isNaN(n);
const money = (n: number) => rupees(n, Number.isInteger(tidy(n)) ? 0 : 2);

/** Every line of the register with its results. A number that cannot be worked out yet is NaN. */
export function stockLines(d: Data) {
  return d.rows("items").map((r) => {
    const opening = r.n("opening");
    const used = [opening, r.n("in"), r.n("out")];
    const balance = used.some(known) ? tidy((opening || 0) + (r.n("in") || 0) - (r.n("out") || 0)) : NaN;
    const reorder = r.n("reorder");
    const rate = r.n("rate");
    const counted = r.n("counted");
    return { name: r.raw("name"), unit: r.raw("unit"), opening, in: r.n("in"), out: r.n("out"), balance, reorder, order: balance <= reorder, rate, value: balance * rate, counted, difference: tidy(counted - balance) };
  });
}

function totals(lines: ReturnType<typeof stockLines>) {
  return {
    value: lines.reduce((a, l) => a + (l.value || 0), 0),
    missing: lines.reduce((a, l) => a + (l.difference < 0 ? -l.difference * l.rate || 0 : 0), 0),
  };
}

const ITEMS = 100;
const MOVES = 300;
const FIRST = 6;

function excel(d: Data, lang: Lang) {
  const w = T[lang];
  const lines = stockLines(d);
  const last = FIRST + ITEMS - 1;
  const lastMove = 3 + MOVES;
  const col = (c: string) => `'${w.moves}'!$${c}$4:$${c}$${lastMove}`;
  const num = (n: number) => (known(n) ? n : undefined);
  const when = d.date("counted", "");
  const moves = lines.flatMap((l) => (l.name ? [...(l.in > 0 ? [{ name: l.name, in: l.in, out: undefined }] : []), ...(l.out > 0 ? [{ name: l.name, in: undefined, out: l.out }] : [])] : []));

  const itemRows = Array.from({ length: ITEMS }, (_, i): Cell[] => {
    const r = FIRST + i;
    const l = lines[i];
    const used = !!l?.name;
    const sum = (c: string, v?: number) => ({ f: `IF(B${r}="","",SUMIFS(${col(c)},${col("B")},B${r}))`, v: used ? v || 0 : undefined, border: true });
    return [
      { v: i + 1, border: true },
      { v: l?.name ?? "", input: true },
      { v: l?.unit ?? "", input: true },
      { v: l && num(l.opening), input: true },
      sum("C", l?.in),
      sum("D", l?.out),
      { f: `IF(B${r}="","",D${r}+E${r}-F${r})`, v: used ? num(l.balance) ?? 0 : undefined, bold: true, border: true },
      { v: l && num(l.reorder), input: true },
      { f: `IF(OR(B${r}="",H${r}=""),"",IF(G${r}<=H${r},"${w.order}",""))`, v: used && l.order ? w.order : "", bold: true, border: true },
      { v: l && num(l.rate), input: true, money: true },
      { f: `IF(OR(B${r}="",J${r}=""),"",G${r}*J${r})`, v: used ? num(l.value) : undefined, money: true, border: true },
      { v: l && num(l.counted), input: true },
      { f: `IF(OR(B${r}="",L${r}=""),"",L${r}-G${r})`, v: used ? num(l.difference) : undefined, border: true },
    ];
  });
  const blanks = (n: number): Cell[] => Array(n).fill(null);
  const sums = totals(lines);

  return [
    {
      name: w.items, widths: [5, 25, 7, 9, 7, 7, 8, 8, 10, 12, 13, 8, 7], landscape: true, sticky: FIRST - 1,
      rows: [
        [{ v: d.raw("shop") || w.title, bold: true, span: 6 }, ...blanks(5), { v: w.title, bold: true, span: 4 }, ...blanks(3)],
        [{ v: w.period, bold: true, span: 2 }, null, { v: d.raw("period"), input: true, span: 4 }, ...blanks(3), { v: w.keeper, bold: true, span: 2 }, null, { v: d.raw("keeper"), input: true, span: 2 }, null, { v: w.counted, bold: true }, { v: when, input: true, span: 2 }, null],
        [{ v: w.value, bold: true, span: 3 }, ...blanks(2), { f: `SUM(K${FIRST}:K${last})`, v: sums.value, money: true, bold: true, span: 3, border: true }, ...blanks(2), { v: w.toOrder, bold: true, span: 3 }, ...blanks(2), { f: `COUNTIF(I${FIRST}:I${last},"${w.order}")`, v: lines.filter((l) => l.name && l.order).length, bold: true, border: true }],
        [{ v: w.note, span: 13 }, ...blanks(12)],
        w.head.map((h): Cell => ({ v: h, head: true })),
        ...itemRows,
      ] as Cell[][],
    },
    {
      name: w.moves, widths: [18, 34, 12, 12, 18, 28], landscape: true, sticky: 3,
      rows: [
        [{ v: `${w.title}: ${w.moves}`, bold: true, span: 6 }, ...blanks(5)],
        [],
        [w.date, w.head[1], w.head[4], w.head[5], w.bill, w.check].map((h): Cell => ({ v: h, head: true })),
        ...Array.from({ length: MOVES }, (_, i): Cell[] => {
          const m = moves[i];
          const r = 4 + i;
          return [{ v: m ? when : "", input: true }, { v: m?.name ?? "", input: true }, { v: m?.in, input: true }, { v: m?.out, input: true }, { v: "", input: true }, { f: `IF(B${r}="","",IF(COUNTIF('${w.items}'!$B$${FIRST}:$B$${last},B${r})=0,"${w.notListed}",""))`, v: "", border: true }];
        }),
      ] as Cell[][],
    },
    { name: w.help, widths: [84], rows: [[{ v: w.help, bold: true }], [], ...w.steps.map((s): Cell[] => [s])] },
  ];
}

export const stockRegister: Template = {
  slug: "stock-register",
  langs: ["en", "mr"],
  landscape: true,
  fields: [
    { key: "shop", label: "Your business name", shop: true, sample: "Shree Ganesh Kirana Stores", sampleMr: "श्री गणेश किराणा स्टोअर्स" },
    { key: "period", label: "Period", hint: "A week or a month.", maxLength: 40, half: true, sample: "1 to 23 December 2026", sampleMr: "१ ते २३ डिसेंबर २०२६" },
    { key: "counted", label: "Counted on", hint: "The day you checked the shelves.", kind: "date", half: true, sample: "2026-12-23" },
    { key: "keeper", label: "Who keeps this register?", sample: "Sunita Jagtap", sampleMr: "सुनीता जगताप" },
  ],
  rows: [
    {
      key: "items", label: "Items", hint: "Begin with the ten items that sell the most.", add: "Add an item", max: 30, blankLines: 14,
      columns: [
        { key: "name", label: "Item", maxLength: 60, sample: "" },
        { key: "unit", label: "Unit", hint: "Piece, kg, packet", maxLength: 16, half: true, sample: "" },
        { key: "opening", label: "Opening stock", hint: "At the start", kind: "number", max: 1_000_000, half: true, sample: "" },
        { key: "in", label: "In", kind: "number", max: 1_000_000, half: true, sample: "" },
        { key: "out", label: "Out", kind: "number", max: 1_000_000, half: true, sample: "" },
        { key: "reorder", label: "Order when it falls to", kind: "number", max: 1_000_000, half: true, sample: "" },
        { key: "rate", label: "Purchase rate for one", kind: "number", prefix: "₹", max: 10_000_000, half: true, sample: "" },
        { key: "counted", label: "Counted stock", kind: "number", max: 1_000_000, half: true, sample: "" },
      ],
      sample: [
        { name: "Sunflower oil, 1 litre", unit: "Pouch", opening: "40", in: "48", out: "62", reorder: "20", rate: "128", counted: "26" },
        { name: "Wheat flour, 5 kg", unit: "Bag", opening: "18", in: "20", out: "29", reorder: "10", rate: "215", counted: "9" },
        { name: "Sugar, loose", unit: "Kg", opening: "60", in: "50", out: "71.5", reorder: "25", rate: "42", counted: "36" },
        { name: "Bathing soap", unit: "Piece", opening: "72", in: "0", out: "31", reorder: "24", rate: "31", counted: "40" },
        { name: "Tea powder, 250 g", unit: "Packet", opening: "15", in: "12", out: "22", reorder: "8", rate: "112", counted: "5" },
      ],
      sampleMr: [
        { name: "सूर्यफूल तेल, 1 लिटर", unit: "पिशवी", opening: "40", in: "48", out: "62", reorder: "20", rate: "128", counted: "26" },
        { name: "गव्हाचे पीठ, 5 किलो", unit: "पिशवी", opening: "18", in: "20", out: "29", reorder: "10", rate: "215", counted: "9" },
        { name: "साखर, सुटी", unit: "किलो", opening: "60", in: "50", out: "71.5", reorder: "25", rate: "42", counted: "36" },
        { name: "अंघोळीचा साबण", unit: "नग", opening: "72", in: "0", out: "31", reorder: "24", rate: "31", counted: "40" },
        { name: "चहा पावडर, 250 ग्रॅम", unit: "पाकीट", opening: "15", in: "12", out: "22", reorder: "8", rate: "112", counted: "5" },
      ],
    },
  ],
  check: (v) => {
    const errors: Record<string, string> = {};
    const seen = new Set<string>();
    v.rows.items.forEach((r, i) => {
      const [opening, more, out] = [r.opening, r.in, r.out].map((x) => parseNumber(x ?? "") || 0);
      if (out > opening + more) errors[`items.${i}.out`] = `Only ${count(tidy(opening + more))} were in the shop. Check the opening stock and the bills.`;
      const name = (r.name ?? "").trim().toLowerCase();
      if (name && seen.has(name)) errors[`items.${i}.name`] = "This item is already in the list.";
      if (!name && [r.opening, r.in, r.out].some((x) => (x ?? "").trim())) errors[`items.${i}.name`] = "Write the name of this item.";
      seen.add(name);
    });
    return errors;
  },
  build: (d, lang) => {
    const w = T[lang];
    const lines = stockLines(d);
    const sums = totals(lines);
    const q = (n: number) => (known(n) ? count(n) : "");
    const m = (n: number) => (known(n) ? money(n) : "");
    const toOrder = lines.filter((l) => l.name && l.order).map((l) => l.name);
    const rows = lines.map((l, i) => [String(i + 1), l.name, l.unit, q(l.opening), q(l.in), q(l.out), q(l.balance), q(l.reorder), l.order ? `**${w.order}**` : "", m(l.rate), m(l.value), q(l.counted), known(l.difference) ? (l.difference < 0 ? `−${count(-l.difference)}` : l.difference > 0 ? `+${count(l.difference)}` : "0") : ""]);
    return [
      { t: "title", text: d.v("shop", "______________________"), sub: `**${w.title}**` },
      { t: "sides", left: [`${w.period}: **${d.v("period")}**`, `${w.keeper}: ${d.v("keeper")}`], right: [`${w.counted}: ${d.date("counted")}`], rightAlign: true },
      { t: "table", head: w.head, rows: [...rows, ["", w.total, "", "", "", "", "", "", "", "", d.blank ? "" : money(sums.value), "", ""]], strong: [rows.length], align: ["left", "left", "left", "right", "right", "right", "right", "right", "left", "right", "right", "right", "right"], widths: [0.8, 3.4, 1.2, 1.5, 1, 1, 1.4, 1.3, 1.5, 1.4, 1.7, 1.5, 1.6] },
      { t: "p", text: w.note, small: true },
      { t: "head", text: w.summary },
      { t: "pairs", rows: [[w.value, d.blank ? "" : money(sums.value)], [w.toOrder, d.blank ? "" : toOrder.join("; ") || w.none], [w.missing, d.blank ? "" : money(sums.missing)]] },
      { t: "sign", right: [d.v("keeper"), "", w.sign] },
    ] satisfies Block[];
  },
  excel,
};
