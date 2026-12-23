import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateMeesho, checkMeesho, type MeeshoValues } from "../../lib/tools/meesho";

const v: MeeshoValues = { registered: "yes", gstRate: "r5", price: "420", cost: "160", packing: "12", shipping: "65", returnFee: "150", rtoFee: "0", commission: "0", ads: "8", returns: "12", rto: "10", resale: "80", orders: "300", target: "40" };
const close = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-6, `${a} is not ${b}`);

test("registered: GST on the sale and on fees is not income or cost", () => {
  const r = calculateMeesho(v);
  close(r.base, 400);
  close(r.outputGst, 20);
  close(r.delivered, 400 - 160 - 12 - 65 - 8);
  close(r.returnLoss, 65 + 150 + 12 + 32 + 8);
  close(r.rtoLoss, 12 + 32 + 8);
  close(r.perOrder, 0.78 * 155 - 0.12 * 267 - 0.1 * 52);
  close(r.monthly, r.perOrder * 300);
  close(r.heldBack, 400 * 0.006);
  close(r.payout, 420 - 65 * 1.18 - 2.4);
});
test("without a GST number: no GST in the price, but 18% on fees is a cost and no TCS", () => {
  const r = calculateMeesho({ ...v, registered: "no" });
  close(r.outputGst, 0);
  close(r.delivered, 420 - 160 - 12 - (65 + 8) * 1.18);
  close(r.heldBack, 0.42);
});
test("commission is charged on delivered orders", () => {
  close(calculateMeesho({ ...v, commission: "10" }).delivered, 155 - 42);
});
test("the lowest safe price gives exactly the target", () => {
  for (const change of [{}, { registered: "no" as const }, { commission: "8", gstRate: "r18" as const }]) {
    const values = { ...v, ...change };
    const price = calculateMeesho(values).safePrice!;
    close(calculateMeesho({ ...values, price: String(price) }).perOrder, 40);
  }
});
test("profit is zero at the highest return rate", () => {
  const r = calculateMeesho(v);
  close(calculateMeesho({ ...v, returns: String(r.highestReturns! * 100) }).perOrder, 0);
  assert.equal(calculateMeesho({ ...v, price: "200" }).highestReturns, null);
});
test("wrong input is caught", () => {
  assert.deepEqual(checkMeesho(v), {});
  assert.ok(checkMeesho({ ...v, returns: "60", rto: "40" }).rto);
  assert.deepEqual(Object.keys(checkMeesho({ ...v, price: "0", orders: "2.5", resale: "101" })).sort(), ["orders", "price", "resale"]);
});
