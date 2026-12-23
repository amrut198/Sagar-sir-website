import { numberError, parseNumber } from "@/lib/tools/core";
import type { Cause } from "./causes";

export type CostRow = { name: string; cost: string; control: "yes" | "partly" | "no" };
export type RowErrors = Partial<Record<"name" | "cost", string>>;

/** A row with nothing in it is ignored. */
export const isEmpty = (r: CostRow) => !r.name.trim() && !r.cost.trim();
export function checkRow(r: CostRow): RowErrors {
  if (isEmpty(r)) return {};
  const errors: RowErrors = {};
  if (r.name.trim().length < 3) errors.name = "Name the problem in a few words.";
  const cost = numberError(r.cost, "what it costs in a month", { min: 1, max: 100_000_000, money: true });
  if (cost) errors.cost = cost;
  return errors;
}

const weight = { yes: 0, partly: 1, no: 2 };
/** Problems you can act on come first, and among those the most expensive one. */
export const rank = (rows: CostRow[]) =>
  rows.filter((r) => !isEmpty(r) && !Object.keys(checkRow(r)).length)
    .map((r) => ({ name: r.name.trim(), cost: parseNumber(r.cost), control: r.control }))
    .sort((a, b) => weight[a.control] - weight[b.control] || b.cost - a.cost);

export type Day = { from: number; to: number; title: string; text: string };
/** The two-week routine from content/pages/problems.md, filled in for one cause. */
export const planFor = (c: Cause): Day[] => [
  { from: 1, to: 1, title: "Write the starting number", text: `Your number is: ${c.number}. Write today’s figure, even if it is a guess.` },
  { from: 2, to: 3, title: "Prepare both steps", text: `Decide who will do them and at what time of the day. ${c.steps[0]}` },
  { from: 4, to: 12, title: "Do it every day", text: `${c.steps[1]} Write one line each evening about what happened.` },
  { from: 13, to: 13, title: "Look at the number again", text: `Write the new figure for ${c.number}. Did it move?` },
  { from: 14, to: 14, title: "Decide", text: "Keep the change, adjust it, or stop. If the number did not move at all, the cause is probably somewhere else. Answer the questions again." },
];
