import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateCmegp, checkCmegp, type CmegpValues } from "../../lib/tools/cmegp";

const base: CmegpValues = { unit: "manufacturing", area: "rural", category: "special", cost: "1000000", working: "250000", rate: "11", years: "7", age: "yes", classEight: "yes", isNew: "yes" };

test("maximum subsidy matches every row of the government table", () => {
  const rows = [
    ["service", "special", 500000, 700000], ["manufacturing", "special", 1250000, 1750000],
    ["service", "general", 300000, 500000], ["manufacturing", "general", 750000, 1250000],
  ] as const;
  for (const [unit, category, urban, rural] of rows) {
    const cost = unit === "service" ? "5000000" : "10000000";
    assert.equal(calculateCmegp({ ...base, unit, category, cost, area: "urban" }).subsidy, urban);
    assert.equal(calculateCmegp({ ...base, unit, category, cost, area: "rural" }).subsidy, rural);
  }
});
test("shares add up", () => {
  const r = calculateCmegp(base);
  assert.deepEqual([r.own, r.loan, r.subsidy, r.repay], [50000, 950000, 350000, 600000]);
  assert.ok(r.lowEmi < r.fullEmi);
  assert.ok(r.leftAfterThreeYears > 0 && r.leftAfterThreeYears < 600000);
});
test("without interest, three years of instalments and the subsidy are taken off the loan", () => {
  const r = calculateCmegp({ ...base, rate: "0", years: "7" });
  assert.ok(Math.abs(r.leftAfterThreeYears - (950000 - (950000 * 36) / 84 - 350000)) < 0.01);
  assert.equal(calculateCmegp({ ...base, years: "3" }).leftAfterThreeYears, 0);
});
test("limits and input errors", () => {
  assert.deepEqual(checkCmegp(base), {});
  assert.ok(checkCmegp({ ...base, unit: "service", cost: "5000001" }).cost);
  assert.equal(checkCmegp({ ...base, cost: "10000000" }).cost, undefined);
  assert.ok(checkCmegp({ ...base, working: "1000000" }).working);
  assert.ok(checkCmegp({ ...base, years: "2" }).years);
  assert.ok(checkCmegp({ ...base, rate: "abc" }).rate);
});
test("eligibility messages", () => {
  assert.equal(calculateCmegp({ ...base, classEight: "no" }).problems.length, 0);
  assert.equal(calculateCmegp({ ...base, classEight: "no", cost: "1000001" }).problems.length, 1);
  assert.equal(calculateCmegp({ ...base, age: "no", isNew: "no" }).problems.length, 2);
  assert.equal(calculateCmegp({ ...base, working: "400000" }).warnings.length, 0);
  assert.equal(calculateCmegp({ ...base, working: "400001" }).warnings.length, 1);
});
