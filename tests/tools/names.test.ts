import assert from "node:assert/strict";
import { test } from "node:test";
import { FEELINGS, PAGE, TRADES, WORDS, allNames, checkNames, namesOnPage, type NameValues } from "../../lib/tools/names";

const base: NameValues = { trade: "kirana", feeling: "traditional", own: "", place: "" };
const each = TRADES.flatMap((t) => FEELINGS.map((f) => ({ ...base, trade: t.id, feeling: f.id })));

test("every trade and feeling gives at least 24 different names", () => {
  for (const v of each) {
    const names = allNames(v);
    assert.ok(names.length >= 24, `${v.trade} ${v.feeling}: ${names.length}`);
    assert.equal(new Set(names.map((n) => n.dev)).size, names.length);
    assert.equal(new Set(names.map((n) => n.rom)).size, names.length);
    assert.equal(new Set(names.map((n) => n.id)).size, names.length);
  }
});
test("no word is used twice, and spellings stay in their script", () => {
  const words = Object.values(WORDS).flat();
  assert.equal(new Set(words.map((x) => x.dev)).size, words.length);
  assert.equal(new Set(words.map((x) => x.rom)).size, words.length);
  for (const v of each) for (const n of allNames(v)) {
    assert.match(n.rom!, /^[A-Za-z]+( [A-Za-z]+)+$/);
    assert.match(n.dev!, /^[\u0900-\u097f]+( [\u0900-\u097f]+)+$/);
    const parts = n.rom!.split(" ");
    assert.equal(new Set(parts).size, parts.length, n.rom);
  }
});
test("well-known brand names do not come out", () => {
  const text = each.flatMap(allNames).map((n) => n.rom).join("|");
  for (const brand of ["Vijay Electronics", "Gokul", "Sahyadri Farms", "Sahyadri Clinic", "Vaibhav Jewellers", "Tanishq", "Amul", "Ashirwad"]) assert.ok(!text.includes(brand), brand);
});
test("the same answers give the same names, and pages wrap", () => {
  assert.deepEqual(namesOnPage(base, 1), namesOnPage(base, 1));
  const { pages, total } = namesOnPage(base, 0);
  assert.deepEqual(namesOnPage(base, pages).names, namesOnPage(base, 0).names);
  assert.equal(Array.from({ length: pages }, (_, i) => namesOnPage(base, i).names).flat().length, total);
  assert.equal(namesOnPage(base, 0).names.length, PAGE);
});
test("your own word and place keep the script you typed", () => {
  const latin = allNames({ ...base, own: "  Patil ", place: "Wakad" });
  assert.equal(latin[0].rom, "Patil Kirana Stores, Wakad");
  assert.equal(latin[0].dev, undefined);
  assert.ok(!latin.at(-1)!.dev!.includes("Wakad"));
  const marathi = allNames({ ...base, own: "पाटील", place: "वाकड" });
  assert.equal(marathi[0].dev, "पाटील किराणा स्टोअर्स, वाकड");
  assert.equal(marathi[0].rom, undefined);
  assert.equal(new Set(marathi.map((n) => n.id)).size, marathi.length);
});
test("wrong words are caught", () => {
  for (const bad of ["a", "Patil1", "पाटील Patil", "<b>", "abcdefghijklmnopqrstu", "१२"]) assert.ok(checkNames({ ...base, own: bad }).own, bad);
  assert.deepEqual(checkNames({ ...base, own: "कुलकर्णी", place: "Pimpri Chinchwad" }), {});
  assert.match(checkNames({ ...base, own: "a" }, "mr").own!, /अक्षरे/);
});
