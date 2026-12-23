import assert from "node:assert/strict";
import { test } from "node:test";
import { cmegpReport } from "../../components/templates/defs/cmegpReport";
import { pmegpReport, pmegpScheme } from "../../components/templates/defs/pmegpReport";
import { readReport } from "../../components/templates/defs/projectReport";
import { templateErrors } from "../../lib/templates/check";
import { dataOf, sampleValues, type Sheet, type Template } from "../../lib/templates/model";
import { calculatePmegp } from "../../lib/tools/pmegp";
import { checkTemplate, textOf } from "./helpers";

/** Works out the workbook like Excel would, so the formulas are tested and not only the saved answers. */
function evaluate(sheets: Sheet[]) {
  const cells = new Map<string, Sheet["rows"][number][number]>();
  sheets.forEach((s) => s.rows.forEach((r, i) => r.forEach((c, j) => cells.set(`${s.name}!${String.fromCharCode(65 + j)}${i + 1}`, c))));
  const get = (key: string): number => {
    const c = cells.get(key);
    if (typeof c === "number") return c;
    if (!c || typeof c !== "object") return 0;
    return c.f ? run(c.f, key.split("!")[0]) : typeof c.v === "number" ? c.v : 0;
  };
  const range = (sheet: string, col: string, a: string, b: string) => Array.from({ length: +b - +a + 1 }, (_, i) => get(`${sheet}!${col}${+a + i}`));
  const run = (f: string, sheet: string): number => {
    const js = f
      .replace(/([A-Z])(\d+):[A-Z](\d+)/g, (_, c, a, b) => `...range("${sheet}","${c}",${a},${b})`)
      .replace(/(?<!["\w!])(?:([A-Z][a-z]+)!)?([A-F]\d+)\b(?!")/g, (_, s, ref) => `get("${s ?? sheet}!${ref}")`)
      .replace(/(?<![<>])=/g, "===")
      .replace(/\^/g, "**");
    return new Function("get", "range", "IF", "SUM", "MIN", `return ${js}`)(get, range, (c: boolean, a: number, b: number) => (c ? a : b), (...x: number[]) => x.reduce((p, q) => p + q, 0), Math.min);
  };
  return { cells, get };
}

test("papers and files are complete", () => checkTemplate(pmegpReport));

test("the sample adds up and agrees with the PMEGP calculator", () => {
  const d = dataOf(pmegpReport, sampleValues(pmegpReport, "en"), "en");
  const r = readReport(d, pmegpScheme);
  const tool = calculatePmegp({ unit: "new", sector: "manufacturing", area: "rural", category: "special", region: "plain", cost: "1100000", rate: "11", years: "7" });
  assert.equal(r.cost, 1_100_000);
  assert.equal(r.finance.own + r.finance.loan, r.cost);
  assert.equal(r.finance.subsidy, tool.subsidy);
  assert.ok(Math.abs(r.monthlyEmi - tool.emi) < 1e-6);
  assert.ok(Math.abs(r.loanYears[2].closing - tool.balanceAtLockIn) < 0.02);
  assert.ok(Math.abs(r.loanYears[6].closing) < 0.01);
  assert.ok(r.years[0].dscr > 1);
});

test("Excel formulas give the same answers as the paper", () => {
  for (const t of [pmegpReport, cmegpReport] as Template[]) {
    for (const blank of [false, true]) {
      const { cells, get } = evaluate(t.excel!(dataOf(t, sampleValues(t, "en"), "en", blank), "en"));
      let formulas = 0;
      for (const [key, c] of cells) if (c && typeof c === "object" && c.f) { formulas++; assert.ok(Math.abs(get(key) - Number(c.v)) < 0.05, `${t.slug} blank=${blank} ${key} ${c.f}: ${get(key)} and ${c.v}`); }
      assert.ok(formulas > 100);
    }
  }
});

test("limits are checked", () => {
  const v = sampleValues(pmegpReport, "en");
  v.fields.working = "700000";
  assert.match(templateErrors(pmegpReport, v).working, /limit for this kind of unit is 40%/);
  v.fields.working = "260000";
  v.fields.education = "Below class 8";
  assert.ok(templateErrors(pmegpReport, v).education);
  v.fields.age = "16";
  assert.ok(templateErrors(pmegpReport, v).age);
});

test("a cost above the limit does not raise the subsidy, and no sales do not break the paper", () => {
  const v = sampleValues(pmegpReport, "en");
  v.rows.machines[0].price = "9000000";
  assert.equal(readReport(dataOf(pmegpReport, v, "en"), pmegpScheme).finance.subsidy, 1_750_000);
  v.fields.units = "";
  v.fields.years = "";
  assert.doesNotMatch(textOf(pmegpReport.build(dataOf(pmegpReport, v, "en"), "en")), /NaN|Infinity/);
});
