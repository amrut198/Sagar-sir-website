import assert from "node:assert/strict";
import { test } from "node:test";
import { fieldError, validGstin } from "../../lib/templates/check";
import { rupeesInWords } from "../../lib/templates/words";

test("GST number: the last character must fit", () => {
  assert.ok(validGstin("27AAPFU0939F1ZV"));
  assert.ok(!validGstin("27AAPFU0939F1ZW"));
  assert.ok(!validGstin("27AAPFU0939F1Z"));
});
test("empty fields are allowed, wrong ones are not", () => {
  const f = { key: "x", label: "the phone", sample: "" };
  assert.equal(fieldError({ ...f, kind: "phone" }, ""), undefined);
  assert.equal(fieldError({ ...f, kind: "phone" }, "+91 98765 43210"), undefined);
  assert.ok(fieldError({ ...f, kind: "phone" }, "12345"));
  assert.ok(fieldError({ ...f, kind: "number" }, "-4"));
  assert.ok(fieldError({ ...f, kind: "email" }, "a@b"));
  assert.ok(fieldError(f, "x".repeat(91)));
});
test("amounts in words", () => {
  assert.equal(rupeesInWords(12500.5), "Rupees twelve thousand five hundred and fifty paise only");
  assert.equal(rupeesInWords(10250000), "Rupees one crore two lakh fifty thousand only");
  assert.equal(rupeesInWords(0), "Rupees zero only");
  assert.equal(rupeesInWords(17900, "mr"), "सतरा हजार नऊशे रुपये फक्त");
  assert.equal(rupeesInWords(100, "mr"), "शंभर रुपये फक्त");
  assert.equal(rupeesInWords(1199, "mr"), "एक हजार एकशे नव्याण्णव रुपये फक्त");
});
