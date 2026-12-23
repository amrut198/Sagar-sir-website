import type { Cell, Sheet } from "./model";

const MONEY = '"₹"#,##,##0.00';
const cell = (c: Cell) => {
  if (c === null || c === "") return null;
  const o = typeof c === "object" ? c : { v: c };
  const isNumber = typeof o.v === "number";
  const empty = !o.f && (o.v === undefined || o.v === "");
  return {
    ...(o.f ? { formula: o.f, type: isNumber || o.v === undefined ? Number : String, value: o.v } : empty ? { value: undefined } : { value: o.v, type: isNumber ? Number : String }),
    ...(o.money && (isNumber || o.f) && { format: MONEY }),
    ...(o.percent && (isNumber || o.f) && { format: "0.0%" }),
    ...((o.bold || o.head) && { fontWeight: "bold" as const }),
    ...(o.head && { backgroundColor: "#EDEDED" }),
    ...(o.input && { backgroundColor: "#FFF9DB" }),
    ...((o.border ?? (o.head || o.input)) && { borderStyle: "thin" as const, borderColor: "#9A9A9A" }),
    ...(o.span && { columnSpan: o.span }),
    align: o.align,
    alignVertical: "center" as const,
    wrap: !isNumber && !o.f,
  };
};

/** One entry per sheet, in the shape write-excel-file expects. */
export const excelSheets = (sheets: Sheet[]) =>
  sheets.map((s) => ({ sheet: s.name.slice(0, 31), columns: s.widths.map((width) => ({ width })), data: s.rows.map((r) => r.map(cell)), stickyRowsCount: s.sticky, orientation: s.landscape ? ("landscape" as const) : ("portrait" as const) }));
