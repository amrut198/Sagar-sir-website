import assert from "node:assert/strict";
import { test } from "node:test";
import { stockLines, stockRegister } from "../../components/templates/defs/stock-register";
import { templateErrors } from "../../lib/templates/check";
import { dataOf, sampleValues } from "../../lib/templates/model";
import { checkTemplate, textOf } from "./helpers";

test("papers and files are complete", () => checkTemplate(stockRegister));
test("balance, order mark, value and missing stock", () => {
  const d = dataOf(stockRegister, sampleValues(stockRegister, "en"), "en");
  const lines = stockLines(d);
  assert.deepEqual(lines.map((l) => l.balance), [26, 9, 38.5, 41, 5]);
  assert.deepEqual(lines.map((l) => l.order), [false, true, false, false, true]);
  assert.deepEqual(lines.map((l) => l.difference), [0, 0, -2.5, -1, 0]);
  const text = textOf(stockRegister.build(d, "en"));
  assert.ok(text.includes("₹8,711") && text.includes("₹136") && text.includes("Wheat flour, 5 kg; Tea powder, 250 g"));
});
test("a balance equal to the order level is an order", () => {
  const v = sampleValues(stockRegister, "en");
  v.rows.items[0].reorder = "26";
  assert.ok(stockLines(dataOf(stockRegister, v, "en"))[0].order);
});
test("more goods out than in the shop, and a repeated item, are caught", () => {
  const v = sampleValues(stockRegister, "en");
  v.rows.items[0].out = "89";
  v.rows.items[1].name = "sunflower oil, 1 litre";
  const e = templateErrors(stockRegister, v);
  assert.match(e["items.0.out"], /Only 88/);
  assert.ok(e["items.1.name"]);
  v.rows.items[0].out = "88";
  assert.equal(templateErrors(stockRegister, v)["items.0.out"], undefined);
});
test("the movement sheet adds up to the paper", () => {
  const [items, moves] = stockRegister.excel!(dataOf(stockRegister, sampleValues(stockRegister, "en"), "en"), "en");
  const val = (c: unknown) => (c as { v?: unknown }).v;
  const out = moves.rows.slice(3).filter((r) => val(r[1]) === "Sugar, loose").reduce((a, r) => a + (Number(val(r[3])) || 0), 0);
  assert.equal(out, 71.5);
  assert.equal(items.rows.length, 105);
  assert.equal(moves.rows.length, 303);
});
