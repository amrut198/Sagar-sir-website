import assert from "node:assert/strict";
import { test } from "node:test";
import { findPrivate } from "../../lib/ai/privacy";
import { buildRequest, checkRequest, jobs, sampleOf, type RequestValues } from "../../lib/ai/request";

const base = (id: string): RequestValues => ({ ...sampleOf(id), language: "Simple Marathi", style: "Friendly" });
test("every sample is valid, has no private details and makes a full request", () => {
  for (const j of jobs) {
    const v = base(j.id);
    assert.deepEqual(checkRequest(v), {}, j.id);
    assert.deepEqual(findPrivate(v.details), [], j.id);
    const text = buildRequest(v);
    for (const part of [`I run ${j.who}.`, j.ask, j.details, "Marathi", `under ${j.words} words`, "ask me before"]) assert.ok(text.includes(part), `${j.id}: ${part}`);
    assert.doesNotMatch(text, /undefined|—/);
  }
});
test("wrong input is caught", () => {
  assert.deepEqual(Object.keys(checkRequest({ ...base("faq"), who: "a", details: "short", words: "9" })), ["who", "details", "words"]);
  for (const words of ["", "abc", "12.5", "5000", "-20"]) assert.ok(checkRequest({ ...base("faq"), words }).words, words);
});
