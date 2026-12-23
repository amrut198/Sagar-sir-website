import assert from "node:assert/strict";
import { test } from "node:test";
import { businesses, calculateFssai, checkFssai, type Business, type FssaiValues } from "../../lib/tools/fssai";

const v = (business: Business, turnover: number, more: Partial<FssaiValues> = {}): FssaiValues => ({ business, turnover: String(turnover), premises: "1", states: "one", years: "1", ...more });
const level = (b: Business, t: number) => { const r = calculateFssai(v(b, t)); return `${r.kind} ${r.fee}`; };
const REG = 15_000_000, STATE = 500_000_000;

test("standard businesses: both limits are inclusive", () => {
  for (const b of ["baker", "restaurant", "cloud", "kirana", "wholesale", "storage", "transport", "factory", "dairy"] as const) {
    assert.equal(level(b, 0), "registration 100", b);
    assert.equal(level(b, REG), "registration 100", b);
    assert.equal(level(b, REG + 1), "state 5000", b);
    assert.equal(level(b, STATE), "state 5000", b);
    assert.equal(level(b, STATE + 1), "central 7500", b);
  }
});
test("mills, dhabas, home kitchens and canteens never reach central", () => {
  for (const b of ["home", "dhaba", "canteen", "mill", "hotel"] as const) {
    assert.equal(level(b, REG), "registration 100", b);
    assert.equal(level(b, REG + 1), "state 5000", b);
    assert.equal(level(b, STATE + 1), "state 5000", b);
  }
});
test("a caterer has no registration", () => {
  assert.equal(level("caterer", 0), "state 5000");
  assert.equal(level("caterer", STATE), "state 5000");
  assert.equal(level("caterer", STATE + 1), "central 7500");
});
test("central at any turnover", () => {
  for (const b of ["supplement", "importer", "exporter", "online", "hotel5", "airport"] as const) assert.equal(level(b, 0), "central 7500", b);
});
test("railway, hawker and tea shop fees", () => {
  assert.equal(level("railway", REG), "registration 100");
  assert.equal(level("railway", REG + 1), "central 2000");
  assert.equal(level("hawker", REG), "registration 0");
  assert.equal(level("petty", REG), "registration 100");
  assert.ok(checkFssai(v("petty", REG + 1)).turnover);
  assert.ok(checkFssai(v("hawker", REG + 1)).turnover);
  assert.deepEqual(checkFssai(v("hawker", REG)), {});
});
test("premises, years and the head office add up", () => {
  const r = calculateFssai(v("restaurant", 20_000_000, { premises: "3", years: "5", states: "more" }));
  assert.equal(r.yearly, 3 * 5000 + 7500);
  assert.equal(r.total, 112_500);
});
test("wrong input is caught", () => {
  assert.deepEqual(Object.keys(checkFssai(v("home", 0, { turnover: "x", premises: "0", years: "2.5" }))).sort(), ["premises", "turnover", "years"]);
  assert.match(checkFssai(v("home", 1, { states: "more" })).premises!, /at least 2/);
  assert.ok(checkFssai(v("home", -1)).turnover);
  assert.ok(checkFssai(v("home", 1, { years: "11" })).years);
});
test("every business gives a reason and documents", () => {
  for (const b of Object.keys(businesses) as Business[]) for (const t of [0, REG + 1, STATE + 1]) {
    const r = calculateFssai(v(b, t));
    assert.ok(r.reason && r.documents.length >= 3);
  }
  assert.ok(calculateFssai(v("importer", 1)).documents.some((d) => d.includes("IEC")));
});
