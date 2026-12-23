import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateShop, checkShop, marginOnSelling, shopSample, type ShopValues } from "../../lib/tools/shop-profit";

const near = (a: number | null, b: number) => assert.ok(a !== null && Math.abs(a - b) < 0.01, `${a} is not ${b}`);

test("the sample shop", () => {
  assert.deepEqual(checkShop(shopSample), {});
  const r = calculateShop(shopSample);
  near(r.sales, 370000);
  near(r.gross, 33450);
  near(r.costs, 21500);
  near(r.net, 11950);
  near(r.afterPay, -3050);
  near(r.average, 9.0405);
  near(r.breakEven, 237817.638);
  near(r.breakEvenDay, 7927.255);
  near(r.withPay, 403736.92);
  near(r.netMoreMargin, 15650);
  near(r.netLessSales, 8605);
  assert.equal(r.best?.name, "Rice, atta, dal and oil");
  near(r.groups.reduce((s, g) => s + g.salesShare, 0), 100);
  near(r.groups.reduce((s, g) => s + g.profitShare, 0), 100);
});
test("break-even sales leave no profit", () => {
  const r = calculateShop(shopSample);
  near((r.breakEven! * r.average) / 100 - r.costs, 0);
});
test("markup on cost becomes a margin on the selling price", () => {
  near(marginOnSelling(25, "cost"), 20);
  near(marginOnSelling(25, "selling"), 25);
  const one: ShopValues = { ...shopSample, basis: "cost", on2: "no", on3: "no", on4: "no", on5: "no", sales1: "1,25,000", margin1: "25" };
  near(calculateShop(one).gross, 25000);
});
test("no margin gives no break-even", () => {
  const r = calculateShop({ ...shopSample, on2: "no", on3: "no", on4: "no", on5: "no", margin1: "0" });
  assert.equal(r.breakEven, null);
  assert.equal(r.best, null);
  assert.equal(r.net, -21500);
});
test("empty costs count as zero", () => {
  const v = { ...shopSample, rent: "", salaries: "", electricity: "", emi: "", delivery: "", wastage: "", other: "", owner: "" };
  assert.deepEqual(checkShop(v), {});
  assert.equal(calculateShop(v).costs, 0);
});
test("wrong input is caught, hidden rows are ignored", () => {
  assert.deepEqual(Object.keys(checkShop({ ...shopSample, name1: " ", margin2: "95", rent: "-5", days: "32" })).sort(), ["days", "margin2", "name1", "rent"]);
  assert.deepEqual(checkShop({ ...shopSample, basis: "cost", margin2: "95" }), {});
  assert.ok(checkShop({ ...shopSample, sales1: "0", sales2: "0", sales3: "0", sales4: "0", sales5: "0" }).sales1);
  assert.ok(checkShop({ ...shopSample, on6: "yes" }).name6);
});
