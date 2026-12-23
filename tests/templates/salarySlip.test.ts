import assert from "node:assert/strict";
import { test } from "node:test";
import { professionalTax, salaryOf, salarySlip } from "../../components/templates/defs/salarySlip";
import { templateErrors } from "../../lib/templates/check";
import { dataOf, sampleValues, type Values } from "../../lib/templates/model";
import { checkTemplate, textOf } from "./helpers";

const make = (edit: (v: Values) => void = () => {}) => {
  const v = sampleValues(salarySlip, "en");
  edit(v);
  return { v, s: salaryOf(dataOf(salarySlip, v, "en")) };
};

test("papers and files are complete", () => checkTemplate(salarySlip));
test("the sample month", () => {
  const { s, v } = make();
  assert.deepEqual(s, { basic: 11226, da: 2806, hra: 2806, other: 935, overtime: 1140, gross: 18913, pf: 1684, esi: 142, pt: 200, advance: 1000, less: 0, cut: 3026, net: 15887 });
  assert.ok(textOf(salarySlip.build(dataOf(salarySlip, v, "en"), "en")).includes("fifteen thousand eight hundred eighty-seven"));
});
test("PF stops at the limit unless the full pay is chosen", () => {
  const big = (pf: string) => make((v) => Object.assign(v.fields, { basic: "40000", da: "0", paid: "31", pf, esi: "no" })).s.pf;
  assert.deepEqual([big("limit"), big("full"), big("none")], [3000, 4800, 0]);
});
test("professional tax slabs", () => {
  assert.deepEqual([7500, 7501, 10000, 10001].map((n) => professionalTax(n, "men", 5)), [0, 175, 175, 200]);
  assert.deepEqual([25000, 25001].map((n) => professionalTax(n, "women", 5)), [0, 200]);
  assert.equal(professionalTax(30000, "women", 2), 300);
  assert.equal(professionalTax(30000, "none", 2), 0);
});
test("wrong details are caught", () => {
  assert.ok(templateErrors(salarySlip, make((v) => (v.fields.paid = "32")).v).paid);
  assert.ok(templateErrors(salarySlip, make((v) => Object.assign(v.fields, { days: "26" })).v).paid);
  assert.ok(templateErrors(salarySlip, make((v) => (v.fields.advance = "9000")).v).advance);
  assert.ok(templateErrors(salarySlip, make((v) => (v.fields.uan = "123")).v).uan);
});
