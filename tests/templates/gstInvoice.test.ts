import assert from "node:assert/strict";
import { test } from "node:test";
import { gstInvoice, invoiceTotals } from "../../components/templates/defs/gstInvoice";
import { templateErrors } from "../../lib/templates/check";
import { dataOf, sampleValues, type Values } from "../../lib/templates/model";
import { checkTemplate, textOf } from "./helpers";

const make = (edit: (v: Values) => void = () => {}) => {
  const v = sampleValues(gstInvoice, "en");
  edit(v);
  const d = dataOf(gstInvoice, v, "en");
  return { v, t: invoiceTotals(d), text: textOf(gstInvoice.build(d, "en")) };
};

test("papers and files are complete", () => checkTemplate(gstInvoice));
test("same state: CGST and SGST", () => {
  const { t, text } = make();
  assert.deepEqual([t.taxable, t.cgst, t.sgst, t.igst, t.round, t.total], [15760, 1418.4, 1418.4, 0, 0.2, 18597]);
  assert.ok(text.includes("eighteen thousand five hundred ninety-seven") && text.includes("TAX INVOICE"));
});
test("another state: IGST", () => {
  const { t, text } = make((v) => (v.fields.place = "29"));
  assert.deepEqual([t.cgst, t.igst, t.total], [0, 2836.8, 18597]);
  assert.ok(text.includes("Karnataka (29)"));
});
test("different rates are added separately", () => {
  const { t } = make((v) => (v.rows.items[2].gst = "5"));
  assert.deepEqual(t.byRate.map((r) => [r.rate, r.taxable]), [[5, 3500], [18, 12260]]);
});
test("reverse charge, composition and no registration add no tax", () => {
  for (const [key, value, words] of [["reverse", "yes", "payable under reverse charge"], ["kind", "composition", "not eligible to collect tax"], ["kind", "none", "not registered under GST"]]) {
    const { t, text } = make((v) => { v.fields[key] = value; if (value === "none") v.fields.gstin = ""; });
    assert.equal(t.total, 15760);
    assert.ok(text.includes(words));
  }
});
test("a union territory shows UTGST", () => assert.ok(make((v) => Object.assign(v.fields, { state: "04", place: "04", gstin: "" })).text.includes("UTGST")));
test("wrong details are caught", () => {
  const { v } = make((x) => { Object.assign(x.fields, { gstin: "27AAPFU0939F1ZV", state: "29", number: "A#1" }); x.rows.items[0].hsn = "94"; });
  assert.deepEqual(Object.keys(templateErrors(gstInvoice, v)).sort(), ["gstin", "items.0.hsn", "number"]);
  assert.ok(templateErrors(gstInvoice, make((x) => void Object.assign(x.fields, { gstin: "27AAPFU0939F1ZV", kind: "none" })).v).gstin);
});
