import assert from "node:assert/strict";
import { test } from "node:test";
import { businessCanvas } from "../../components/templates/defs/business-canvas";
import { templateErrors } from "../../lib/templates/check";
import { dataOf, sampleValues } from "../../lib/templates/model";
import { checkTemplate, textOf } from "./helpers";

test("papers and files are complete", () => checkTemplate(businessCanvas));
test("all nine boxes and the credit line are on the paper", () => {
  const text = textOf(businessCanvas.build(dataOf(businessCanvas, sampleValues(businessCanvas, "en"), "en"), "en"));
  for (const label of ["Key partners", "Key activities", "Key resources", "Value proposition", "Customer relationships", "Channels", "Customer segment", "Cost structure", "Revenue streams", "CC BY-SA 3.0"]) assert.ok(text.includes(label), label);
});
test("a box stays short enough for one page", () => {
  const v = sampleValues(businessCanvas, "en");
  v.fields.value = "x".repeat(171);
  assert.ok(templateErrors(businessCanvas, v).value);
});
