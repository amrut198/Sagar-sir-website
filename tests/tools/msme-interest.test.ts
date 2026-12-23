import assert from "node:assert/strict";
import { test } from "node:test";
import { isoDate, parseDate } from "../../lib/tools/core";
import { bankRateOn, calculateMsme, checkMsme, type MsmeValues } from "../../lib/tools/msme-interest";

const base: MsmeValues = { amount: "100000", accepted: "2026-01-01", agreement: "no", days: "", until: "2026-07-16" };

test("bank rate on the day it changes", () => {
  assert.equal(bankRateOn(parseDate("2026-12-03")), 5.75);
  assert.equal(bankRateOn(parseDate("2026-12-04")), 6.25);
});
test("15 days without an agreement, 45 at most with one", () => {
  assert.equal(isoDate(calculateMsme(base).due), "2026-01-16");
  const long = calculateMsme({ ...base, agreement: "yes", days: "90" });
  assert.equal(isoDate(long.due), "2026-02-15");
  assert.ok(long.capped);
});
test("six full months at 16.5% compound monthly", () => {
  const r = calculateMsme(base);
  assert.equal(r.months.length, 6);
  assert.ok(Math.abs(r.total - 100000 * (1 + 0.165 / 12) ** 6) < 0.01);
});
test("no interest on the due date, one day on the next", () => {
  assert.equal(calculateMsme({ ...base, until: "2026-01-16" }).interest, 0);
  const one = calculateMsme({ ...base, until: "2026-01-17" });
  assert.equal(one.lateDays, 1);
  assert.ok(Math.abs(one.interest - 1375 / 31) < 0.001);
});
test("a rate change splits the month", () => {
  const r = calculateMsme({ ...base, accepted: "2026-11-05", until: "2026-12-20" });
  const expected = (100000 / 1200) * ((13 * 17.25 + 17 * 18.75) / 30);
  assert.ok(Math.abs(r.months[0].interest - expected) < 0.01);
});
test("wrong input is caught", () => {
  assert.deepEqual(Object.keys(checkMsme({ ...base, amount: "abc", until: "2025-01-01" })).sort(), ["amount", "until"]);
  assert.deepEqual(checkMsme(base), {});
  assert.ok(checkMsme({ ...base, agreement: "yes" }).days);
});
