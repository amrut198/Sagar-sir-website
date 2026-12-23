import assert from "node:assert/strict";
import { test } from "node:test";
import { dailySales, dayTotals } from "../../components/templates/defs/daily-sales";
import { templateErrors } from "../../lib/templates/check";
import { dataOf, emptyValues, sampleValues } from "../../lib/templates/model";
import { checkTemplate, textOf } from "./helpers";

test("papers and files are complete", () => checkTemplate(dailySales));
test("totals of the sample day", () => {
  const t = dayTotals(dataOf(dailySales, sampleValues(dailySales, "en"), "en"));
  assert.deepEqual([t.enquiries, t.orders, t.value, t.gap, t.open, t.received], [6, 2, 28100, -11900, 56000, 20500]);
  assert.equal(t.conversion.toFixed(1), "33.3");
  assert.deepEqual(t.calls.map((l) => l.name), ["Mr. Pawar", "Mrs. Shaikh"]);
});
test("an empty form gives zeros and no conversion", () => {
  const d = dataOf(dailySales, emptyValues(dailySales), "en");
  assert.equal(dayTotals(d).enquiries, 0);
  assert.doesNotMatch(textOf(dailySales.build(d, "en")), /NaN|Infinity/);
});
test("wrong entries are caught", () => {
  const v = sampleValues(dailySales, "en");
  v.rows.leads[1].next = "2026-12-23";
  v.rows.leads[0].amount = "";
  v.rows.leads[4].name = "";
  assert.deepEqual(Object.keys(templateErrors(dailySales, v)).sort(), ["leads.0.amount", "leads.1.next", "leads.4.name"]);
});
test("the month sheet has the day in its own line", () => {
  const [month] = dailySales.excel!(dataOf(dailySales, sampleValues(dailySales, "en"), "en"), "en");
  assert.equal((month.rows[4 + 22][4] as { v: number }).v, 28100);
  assert.equal(month.rows.length, 36);
});
