import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateDairy, calculateGoats, checkDairy, checkGoats, sampleDairy, sampleGoats } from "../../lib/tools/livestock";

const near = (a: number, b: number, by = 0.01) => assert.ok(Math.abs(a - b) < by, `${a} is not ${b}`);

test("samples are valid", () => {
  assert.deepEqual(checkDairy(sampleDairy), {});
  assert.deepEqual(checkGoats(sampleGoats), {});
});
test("dairy month", () => {
  const r = calculateDairy(sampleDairy);
  assert.equal(r.litres, 1080);
  assert.equal(r.income, 45360);
  assert.equal(r.costs, 30600);
  assert.equal(r.profit, 14760);
  near(r.emi, 6522.73);
  near(r.breakEven * r.litres, r.costs + r.emi);
  near(r.bad, 45360 * 0.72 - 30600 - r.emi);
  near(r.recover!, 300000 / r.left);
});
test("goat year", () => {
  const r = calculateGoats(sampleGoats);
  assert.equal(r.survivors, 85);
  assert.equal(r.sold, 75);
  assert.equal(r.income, 495000);
  assert.equal(r.costs, 165000 + 81600 + 96000);
  near(r.left, 152400 - r.emi * 12);
  near(r.perFemale * 50, r.left);
});
test("subsidy only for the unit size, and only up to the scheme cost", () => {
  const five = calculateDairy({ ...sampleDairy, setup: "1300000", subsidy: "50" });
  assert.equal(five.subsidy, 567590);
  assert.equal(five.ownFirst, 1000000);
  assert.equal(five.ownFinal, 432410);
  assert.equal(calculateDairy({ ...sampleDairy, subsidy: "75" }).ownFinal, 0);
  const six = calculateDairy({ ...sampleDairy, animals: "6", subsidy: "50" });
  assert.equal(six.subsidy, 0);
  assert.ok(six.subsidyMissed);
  assert.equal(Math.round(calculateGoats({ ...sampleGoats, subsidy: "75" }).subsidy), 853916);
});
test("a loss never recovers the money, and no loan needs no rate", () => {
  assert.equal(calculateDairy({ ...sampleDairy, price: "20" }).recover, null);
  const free = { ...sampleDairy, loan: "0", rate: "", years: "" };
  assert.deepEqual(checkDairy(free), {});
  assert.equal(calculateDairy(free).emi, 0);
});
test("wrong input is caught", () => {
  assert.deepEqual(Object.keys(checkDairy({ ...sampleDairy, inMilk: "6", loan: "700000", price: "" })).sort(), ["inMilk", "loan", "price"]);
  assert.ok(checkGoats({ ...sampleGoats, keep: "85" }).keep);
  assert.ok(checkGoats({ ...sampleGoats, survival: "120" }).survival);
});
