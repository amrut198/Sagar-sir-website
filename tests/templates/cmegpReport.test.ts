import assert from "node:assert/strict";
import { test } from "node:test";
import { cmegpReport, cmegpScheme } from "../../components/templates/defs/cmegpReport";
import { readReport } from "../../components/templates/defs/projectReport";
import { templateErrors } from "../../lib/templates/check";
import { dataOf, sampleValues } from "../../lib/templates/model";
import { checkTemplate } from "./helpers";

test("papers and files are complete", () => checkTemplate(cmegpReport));

test("the sample follows the CMEGP rules", () => {
  const r = readReport(dataOf(cmegpReport, sampleValues(cmegpReport, "en"), "en"), cmegpScheme);
  assert.equal(r.cost, 600_000);
  assert.deepEqual([r.finance.own, r.finance.loan, r.finance.subsidy], [60_000, 540_000, 90_000]);
  assert.ok(r.years[0].dscr > 1);
  assert.ok(r.half.left < 0);
});

test("the ceiling and the working capital limit are checked", () => {
  const v = sampleValues(cmegpReport, "en");
  v.rows.machines[0].price = "6000000";
  assert.match(templateErrors(cmegpReport, v).working, /₹50,00,000/);
  v.rows.machines[0].price = "145000";
  v.fields.working = "900000";
  assert.match(templateErrors(cmegpReport, v).working, /60%/);
});
