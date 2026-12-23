import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { causes, complaints, type CauseId, type Question } from "../../lib/problems/causes";
import { checkRow, planFor, rank, type CostRow } from "../../lib/problems/plan";

test("every answer ends at a cause in three questions or fewer, and every cause can be reached", () => {
  const reached = new Set<string>();
  const walk = (q: Question, depth: number) => {
    assert.ok(depth <= 3, q.ask);
    assert.equal(q.answers.length, 2, q.ask);
    for (const a of q.answers) {
      if (typeof a.to !== "string") walk(a.to, depth + 1);
      else {
        assert.ok(causes[a.to as CauseId], a.to);
        reached.add(a.to);
      }
    }
  };
  complaints.forEach((c) => walk(c.first, 1));
  assert.deepEqual([...reached].sort(), Object.keys(causes).sort());
});
test("every link goes to a page in this project", () => {
  for (const c of Object.values(causes)) for (const { href } of c.links) assert.ok(existsSync(`app${href}/page.tsx`) || existsSync(`astro-blog/src/posts${href.replace("/blogs", "")}.md`), href);
});
test("the plan covers all fourteen days once", () => {
  for (const c of Object.values(causes)) {
    const days = planFor(c).flatMap((d) => Array.from({ length: d.to - d.from + 1 }, (_, i) => d.from + i));
    assert.deepEqual(days, Array.from({ length: 14 }, (_, i) => i + 1));
  }
});
test("ranking: what you control first, then the most expensive", () => {
  const rows: CostRow[] = [{ name: "New shop nearby", cost: "50,000", control: "no" }, { name: "Credit", cost: "9,000", control: "yes" }, { name: "Staff", cost: "₹12,000", control: "partly" }, { name: "Waste", cost: "11000", control: "yes" }, { name: "", cost: "", control: "yes" }];
  assert.deepEqual(rank(rows).map((r) => r.name), ["Waste", "Credit", "Staff", "New shop nearby"]);
});
test("wrong rows are caught and left out", () => {
  assert.deepEqual(checkRow({ name: "", cost: "", control: "yes" }), {});
  assert.deepEqual(Object.keys(checkRow({ name: "a", cost: "-5", control: "yes" })), ["name", "cost"]);
  assert.deepEqual(rank([{ name: "Credit", cost: "abc", control: "yes" }]), []);
});
test("plain text", () => assert.doesNotMatch(JSON.stringify([causes, complaints]), /—|[\u0900-\u097f]/));
