import assert from "node:assert/strict";
import { test } from "node:test";
import { offerLetter } from "../../components/templates/defs/offer-letter";
import { templateErrors } from "../../lib/templates/check";
import { dataOf, sampleValues } from "../../lib/templates/model";
import { checkTemplate, textOf } from "./helpers";

test("papers and files are complete", () => checkTemplate(offerLetter));
test("monthly and yearly pay", () => {
  const text = textOf(offerLetter.build(dataOf(offerLetter, sampleValues(offerLetter, "en"), "en"), "en"));
  assert.ok(text.includes("₹17,000") && text.includes("₹2,04,000") && text.includes("Rupees seventeen thousand only"));
});
test("dates must be in order", () => {
  const v = sampleValues(offerLetter, "en");
  v.fields.reply = "2027-02-01";
  assert.ok(templateErrors(offerLetter, v).reply);
  v.fields.joining = "2026-12-01";
  assert.ok(templateErrors(offerLetter, v).joining);
});
test("the second page can be left out", () => {
  const v = sampleValues(offerLetter, "en");
  v.fields.extra = "no";
  assert.ok(!textOf(offerLetter.build(dataOf(offerLetter, v, "en"), "en")).includes("LIN"));
});
