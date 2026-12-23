import assert from "node:assert/strict";
import { test } from "node:test";
import { calculatePmegp, checkPmegp, type PmegpValues } from "../../lib/tools/pmegp";

const base: PmegpValues = { unit: "new", sector: "manufacturing", area: "rural", category: "special", region: "plain", cost: "1000000", rate: "11", years: "5" };
const run = (v: Partial<PmegpValues>) => calculatePmegp({ ...base, ...v });

test("₹10 lakh rural unit, special category", () => {
  const r = run({});
  assert.deepEqual([r.own, r.bank, r.subsidy], [50000, 950000, 350000]);
});
test("the four subsidy rates and two own shares", () => {
  assert.equal(run({ category: "general", area: "urban" }).subsidyRate, 15);
  assert.equal(run({ category: "general" }).subsidyRate, 25);
  assert.equal(run({ area: "urban" }).subsidyRate, 25);
  assert.equal(run({}).subsidyRate, 35);
  assert.equal(run({ category: "general" }).own, 100000);
});
test("the subsidy stops at the project limit, the loan does not", () => {
  const r = run({ sector: "service", cost: "3000000" });
  assert.equal(r.subsidy, 700000);
  assert.equal(r.bank, 2850000);
  assert.ok(r.overLimit);
  assert.ok(!run({ cost: "5000000" }).overLimit);
});
test("second loan", () => {
  assert.equal(run({ unit: "second", cost: "10000000" }).subsidy, 1500000);
  assert.equal(run({ unit: "second", cost: "10000000", region: "hill" }).subsidy, 2000000);
  assert.equal(run({ unit: "second", sector: "service", cost: "2500000" }).subsidy, 375000);
  assert.equal(run({ unit: "second" }).ownRate, 10);
  assert.ok(checkPmegp({ ...base, unit: "second", sector: "service", cost: "2500001" }).cost);
});
test("score and class 8 change only above the limit", () => {
  assert.equal(run({}).score, 50);
  assert.ok(!run({}).needsClass8);
  assert.equal(run({ cost: "1000001" }).score, 60);
  assert.ok(run({ cost: "1000001" }).needsClass8);
  assert.ok(!run({ sector: "service", cost: "500000" }).needsClass8);
  assert.ok(run({ sector: "service", cost: "500001" }).needsClass8);
});
test("loan balance after three years", () => {
  const r = run({});
  const k = 1 + 11 / 1200;
  const expected = (r.emi * (1 - k ** -24)) / (11 / 1200);
  assert.ok(Math.abs(r.balanceAtLockIn - expected) < 0.02);
  assert.ok(Math.abs(r.balanceAfterSubsidy - (r.balanceAtLockIn - 350000)) < 0.01);
  assert.equal(run({ years: "3" }).balanceAtLockIn, 0);
});
test("wrong input is caught", () => {
  assert.deepEqual(checkPmegp(base), {});
  assert.deepEqual(Object.keys(checkPmegp({ ...base, cost: "ten", rate: "0", years: "2" })).sort(), ["cost", "rate", "years"]);
});
