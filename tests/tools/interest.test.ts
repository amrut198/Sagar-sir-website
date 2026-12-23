import assert from "node:assert/strict";
import { test } from "node:test";
import { parseDate } from "../../lib/tools/core";
import { calculateInterest, checkInterest, monthsBetween, type InterestValues } from "../../lib/tools/interest";

const base: InterestValues = { principal: "100000", unit: "per100", rate: "2", from: "2026-01-01", to: "2027-01-01", type: "simple", rest: "monthly", count: "months", date1: "", paid1: "", date2: "", paid2: "", date3: "", paid3: "" };
const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 0.01, `${a} is not ${b}`);

test("₹2 on ₹100 a month is 24% a year", () => {
  const r = calculateInterest(base);
  near(r.interest, 24000);
  near(r.yearly, 24);
  near(calculateInterest({ ...base, unit: "yearly", rate: "24" }).interest, 24000);
});
test("compound with monthly and yearly rests", () => {
  near(calculateInterest({ ...base, type: "compound" }).total, 100000 * 1.02 ** 12);
  near(calculateInterest({ ...base, type: "compound", rest: "yearly", to: "2028-01-01" }).total, 100000 * 1.24 ** 2);
  near(calculateInterest({ ...base, type: "compound", rest: "yearly", to: "2027-07-01" }).total, 100000 * 1.24 * 1.12);
});
test("part months are days ÷ 30, or real days ÷ 365", () => {
  near(calculateInterest({ ...base, to: "2026-02-16" }).interest, 3000);
  near(calculateInterest({ ...base, count: "actual", to: "2026-04-01" }).interest, (24000 * 90) / 365);
  assert.equal(monthsBetween(parseDate("2026-01-01"), parseDate("2026-01-31"), "months"), 1);
  assert.equal(monthsBetween(parseDate("2026-01-31"), parseDate("2026-02-28"), "months"), 1);
});
test("a payment covers interest first, then the principal", () => {
  const r = calculateInterest({ ...base, date1: "2026-07-01", paid1: "32000" });
  near(r.steps[0].closing, 80000);
  near(r.interest, 12000 + 9600);
  near(r.left, 89600);
  near(r.total - r.paid, r.left);
});
test("a small payment does not turn unpaid interest into principal", () => {
  const r = calculateInterest({ ...base, date1: "2026-07-01", paid1: "5000" });
  near(r.interest, 24000);
  near(r.left, 119000);
});
test("payments work in any order and on the last day", () => {
  const a = calculateInterest({ ...base, date1: "2026-10-01", paid1: "10000", date2: "2026-04-01", paid2: "10000" });
  const b = calculateInterest({ ...base, date1: "2026-04-01", paid1: "10000", date2: "2026-10-01", paid2: "10000" });
  near(a.left, b.left);
  near(calculateInterest({ ...base, date1: "2027-01-01", paid1: "124000" }).left, 0);
});
test("the same day gives no interest", () => assert.equal(calculateInterest({ ...base, to: base.from }).interest, 0));
test("wrong input is caught in both languages", () => {
  assert.deepEqual(checkInterest(base), {});
  assert.deepEqual(Object.keys(checkInterest({ ...base, rate: "", to: "2025-01-01" })).sort(), ["rate", "to"]);
  assert.ok(checkInterest({ ...base, date1: "2026-05-01" }).paid1);
  assert.ok(checkInterest({ ...base, paid2: "500" }).date2);
  assert.ok(checkInterest({ ...base, date1: "2028-01-01", paid1: "500" }).date1);
  assert.match(checkInterest({ ...base, date1: "2026-02-01", paid1: "200000" }).paid1!, /₹1,02,000/);
  assert.match(checkInterest({ ...base, principal: "abc" }, "mr").principal!, /आकडा/);
});
