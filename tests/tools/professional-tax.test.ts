import assert from "node:assert/strict";
import { test } from "node:test";
import { isoDate } from "../../lib/tools/core";
import { calculatePt, checkPt, ptDueDate, type PtValues } from "../../lib/tools/professional-tax";

const base: PtValues = { kind: "monthly", tax: "10000", month: "m04", year: "y2026", start: "f2025", enrolled: "yes", dueMode: "rule", ownDue: "", paid: "2026-05-15", filed: "2026-05-15" };
const due = (v: Partial<PtValues>) => isoDate(ptDueDate({ ...base, ...v }));
const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 0.001, `${a} and ${b}`);

test("due dates under the old and the new rule", () => {
  assert.equal(due({}), "2026-05-15");
  assert.equal(due({ month: "m12" }), "2027-01-15");
  assert.equal(due({ month: "m02" }), "2026-03-15");
  assert.equal(due({ month: "m01" }), "2026-02-28");
  assert.equal(due({ month: "m04", year: "y2025" }), "2025-05-31");
  assert.equal(due({ kind: "annual" }), "2026-03-15");
  assert.equal(due({ kind: "annual", start: "f2024" }), "2025-03-31");
  assert.equal(due({ kind: "ptec" }), "2026-03-31");
});
test("paid and filed on the due date costs nothing", () => {
  const r = calculatePt(base);
  assert.equal(r.extra, 0);
  assert.equal(r.months.length, 0);
});
test("a part month counts as a full month", () => {
  for (const [paid, months, rate] of [["2026-05-16", 1, 1.25], ["2026-06-15", 1, 1.25], ["2026-06-16", 2, 2.75], ["2026-08-15", 3, 4.25], ["2026-09-01", 4, 6.25], ["2026-10-15", 5, 8.25]] as const) {
    const r = calculatePt({ ...base, paid });
    assert.equal(r.months.length, months, paid);
    near(r.rate, rate);
    near(r.interest, 100 * rate);
  }
});
test("late return fee changes after 30 days", () => {
  assert.equal(calculatePt({ ...base, filed: "2026-05-16" }).fee, 200);
  assert.equal(calculatePt({ ...base, filed: "2026-06-14" }).fee, 200);
  assert.equal(calculatePt({ ...base, filed: "2026-06-15" }).fee, 1000);
  assert.equal(calculatePt({ ...base, kind: "ptec", tax: "2500", filed: "", paid: "2026-09-30" }).fee, 0);
});
test("late enrolment is a flat rate from 1 July", () => {
  const r = calculatePt({ ...base, kind: "ptec", tax: "2500", enrolled: "no", paid: "2026-03-31" });
  assert.equal(isoDate(r.months[0].from), "2025-07-01");
  assert.equal(r.months.length, 9);
  near(r.interest, 281.25);
});
test("own due date and wrong input", () => {
  assert.equal(isoDate(calculatePt({ ...base, dueMode: "own", ownDue: "2026-05-31" }).due), "2026-05-31");
  assert.deepEqual(checkPt(base), {});
  assert.deepEqual(Object.keys(checkPt({ ...base, tax: "x", dueMode: "own", filed: "" })).sort(), ["filed", "ownDue", "tax"]);
  assert.match(checkPt({ ...base, kind: "ptec", tax: "3000" }).tax!, /2,500/);
  assert.equal(checkPt({ ...base, tax: "0" }).tax, undefined);
});
