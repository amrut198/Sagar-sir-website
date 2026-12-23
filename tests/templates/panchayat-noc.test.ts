import assert from "node:assert/strict";
import { test } from "node:test";
import { panchayatNoc } from "../../components/templates/defs/panchayat-noc";
import { templateErrors } from "../../lib/templates/check";
import { dataOf, sampleValues } from "../../lib/templates/model";
import { checkTemplate, textOf } from "./helpers";

test("papers and files are complete", () => checkTemplate(panchayatNoc));
test("the owner’s consent appears only when the place is not the applicant’s", () => {
  const v = sampleValues(panchayatNoc, "en");
  const text = () => textOf(panchayatNoc.build(dataOf(panchayatNoc, v, "en"), "en"));
  assert.ok(text().includes("Dattatray Shankar More"));
  v.fields.owner = "own";
  assert.ok(!text().includes("Dattatray Shankar More"));
});
test("a rented place needs the owner’s name, and the applicant is an adult", () => {
  const v = sampleValues(panchayatNoc, "en");
  v.fields.landlord = "";
  v.fields.age = "15";
  assert.deepEqual(Object.keys(templateErrors(panchayatNoc, v)).sort(), ["age", "landlord"]);
});
test("the Marathi paper has no English labels left", () => {
  const v = sampleValues(panchayatNoc, "mr");
  assert.doesNotMatch(textOf(panchayatNoc.build(dataOf(panchayatNoc, v, "mr"), "mr").map((b) => ({ ...b, t: "gap" }))).replace(/"[a-zA-Z]+":/g, "").replace(/"(gap|right|left)"|true/g, ""), /[a-z]{3,}/);
});
