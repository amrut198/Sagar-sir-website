import assert from "node:assert/strict";
import { test } from "node:test";
import { findPrivate, hidePrivate } from "../../lib/ai/privacy";

const kindsIn = (t: string) => findPrivate(t).map((f) => f.kind);
test("finds each kind of private detail", () => {
  const cases: [string, string][] = [
    ["Call 98765 43210", "phone"], ["+91-9876543210", "phone"], ["फोन ९८७६५४३२१०", "phone"], ["987-654-3210", "phone"],
    ["Aadhaar 2345 6789 0123", "aadhaar"], ["PAN ABCDE1234F", "pan"], ["pan abcde1234f", "pan"], ["GST 27AAPFU0939F1ZV", "gstin"],
    ["Card 4111 1111 1111 1111", "card"], ["A/c no. 123456789012", "account"], ["IFSC HDFC0001234", "ifsc"],
    ["pay sunita.p@okaxis today", "upi"], ["mail me at a.b@gmail.com", "email"], ["OTP is 482913", "secret"], ["password: Shop@123", "secret"], ["PIN 4321", "secret"],
  ];
  for (const [text, kind] of cases) assert.deepEqual(kindsIn(text), [kind], text);
});
test("leaves ordinary business text alone", () => {
  for (const t of ["₹1,20,000 for 200 shirts", "Open 8 to 9.30, order above ₹500", "Invoice 214 of 3 November 2026", "Pin code 411038", "Batch 12345678", "Shipping pin code: 411038", "5 April 2027 to 30 June 2027", "pinned the opinion", "Mon 120, Tue 80, Wed 150"]) assert.deepEqual(kindsIn(t), [], t);
});
test("hides only the private part", () => {
  assert.equal(hidePrivate("Customer A, 98765 43210, wants 2 kg. UPI raj@ybl"), "Customer A, [phone number], wants 2 kg. UPI [UPI ID]");
  assert.equal(hidePrivate("OTP is 482913, thanks"), "OTP is [code removed], thanks");
  assert.equal(hidePrivate("nothing here"), "nothing here");
});
