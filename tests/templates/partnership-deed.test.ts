import assert from "node:assert/strict";
import { test } from "node:test";
import { partnershipDeed } from "../../components/templates/defs/partnership-deed";
import { templateErrors } from "../../lib/templates/check";
import { dataOf, sampleValues } from "../../lib/templates/model";
import { checkTemplate, textOf } from "./helpers";

test("papers and files are complete", () => checkTemplate(partnershipDeed));
test("shares must make 100", () => {
  const v = sampleValues(partnershipDeed, "en");
  v.rows.partners[2].share = "25";
  assert.match(templateErrors(partnershipDeed, v)["partners.2.share"], /105%/);
  v.rows.partners = [{ ...v.rows.partners[0], share: "33.33" }, { ...v.rows.partners[1], share: "33.33" }, { ...v.rows.partners[2], share: "33.34" }];
  assert.deepEqual(templateErrors(partnershipDeed, v), {});
});
test("one partner or a minor is not accepted", () => {
  const v = sampleValues(partnershipDeed, "en");
  v.rows.partners = [{ ...v.rows.partners[0], age: "17" }];
  const errors = templateErrors(partnershipDeed, v);
  assert.ok(errors["partners.0.name"] && errors["partners.0.age"]);
});
test("interest is optional and stays within 12%", () => {
  const v = sampleValues(partnershipDeed, "en");
  v.fields.interest = "15";
  assert.ok(templateErrors(partnershipDeed, v).interest);
  v.fields.interest = "";
  assert.ok(textOf(partnershipDeed.build(dataOf(partnershipDeed, v, "en"), "en")).includes("will not pay interest"));
});
