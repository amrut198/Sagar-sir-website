import { numberError, parseNumber, type ToolLang } from "@/lib/tools/core";
import type { Cause } from "./causes";

export type CostRow = { name: string; cost: string; control: "yes" | "partly" | "no" };
export type RowErrors = Partial<Record<"name" | "cost", string>>;

/** A row with nothing in it is ignored. */
export const isEmpty = (r: CostRow) => !r.name.trim() && !r.cost.trim();
export function checkRow(r: CostRow, lang: ToolLang = "en"): RowErrors {
  if (isEmpty(r)) return {};
  const errors: RowErrors = {};
  if (r.name.trim().length < 3) errors.name = lang === "mr" ? "अडचण थोडक्या शब्दांत लिहा." : "Name the problem in a few words.";
  const cost = numberError(r.cost, lang === "mr" ? "महिन्याला किती नुकसान होते ते" : "what it costs in a month", { min: 1, max: 100_000_000, money: true }, lang);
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
/** The two-week routine from content/pages/problems.md, filled in for one cause and in the language of `t`. */
export const planFor = (c: Cause, t: (key: string) => string = (key) => key): Day[] => [
  { from: 1, to: 1, title: t("Write the starting number"), text: t("Your number is: {number}. Write today’s figure, even if it is a guess.").replace("{number}", t(c.number)) },
  { from: 2, to: 3, title: t("Prepare both steps"), text: `${t("Decide who will do them and at what time of the day.")} ${t(c.steps[0])}` },
  { from: 4, to: 12, title: t("Do it every day"), text: `${t(c.steps[1])} ${t("Write one line each evening about what happened.")}` },
  { from: 13, to: 13, title: t("Look at the number again"), text: t("Write the new figure for {number}. Did it move?").replace("{number}", t(c.number)) },
  { from: 14, to: 14, title: t("Decide"), text: t("Keep the change, adjust it, or stop. If the number did not move at all, the cause is probably somewhere else. Answer the questions again.") },
];
