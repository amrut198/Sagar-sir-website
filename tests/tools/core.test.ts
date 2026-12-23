import assert from "node:assert/strict";
import { test } from "node:test";
import { addMonths, dateError, emi, isoDate, numberError, parseDate, parseNumber, rupees } from "../../lib/tools/core";

test("numbers with commas, a rupee sign or Marathi digits are read", () => {
  assert.equal(parseNumber("₹1,20,000"), 120000);
  assert.equal(parseNumber(" १२.५ "), 12.5);
  for (const bad of ["", "12a", "1.2.3", "1e5", "--4", "."]) assert.ok(Number.isNaN(parseNumber(bad)), bad);
});
test("limits give a message", () => {
  assert.equal(numberError("", "the price"), "Enter the price.");
  assert.equal(numberError("", "the price", { optional: true }), undefined);
  assert.match(numberError("-1", "x")!, /0 or more/);
  assert.match(numberError("2.5", "x", { integer: true })!, /whole/);
  assert.match(numberError("200000", "x", { max: 100000, money: true })!, /₹1,00,000/);
  assert.equal(numberError("0", "x"), undefined);
});
test("dates that do not exist are rejected", () => {
  assert.ok(Number.isNaN(parseDate("2026-02-30")));
  assert.equal(dateError("2026-02-28", "a date"), undefined);
  assert.match(dateError("1999-01-01", "a date")!, /or later/);
});
test("months keep the last day", () => {
  assert.equal(isoDate(addMonths(parseDate("2026-01-31"), 1)), "2026-02-28");
  assert.equal(isoDate(addMonths(parseDate("2026-01-31"), 2)), "2026-03-31");
});
test("EMI and rupees", () => {
  assert.equal(Math.round(emi(1500000, 12, 60)), 33367);
  assert.equal(emi(12000, 0, 12), 1000);
  assert.equal(rupees(-1234567), "−₹12,34,567");
  assert.equal(rupees(-0.2), "₹0");
});
