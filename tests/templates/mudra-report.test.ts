import assert from "node:assert/strict";
import { test } from "node:test";
import { mudraCategory, mudraNumbers, mudraReport } from "../../components/templates/defs/mudraReport";
import { templateErrors } from "../../lib/templates/check";
import { dataOf, sampleValues, type Values } from "../../lib/templates/model";
import { checkTemplate, textOf } from "./helpers";

const sample = () => sampleValues(mudraReport, "en");
const paper = (v: Values) => textOf(mudraReport.build(dataOf(mudraReport, v, "en"), "en"));

test("papers and files are complete", () => checkTemplate(mudraReport));
test("category limits", () => {
  assert.deepEqual([50_000, 50_001, 500_000, 500_001, 1_000_000, 1_000_001, 2_000_000, 2_000_001, 0].map(mudraCategory), ["Shishu", "Kishor", "Kishor", "Tarun", "Tarun", "Tarun Plus", "Tarun Plus", "", ""]);
});
test("the sample adds up", () => {
  const n = mudraNumbers(dataOf(mudraReport, sample(), "en"));
  assert.equal(n.total, 300_000);
  assert.equal(n.loan, 250_000);
  assert.equal(Math.round(n.instalment), 8185);
  assert.equal(n.nextSales, 4_060_000);
  assert.ok(Math.abs(n.byYear.at(-1)!.closing) < 0.01);
  assert.ok(Math.abs(n.byYear.reduce((a, y) => a + y.principal, 0) - 250_000) < 0.01);
  assert.ok(Math.abs(n.cashRows.at(-1)!.end - (60_000 + 4_060_000 * 0.17 - 12 * (20_000 + 22_000 + n.instalment))) < 0.01);
  if (process.env.SHOW) console.log(n.instalment, n.normalProfit, n.share, n.lowest, n.nextProfit, n.byYear, n.cashRows.map((m) => Math.round(m.end)));
});
test("a heavy EMI gives a warning", () => {
  assert.doesNotMatch(paper(sample()), /Warning/);
  const v = sample();
  v.fields.years = "1";
  assert.match(paper(v), /more than half/);
  v.fields.margin = "3";
  assert.match(paper(v), /leave no profit/);
});
test("limits and conditions are checked", () => {
  const v = sample();
  v.rows.uses[0].amount = "1100000";
  assert.ok(templateErrors(mudraReport, v).tarun);
  v.fields.tarun = "Fully repaid";
  assert.deepEqual(templateErrors(mudraReport, v), {});
  v.rows.uses[0].amount = "3000000";
  assert.match(templateErrors(mudraReport, v).own, /stop at/);
  v.rows.uses = [{ item: "x", from: "", amount: "40000" }];
  assert.match(templateErrors(mudraReport, v).own, /no loan/);
});
