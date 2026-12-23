import { parseDate, parseNumber, showDate } from "@/lib/tools/core";

export type Lang = "en" | "mr";
export type Kind = "text" | "long" | "number" | "date" | "select" | "gstin" | "phone" | "email";
export type Field = {
  key: string;
  label: string;
  hint?: string;
  kind?: Kind;
  options?: { value: string; label: string }[];
  /** Limits for numbers. */
  min?: number;
  max?: number;
  integer?: boolean;
  prefix?: string;
  suffix?: string;
  maxLength?: number;
  /** Filled with the business name the visitor typed on /templates. */
  shop?: boolean;
  /** Two short fields can share a line. */
  half?: boolean;
  /** Heading shown above this field, for long forms. */
  group?: string;
  sample: string;
  /** Used when the paper is in Marathi; falls back to `sample`. */
  sampleMr?: string;
};
export type RowsField = { key: string; label: string; hint?: string; add: string; max: number; columns: Field[]; sample: Record<string, string>[]; sampleMr?: Record<string, string>[]; /** Empty lines on a blank paper. */ blankLines?: number };
export type Values = { fields: Record<string, string>; rows: Record<string, Record<string, string>[]> };

export type Align = "left" | "right" | "center";
/** Text may contain **bold** words. */
export type Block =
  | { t: "title"; text: string; sub?: string }
  | { t: "head"; text: string }
  | { t: "p"; text: string; align?: Align; small?: boolean }
  | { t: "pairs"; rows: [label: string, value: string][] }
  /** Two blocks of lines beside each other, such as seller and buyer. */
  | { t: "sides"; left: string[]; right: string[]; rightAlign?: boolean }
  /** `strong` rows are totals. `widths` are shares of the page, such as [1, 4, 1]. */
  | { t: "table"; head?: string[]; rows: string[][]; strong?: number[]; align?: Align[]; widths?: number[] }
  | { t: "list"; items: string[]; ordered?: boolean }
  | { t: "sign"; left?: string[]; right?: string[] }
  | { t: "gap" }
  | { t: "break" };

export type Cell = null | string | number | { v?: string | number; /** Excel formula without the equals sign; give `v` as the present answer. */ f?: string; bold?: boolean; head?: boolean; money?: boolean; percent?: boolean; align?: Align; span?: number; border?: boolean; /** Light yellow: a cell the owner fills in. */ input?: boolean };
export type Sheet = { name: string; widths: number[]; rows: Cell[][]; sticky?: number; landscape?: boolean };

export type Template = {
  slug: string;
  langs: Lang[];
  fields: Field[];
  rows?: RowsField[];
  landscape?: boolean;
  /** Checks that need more than one field. Keys are field keys, or "rowsKey.index.column". */
  check?: (v: Values) => Record<string, string | undefined>;
  build: (d: Data, lang: Lang) => Block[];
  /** Only for papers that are useful as a spreadsheet. */
  excel?: (d: Data, lang: Lang) => Sheet[];
};

export const LINE = "______________";

type Reader = {
  /** The text, or a line to write on. */
  v: (key: string, line?: string) => string;
  /** The text, or an empty string: for optional parts. */
  raw: (key: string) => string;
  /** The number, or NaN. */
  n: (key: string) => number;
  /** A date written in words, or a line. */
  date: (key: string, line?: string) => string;
};
export type Data = Reader & { blank: boolean; rows: (key: string) => Reader[]; lang: Lang };

const reader = (values: Record<string, string>, lang: Lang): Reader => {
  const raw = (key: string) => (values[key] ?? "").trim();
  return {
    raw,
    v: (key, line = LINE) => raw(key) || line,
    n: (key) => parseNumber(raw(key)),
    date: (key, line = LINE) => {
      const day = parseDate(raw(key));
      return Number.isNaN(day) ? line : showDate(day, lang);
    },
  };
};

export const sampleValues = (t: Template, lang: Lang): Values => ({
  fields: Object.fromEntries(t.fields.map((f) => [f.key, (lang === "mr" ? f.sampleMr : undefined) ?? f.sample])),
  rows: Object.fromEntries((t.rows ?? []).map((r) => [r.key, ((lang === "mr" ? r.sampleMr : undefined) ?? r.sample).map((x) => ({ ...x }))])),
});
export const emptyRow = (r: RowsField) => Object.fromEntries(r.columns.map((c) => [c.key, c.kind === "select" ? c.sample : ""]));
export const emptyValues = (t: Template): Values => ({
  fields: Object.fromEntries(t.fields.map((f) => [f.key, f.kind === "select" ? f.sample : ""])),
  rows: Object.fromEntries((t.rows ?? []).map((r) => [r.key, [emptyRow(r)]])),
});

export function dataOf(t: Template, values: Values, lang: Lang, blank = false): Data {
  const source = blank ? emptyValues(t) : values;
  return {
    ...reader(source.fields, lang),
    blank,
    lang,
    rows: (key) => {
      const def = t.rows!.find((r) => r.key === key)!;
      const list = blank ? Array.from({ length: def.blankLines ?? 5 }, () => emptyRow(def)) : source.rows[key];
      return list.map((r) => reader(r, lang));
    },
  };
}
