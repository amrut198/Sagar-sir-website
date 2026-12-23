import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { checkLicence, checklist, trades, type LicenceValues, type TradeId } from "../../lib/licences/checklist";
import { paperOf, papers, stages, type PaperId } from "../../lib/licences/papers";

const base: LicenceValues = { trade: "shop", area: "city", place: "shop", owners: "one", sells: "near", packs: "no", workers: "0", sales: "1000000", opens: "" };
const get = (v: Partial<LicenceValues>, id: PaperId) => checklist({ ...base, ...v }).find((i) => i.id === id);

test("GST begins above the limit, not at it", () => {
  assert.equal(get({ sales: "4000000" }, "gst")!.status, "ask");
  assert.equal(get({ sales: "4000001" }, "gst")!.status, "need");
  assert.equal(get({ trade: "salon", sales: "20,00,000" }, "gst")!.status, "ask");
  assert.equal(get({ trade: "salon", sales: "20,00,001" }, "gst")!.status, "need");
  assert.equal(get({ sells: "states" }, "gst")!.status, "need");
  assert.equal(get({ trade: "agency", sells: "states" }, "gst")!.status, "ask");
  assert.match(get({ trade: "online", sells: "marketplace" }, "gst")!.why, /enrolment/);
});
test("worker limits: 10 for ESIC, 20 for EPF and the Shop Act certificate", () => {
  assert.equal(get({ workers: "9" }, "esic"), undefined);
  assert.ok(get({ workers: "10" }, "esic"));
  assert.equal(get({ workers: "19" }, "epf"), undefined);
  assert.match(get({ workers: "19" }, "shopAct")!.why, /intimation/);
  assert.ok(get({ workers: "20" }, "epf"));
  assert.match(get({ workers: "20" }, "shopAct")!.why, /certificate/);
});
test("food and medicines", () => {
  assert.match(get({ trade: "tiffin", sales: "15000000" }, "fssai")!.why, /₹100/);
  assert.match(get({ trade: "tiffin", sales: "15000001" }, "fssai")!.why, /₹5,000/);
  assert.equal(get({}, "fssai"), undefined);
  assert.ok(get({ trade: "medical" }, "drug"));
  assert.equal(get({}, "drug"), undefined);
});
test("last dates are counted from the opening day", () => {
  assert.equal(get({ opens: "2027-01-15" }, "shopAct")!.by, "By 16 March 2027");
  assert.equal(get({ opens: "2027-01-15" }, "profTax")!.by, "By 14 February 2027");
  assert.equal(get({}, "shopAct")!.by, "Within 60 days of opening");
});
test("every combination gives a full list in stage order, without repeats", () => {
  const order = stages.map((s) => s.id);
  for (const trade of Object.keys(trades) as TradeId[]) for (const area of ["city", "village"] as const) for (const place of ["home", "shop"] as const) for (const owners of ["one", "partners", "company"] as const) for (const sells of ["near", "marketplace", "states", "abroad"] as const) for (const packs of ["yes", "no"] as const) for (const [workers, sales] of [["0", "0"], ["25", "600000000"]]) {
    const list = checklist({ trade, area, place, owners, sells, packs, workers, sales, opens: "" });
    assert.equal(new Set(list.map((i) => i.id)).size, list.length);
    assert.ok(list.every((i) => i.why.length > 10), `${trade}: ${list.find((i) => i.why.length <= 10)?.id}`);
    const at = list.map((i) => order.indexOf(paperOf(i.id).stage));
    assert.deepEqual(at, [...at].sort((a, b) => a - b));
    assert.ok(list.some((i) => i.id === "udyam") && list.length >= 7);
  }
});
test("wrong input and our own links", () => {
  assert.deepEqual(Object.keys(checkLicence({ ...base, workers: "2.5", sales: "-1", opens: "2027-02-30" })).sort(), ["opens", "sales", "workers"]);
  assert.deepEqual(checkLicence(base), {});
  for (const id of Object.keys(papers) as PaperId[]) {
    const p = paperOf(id);
    if (p.help) assert.ok(existsSync(`app${p.help.href}/page.tsx`), p.help.href);
    assert.match(p.portal?.href ?? "https://x", /^https:/);
  }
  assert.doesNotMatch(JSON.stringify(papers), /—|[\u0900-\u097f]/);
});
