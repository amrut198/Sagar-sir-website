import assert from "node:assert/strict";
import { test } from "node:test";
import { quotation } from "../../components/templates/defs/quotation";
import { templateErrors } from "../../lib/templates/check";
import { dataOf, sampleValues } from "../../lib/templates/model";
import { checkTemplate, textOf } from "./helpers";

test("papers and files are complete", () => checkTemplate(quotation));
test("totals with GST", () => {
  const v = sampleValues(quotation, "en");
  v.fields.tax = "18";
  const text = textOf(quotation.build(dataOf(quotation, v, "en"), "en"));
  assert.ok(text.includes("₹17,900.00") && text.includes("₹3,222.00") && text.includes("₹21,122.00"));
  assert.ok(text.includes("twenty-one thousand one hundred twenty-two"));
});
test("the validity date cannot be before the quotation date", () => {
  const v = sampleValues(quotation, "en");
  v.fields.valid = "2026-12-01";
  assert.ok(templateErrors(quotation, v).valid);
});
